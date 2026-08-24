export interface DriveImageFile {
  id: string;
  name: string;
  mimeType: string;
  thumbnailLink?: string;
  webContentLink?: string;
  webViewLink?: string;
  size?: string;
  createdTime?: string;
  imageUrl: string;
}

export const TARGET_FOLDER_ID = "1SyWAPARR_bIS5wA-wIwpm70d7P1a--qy";

/**
 * Fetch all image files from the specified Google Drive folder or any accessible Drive images
 */
export async function fetchDriveImages(
  accessToken: string,
  folderId: string = TARGET_FOLDER_ID
): Promise<DriveImageFile[]> {
  try {
    // 1. Try querying images in the designated folder
    const query = `'${folderId}' in parents and (mimeType contains 'image/' or mimeType = 'application/vnd.google-apps.photo') and trashed = false`;
    const url = new URL("https://www.googleapis.com/drive/v3/files");
    url.searchParams.set("q", query);
    url.searchParams.set("fields", "files(id, name, mimeType, thumbnailLink, webContentLink, webViewLink, size, createdTime)");
    url.searchParams.set("pageSize", "50");
    url.searchParams.set("supportsAllDrives", "true");
    url.searchParams.set("includeItemsFromAllDrives", "true");

    let response = await fetch(url.toString(), {
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
    });

    let data = await response.json();

    // If folder search returns empty (e.g. if permissions are restricted to shared folder root), fall back to broader image query
    let files = data.files || [];
    if (!files || files.length === 0) {
      const fallbackUrl = new URL("https://www.googleapis.com/drive/v3/files");
      fallbackUrl.searchParams.set("q", "mimeType contains 'image/' and trashed = false");
      fallbackUrl.searchParams.set("fields", "files(id, name, mimeType, thumbnailLink, webContentLink, webViewLink, size, createdTime)");
      fallbackUrl.searchParams.set("pageSize", "50");
      fallbackUrl.searchParams.set("supportsAllDrives", "true");
      fallbackUrl.searchParams.set("includeItemsFromAllDrives", "true");

      const fallbackResp = await fetch(fallbackUrl.toString(), {
        headers: { Authorization: `Bearer ${accessToken}` },
      });
      const fallbackData = await fallbackResp.json();
      if (fallbackData.files && fallbackData.files.length > 0) {
        files = fallbackData.files;
      }
    }

    // Map each Drive file to include usable download / thumbnail / binary URLs
    return files.map((file: any) => {
      // High-res Google Drive thumbnail/preview URL or proxy endpoint
      // replacing "=s220" with "=s1600" gives maximum high resolution thumbnail for Google Drive assets
      let bestUrl = file.thumbnailLink ? file.thumbnailLink.replace(/=s\d+/, "=s1600") : `https://drive.google.com/uc?export=view&id=${file.id}`;
      
      return {
        id: file.id,
        name: file.name,
        mimeType: file.mimeType,
        thumbnailLink: file.thumbnailLink,
        webContentLink: file.webContentLink,
        webViewLink: file.webViewLink,
        size: file.size,
        createdTime: file.createdTime,
        imageUrl: bestUrl
      };
    });
  } catch (error) {
    console.error("Error loading images from Google Drive:", error);
    throw error;
  }
}

/**
 * Fetch a specific image as blob with Authorization header to render high-res image smoothly in browser
 */
export async function getDriveImageBlobUrl(fileId: string, accessToken: string): Promise<string> {
  try {
    const res = await fetch(`https://www.googleapis.com/drive/v3/files/${fileId}?alt=media`, {
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
    });
    if (!res.ok) {
      throw new Error(`Failed to fetch image blob: ${res.statusText}`);
    }
    const blob = await res.blob();
    return URL.createObjectURL(blob);
  } catch (err) {
    console.warn("Could not fetch direct media blob, using fallback thumbnail:", err);
    return `https://drive.google.com/thumbnail?id=${fileId}&sz=w1600`;
  }
}
