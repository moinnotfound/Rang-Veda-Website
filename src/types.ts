export type VedicCategory = 
  | 'Varnya'            // Complexion & Glow Enhancing Herbs
  | 'Twachya'            // Skin Barrier & Dermal Nourishing
  | 'Rasayana'          // Cellular Rejuvenation & Anti-Aging
  | 'Keshya'            // Scalp & Follicle Rejuvenation
  | 'Mukhadushikahara'  // Blemish, Sebum & Acne Pacifying
  | 'Samskara'          // Traditional Vedic Processing & Extraction
  | 'ClassicalCarrier'  // Base Oils, Ghee & Traditional Vehicles
  | 'MineralBhasma';    // Purified Mineral & Calx Alchemy

export interface DravyagunaEnergetics {
  rasa: string;         // Taste (e.g., Tikta, Kashaya, Madhura)
  guna: string;         // Qualities (e.g., Laghu, Ruksha, Snigdha, Guru)
  virya: string;        // Potency (Sheeta / Cool or Ushna / Warm)
  vipaka: string;       // Post-digestive dermal assimilation (Madhura, Katu)
  doshaKarma: string;   // Action on Tridosha (e.g., Tridoshahara, Pitta-Kapha Shamaka)
}

export interface VedicTerm {
  id: string;
  sanskritName: string;
  botanicalName: string;
  commonName: string;
  category: VedicCategory;
  categoryLabel: string;
  classicalTreatise: string;
  energetics: DravyagunaEnergetics;
  primaryPhytoactives: string[];
  dermalMechanisms: string[];
  modernCosmeticComparison: string;
  labelReadingGuide: string;
  greenwashingAlert: string;
  classicalPreparationMethod: string;
  modernInciName: string;
}

export interface ClassicalProcess {
  id: string;
  sanskritName: string;
  englishTitle: string;
  category: string;
  classicalReference: string;
  objective: string;
  stages: {
    stageNumber: number;
    title: string;
    description: string;
    biochemicalOutcome: string;
  }[];
  modernEmulsionContrast: string;
  integrityMarkers: string[];
}

export interface GreenwashingDeconstruction {
  id: string;
  commonMarketingClaim: string;
  actualCommercialFormulation: string;
  hiddenSyntheticsOrFillers: string[];
  authenticVedicStandard: string;
  howToDecodeOnLabel: string;
  riskToSkinBarrier: string;
}

export interface DoshaDermalProfile {
  dosha: 'Vata' | 'Pitta' | 'Kapha';
  sanskritName: string;
  elementalRoot: string;
  dermalManifestation: string;
  imbalanceTriggers: string[];
  idealBotanicals: {
    sanskrit: string;
    botanical: string;
    role: string;
  }[];
  optimalCarrierVehicles: string[];
  ingredientsToAvoid: string[];
  classicalRitualPrinciple: string;
}

export interface IngredientAnalysisResult {
  summaryTitle: string;
  vedicTermsDecoded: {
    sanskritTerm: string;
    botanicalInci: string;
    ayurvedicAction: string;
    modernMechanism: string;
    primaryPhytoActives: string;
  }[];
  authenticityScore: number;
  greenwashingAnalysis: string;
  processingInsights: string;
  doshaSuitability: {
    vata: string;
    pitta: string;
    kapha: string;
  };
  consumerVerdict: string;
  classicalReference: string;
}
