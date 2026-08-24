import { VedicTerm, ClassicalProcess, GreenwashingDeconstruction, DoshaDermalProfile } from './types';

export const VEDIC_TERMS_DATABASE: VedicTerm[] = [
  {
    id: 'bakuchi',
    sanskritName: 'Bakuchi / Avalguja',
    botanicalName: 'Psoralea corylifolia Linn.',
    commonName: 'Bakuchiol Source / Babchi',
    category: 'Rasayana',
    categoryLabel: 'Cellular Rejuvenation & Pigmentation',
    classicalTreatise: 'Bhavaprakasha Nighantu, Haritakyadi Varga 200 & Sushruta Samhita Chikitsasthana 9',
    energetics: {
      rasa: 'Tikta (Bitter), Katu (Pungent)',
      guna: 'Laghu (Light), Ruksha (Dry)',
      virya: 'Ushna (Hot potency)',
      vipaka: 'Katu (Pungent)',
      doshaKarma: 'Kapha-Vata Shamaka, Kushtaghna'
    },
    primaryPhytoactives: ['Bakuchiol (Meroterpene)', 'Psoralen', 'Isopsoralen', 'Corylifol A & B', 'Bavachin'],
    dermalMechanisms: [
      'Upregulates collagen types I, III, and IV gene expression without phototoxic retinoic acid receptor irritation.',
      'Inhibits lipid peroxidation and mitochondrial stress in keratinocytes.',
      'Stimulates melanin migration to hypopigmented areas while modulating tyrosinase activity.'
    ],
    modernCosmeticComparison: 'Clinically proven botanical functional analog to All-trans Retinol without erythema, peeling, or photosensitivity.',
    labelReadingGuide: 'Look for "Bakuchiol" (pure isolated terpene >99% purity) or "Psoralea corylifolia Seed Extract". In classical oils, raw seed oil contains furanocoumarins which require careful phototesting.',
    greenwashingAlert: 'Many commercial "Bakuchiol serums" use cold-pressed Babchi carrier oil (which contains phototoxic psoralens) instead of purified cosmetic-grade Bakuchiol, or use 0.05% Bakuchiol in a silicon-heavy base.',
    classicalPreparationMethod: 'Traditionally soaked in ginger juice (Ardraka Swarasa) or cow milk (Godugdha) for 7 days (Shodhana) to attenuate irritating resins prior to extraction.',
    modernInciName: 'Bakuchiol / Psoralea Corylifolia Seed Extract'
  },
  {
    id: 'kumkuma',
    sanskritName: 'Kumkuma / Keshara',
    botanicalName: 'Crocus sativus Linn.',
    commonName: 'Kashmir Saffron',
    category: 'Varnya',
    categoryLabel: 'Complexion & Radiance Enhancing',
    classicalTreatise: 'Charaka Samhita Sutrasthana 4/8 (Varnya Mahakashaya) & Ashtanga Hridaya Uttarasthana 32',
    energetics: {
      rasa: 'Katu (Pungent), Tikta (Bitter)',
      guna: 'Snigdha (Unctuous), Laghu (Light)',
      virya: 'Ushna (Warm)',
      vipaka: 'Katu (Pungent)',
      doshaKarma: 'Tridoshahara (Balances Vata, Pitta, Kapha), Varnya'
    },
    primaryPhytoactives: ['Crocin (Water-soluble carotenoid)', 'Crocetin (Aglycone)', 'Safranal (Monoterpene aldehyde)', 'Picrocrocin'],
    dermalMechanisms: [
      'Potent non-competitive tyrosinase inhibition suppressing UVB-induced hyperpigmentation.',
      'Scavenges reactive oxygen and nitrogen species (ROS/RNS) at the cellular level.',
      'Improves dermal microvascular perfusion and enhances trans-epidermal nutrient delivery.'
    ],
    modernCosmeticComparison: 'Natural high-potency antioxidant serum comparable to pure Vitamin C (L-Ascorbic acid) combined with Arbutin.',
    labelReadingGuide: 'Authentic products list "Crocus Sativus Stigma Extract" high in the INCI list. The formula should exhibit a natural golden-amber hue without synthetic FD&C Yellow or Red food dyes.',
    greenwashingAlert: 'Mass-market "Kumkumadi" products frequently use Carthamus tinctorius (Safflower) or synthetic azo dyes with <0.001% real Kashmiri saffron stigmas due to raw material cost ($4,000/kg).',
    classicalPreparationMethod: 'Steeped directly in pure goat milk (Aja Kshira) or cow milk as the Drava Dravya, then boiled slowly with 26 botanical decoctions in sesame oil (Taila Paka).',
    modernInciName: 'Crocus Sativus Stigma Extract'
  },
  {
    id: 'chandana',
    sanskritName: 'Shweta Chandana',
    botanicalName: 'Santalum album Linn.',
    commonName: 'East Indian White Sandalwood',
    category: 'Twachya',
    categoryLabel: 'Barrier Calming & Anti-Inflammatory',
    classicalTreatise: 'Charaka Samhita Sutrasthana 4/10 (Daha Prashamana) & Sushruta Samhita Sutrasthana 38',
    energetics: {
      rasa: 'Tikta (Bitter), Madhura (Sweet)',
      guna: 'Laghu (Light), Ruksha (Dry)',
      virya: 'Sheeta (Extreme cooling potency)',
      vipaka: 'Katu (Pungent)',
      doshaKarma: 'Pitta-Kapha Shamaka, Raktaprasadana'
    },
    primaryPhytoactives: ['Alpha-santalol (>55%)', 'Beta-santalol (>20%)', 'Epi-beta-santalol', 'Santalenes'],
    dermalMechanisms: [
      'Downregulates inflammatory cascades by suppressing TNF-alpha, IL-1beta, and COX-2 enzymes.',
      'Binds to TRPV1 heat and burning receptors on cutaneous nerve endings to instantly alleviate thermal erythema.',
      'Inhibits tyrosinase and exhibits mild natural astringent barrier-tightening properties.'
    ],
    modernCosmeticComparison: 'Botanical alternative to Hydrocortisone 0.5% and Niacinamide for rosacea, flushing, and solar erythema.',
    labelReadingGuide: 'Look for "Santalum Album (Sandalwood) Wood Extract" or "Santalum Album Oil". Avoid "Fragrance / Parfum" or "Amyris balsamifera (West Indian sandalwood)" substitutions.',
    greenwashingAlert: '90%+ of commercial sandalwood soaps and lotions contain 0% true Santalum album, substituting synthetic aroma chemicals like Sandalore, Polysantol, or cheaper Amyris tree oil.',
    classicalPreparationMethod: 'Fresh wood ground on a sterile granite rubbing stone (Chandan Ghisna) using chilled rose water or rainwater to produce a raw micro-suspension.',
    modernInciName: 'Santalum Album (Sandalwood) Wood Extract / Oil'
  },
  {
    id: 'manjistha',
    sanskritName: 'Manjistha',
    botanicalName: 'Rubia cordifolia Linn.',
    commonName: 'Indian Madder / Blood Purifier',
    category: 'Varnya',
    categoryLabel: 'Microcirculation & Blemish Clearance',
    classicalTreatise: 'Charaka Samhita Sutrasthana 4/8 & Sushruta Samhita Sharirasthana 5',
    energetics: {
      rasa: 'Tikta (Bitter), Kashaya (Astringent), Madhura (Sweet)',
      guna: 'Guru (Heavy), Ruksha (Dry)',
      virya: 'Ushna (Slightly warm)',
      vipaka: 'Katu (Pungent)',
      doshaKarma: 'Pitta-Kapha Shamaka, Raktashodhaka'
    },
    primaryPhytoactives: ['Purpurin', 'Alizarin', 'Munjistin', 'Rubiadin', 'Pseudopurpurin', 'Xanthopurpurin'],
    dermalMechanisms: [
      'Clears metabolic stagnant waste from dermal capillaries, improving oxygenation and nutrient transport.',
      'Potent antimicrobial action against Cutibacterium acnes and Staphylococcus epidermidis.',
      'Regulates micro-thrombi and hyperactive melanogenesis post-inflammatory hyperpigmentation (PIH).'
    ],
    modernCosmeticComparison: 'Synergistic botanical alternative to Azelaic Acid 10% and Tranexamic Acid for stubborn post-acne dark marks.',
    labelReadingGuide: 'Listed as "Rubia Cordifolia Root Extract". Imparts a rich, natural ruby-terracotta hue to legitimate classical oils and herbal pastes.',
    greenwashingAlert: 'Synthetic red pigments (CI 16035) are often added to fake the vibrant signature ruby extraction color of real Manjistha.',
    classicalPreparationMethod: 'Roots are crushed into a coarse powder (Yavakuta Churna), boiled in 16 parts water down to 1/4th (Kashaya), then cooked into sesame oil (Kalka Paka).',
    modernInciName: 'Rubia Cordifolia (Manjistha) Root Extract'
  },
  {
    id: 'nimba',
    sanskritName: 'Nimba / Arishta',
    botanicalName: 'Azadirachta indica A. Juss.',
    commonName: 'Neem / Indian Lilac',
    category: 'Mukhadushikahara',
    categoryLabel: 'Sebum Clarifying & Microbiome Shield',
    classicalTreatise: 'Charaka Samhita Sutrasthana 2/22 (Kushtaghna) & Sushruta Samhita Chikitsasthana 6',
    energetics: {
      rasa: 'Tikta (Intensely bitter), Kashaya (Astringent)',
      guna: 'Laghu (Light), Ruksha (Dry)',
      virya: 'Sheeta (Cooling)',
      vipaka: 'Katu (Pungent)',
      doshaKarma: 'Pitta-Kapha Shamaka, Kledahara (Dries dampness)'
    },
    primaryPhytoactives: ['Azadirachtin', 'Nimbin', 'Nimbidin', 'Quercetin', 'Gedunin', 'Salannin'],
    dermalMechanisms: [
      'Disrupts bacterial cell wall integrity and inhibits biofilm formation of acne-causing pathogens.',
      'Inhibits 5-alpha reductase enzyme in sebaceous glands, balancing oily T-zone overproduction.',
      'Reduces mast-cell histamine degranulation to calm inflammatory pustules.'
    ],
    modernCosmeticComparison: 'Botanical natural standard matching Salicylic Acid (BHA 2%) and Zinc PCA combined.',
    labelReadingGuide: 'Look for "Azadirachta Indica Leaf Extract" or "Azadirachta Indica Seed Oil" (cold-pressed, unrefined with characteristic sulfurous-nutty aroma).',
    greenwashingAlert: 'Commercially bleached "deodorized neem oil" removes the therapeutic nimbidin and bitter triterpenoids, rendering it an inert triglyceride.',
    classicalPreparationMethod: 'Fresh leaf juice (Swarasa) expressed directly for acute pastes, or whole plant decocted into bitter oils for skin barrier therapy.',
    modernInciName: 'Azadirachta Indica (Neem) Leaf / Seed Extract'
  },
  {
    id: 'mandukaparni',
    sanskritName: 'Mandukaparni / Gotu Kola',
    botanicalName: 'Centella asiatica (L.) Urban',
    commonName: 'Gotu Kola / Indian Pennywort',
    category: 'Rasayana',
    categoryLabel: 'Collagen Architecture & Wound Repair',
    classicalTreatise: 'Charaka Samhita Chikitsasthana 1/3 (Medhya Rasayana) & Sushruta Samhita Sutrasthana 46',
    energetics: {
      rasa: 'Tikta (Bitter), Kashaya (Astringent), Madhura (Sweet)',
      guna: 'Laghu (Light), Sara (Flowing)',
      virya: 'Sheeta (Cooling)',
      vipaka: 'Madhura (Sweet post-digestive)',
      doshaKarma: 'Tridosha Shamaka (especially Pitta-Kapha)'
    },
    primaryPhytoactives: ['Madecassoside', 'Asiaticoside', 'Madecassic Acid', 'Asiatic Acid (Triterpenoid saponins)'],
    dermalMechanisms: [
      'Directly activates SMAD signalling pathways in dermal fibroblasts to stimulate Type I collagen synthesis.',
      'Strengthens the basement membrane zone (DEJ junction) and prevents elastase-induced skin sagging.',
      'Accelerates re-epithelialization in compromised skin barriers.'
    ],
    modernCosmeticComparison: 'The exact ancient source of modern "Cica" (Centella Asiatica / Madecassoside) barrier repair complexes.',
    labelReadingGuide: 'Look for "Centella Asiatica Extract" or titrated botanical complexes (TECA). Standardized extracts guarantee active madecassoside percentages.',
    greenwashingAlert: 'Water-based formulations listing "Centella Water" as first ingredient often use 99.9% plain tap water used to wash leaves, rather than standardized triterpenes.',
    classicalPreparationMethod: 'Fresh whole-herb pounded into a cooling paste with clarified butter (Ghrita) or infused in cold-pressed sesame oil.',
    modernInciName: 'Centella Asiatica (Gotu Kola) Extract / Madecassoside'
  },
  {
    id: 'haridra',
    sanskritName: 'Haridra / Kanchani',
    botanicalName: 'Curcuma longa Linn.',
    commonName: 'Vedic Golden Turmeric',
    category: 'Varnya',
    categoryLabel: 'Antioxidant Armor & Photo-Protection',
    classicalTreatise: 'Charaka Samhita Sutrasthana 4/16 (Kandughna) & Sushruta Samhita Sutrasthana 38',
    energetics: {
      rasa: 'Tikta (Bitter), Katu (Pungent)',
      guna: 'Ruksha (Dry), Laghu (Light)',
      virya: 'Ushna (Warm)',
      vipaka: 'Katu (Pungent)',
      doshaKarma: 'Kapha-Vata Shamaka, Pitta Rechaka'
    },
    primaryPhytoactives: ['Curcumin (Diferuloylmethane)', 'Demethoxycurcumin', 'Bisdemethoxycurcumin', 'Ar-turmerone', 'Curcumenol'],
    dermalMechanisms: [
      'Suppresses NF-kB inflammatory transcription factor, dramatically reducing UV-induced photo-aging.',
      'Blocks elastase and matrix metalloproteinase-1 (MMP-1) that degrade elastic skin fibers.',
      'Improves dermal lipid membrane stability against environmental particulate pollution (PM2.5).'
    ],
    modernCosmeticComparison: 'Potent functional equivalent to Coenzyme Q10 and Ferulic Acid + Resveratrol topical serums.',
    labelReadingGuide: 'Look for "Curcuma Longa (Turmeric) Root Extract" or colorless "Tetrahydrocurcumin" (THC) if non-staining facial serums are desired.',
    greenwashingAlert: 'Many commercial cosmetics use raw culinary turmeric powder (high in staining yellow dye and insoluble fiber) which cannot penetrate the stratum corneum without proper lipid extraction.',
    classicalPreparationMethod: 'Decocted with Daruharidra (Tree Turmeric) in whole unrefined cow milk or lipid carriers (Sneha Paka) to solubilize hydrophobic curcuminoids.',
    modernInciName: 'Curcuma Longa (Turmeric) Root Extract / Tetrahydrocurcumin'
  },
  {
    id: 'yashtimadhu',
    sanskritName: 'Yashtimadhu / Madhuka',
    botanicalName: 'Glycyrrhiza glabra Linn.',
    commonName: 'Licorice Root / Sweet Wood',
    category: 'Twachya',
    categoryLabel: 'Hyperpigmentation Eraser & Soothing Demulcent',
    classicalTreatise: 'Charaka Samhita Sutrasthana 4/8 (Varnya & Sandhaniya) & Bhavaprakasha Nighantu',
    energetics: {
      rasa: 'Madhura (Sweet)',
      guna: 'Guru (Heavy), Snigdha (Unctuous)',
      virya: 'Sheeta (Cooling)',
      vipaka: 'Madhura (Sweet post-digestive)',
      doshaKarma: 'Vata-Pitta Shamaka, Rakta Prasadana'
    },
    primaryPhytoactives: ['Glabridin (Isoflavonoid)', 'Glycyrrhizin', 'Liquiritin', 'Isoliquiritigenin', 'Licochalcone A'],
    dermalMechanisms: [
      'Glabridin inhibits tyrosinase activity by up to 50% without cytotoxicity to melanocytes.',
      'Liquiritin disperses existing epidermal melanin deposits, fading stubborn melasma patches.',
      'Licochalcone A regulates toll-like receptor activation in stressed barrier membranes.'
    ],
    modernCosmeticComparison: 'Direct natural equivalent to Hydroquinone 2% (without ochronosis risk) and Alpha-Arbutin.',
    labelReadingGuide: 'Check for "Glycyrrhiza Glabra (Licorice) Root Extract" or standardized "Glabridin 40%". High-grade extracts have a pale cream to golden appearance.',
    greenwashingAlert: 'Formulations boasting licorice benefits that sit at the bottom of the ingredient deck (below preservatives like Phenoxyethanol at <0.1%) provide zero clinical depigmentation.',
    classicalPreparationMethod: 'Boiled gently in pure water decoctions or steeped into clarified butter (Yashtimadhu Ghrita) for intense barrier restoration.',
    modernInciName: 'Glycyrrhiza Glabra (Licorice) Root Extract / Glabridin'
  },
  {
    id: 'tila-taila',
    sanskritName: 'Tila Taila (Murchita)',
    botanicalName: 'Sesamum indicum Linn.',
    commonName: 'Cured Cold-Pressed Black Sesame Oil',
    category: 'ClassicalCarrier',
    categoryLabel: 'Classical Dermal Vehicle & Micro-Penetrator',
    classicalTreatise: 'Charaka Samhita Sutrasthana 25/40: "Tailam Shreshtham Vataharanam"',
    energetics: {
      rasa: 'Madhura (Sweet), Kashaya (Astringent), Tikta (Bitter)',
      guna: 'Guru (Heavy), Snigdha (Unctuous), Sukshma (Micro-channel penetrating)',
      virya: 'Ushna (Warming)',
      vipaka: 'Madhura (Sweet)',
      doshaKarma: 'Vata Shamaka supreme, Balya, Twachya'
    },
    primaryPhytoactives: ['Sesamin', 'Sesamolin', 'Sesamol', 'Linoleic Acid (Omega-6 ~41%)', 'Oleic Acid (Omega-9 ~39%)'],
    dermalMechanisms: [
      'Unique "Sukshma" (ultra-fine) lipid architecture allows phytomolecules to penetrate past the stratum spinosum.',
      'Sesamol prevents lipid peroxidation and natural rancidity of herbal compounds.',
      'Restores inter-corneocyte lipid matrix bilayers, stopping transepidermal water loss (TEWL).'
    ],
    modernCosmeticComparison: 'The supreme classical carrier vehicle outperforming modern synthetic glycols and penetration enhancers.',
    labelReadingGuide: 'Must read "Sesamum Indicum (Sesame) Seed Oil (Cold-Pressed / Unrefined)". Look for classical Murchana processing markers on the label.',
    greenwashingAlert: 'Cheap cosmetic oils substitute refined mineral oil or hydrogenated vegetable oils while declaring "Infused in Traditional Sesame Base".',
    classicalPreparationMethod: 'Subjected to "Murchana Sanskara" (boiled with Triphala, Musta, Haridra, and Lodhra) to remove natural moisture, eliminate odor, and potentiate drug-carrying absorption.',
    modernInciName: 'Sesamum Indicum (Sesame) Seed Oil'
  },
  {
    id: 'shata-dhauta-ghrita',
    sanskritName: 'Shata Dhauta Ghrita (SDG)',
    botanicalName: 'Clarified Cow Butter (Go Ghrita) + Copper Washed',
    commonName: '100x Water-Washed Ghee Cream',
    category: 'ClassicalCarrier',
    categoryLabel: 'Micro-Emulsified Bio-Lipid Ceramide Matrix',
    classicalTreatise: 'Charaka Samhita Chikitsasthana 21 & Sushruta Samhita Sharirasthana 10',
    energetics: {
      rasa: 'Madhura (Sweet)',
      guna: 'Laghu (Light transformed through washing), Snigdha (Unctuous)',
      virya: 'Sheeta (Cooling)',
      vipaka: 'Madhura (Sweet)',
      doshaKarma: 'Pitta-Vata Shamaka, Dahaprashamana, Vrana Ropana'
    },
    primaryPhytoactives: ['Butyric Acid', 'Omega-3 & Omega-9 Fatty Acids', 'Trace Copper Micro-particles', 'Fat-Soluble Vitamins A, D, E, K'],
    dermalMechanisms: [
      'Washing 100 times in a copper vessel splits large lipid globules into micro-nanoscale droplets that penetrate all 7 dermal layers (Avabhasini to Mamsadhara).',
      'Infuses micro-chelated copper ions which serve as mandatory co-factors for lysyl oxidase in elastin/collagen synthesis.',
      'Acts as a biological bio-identical ceramide membrane shield against acute dryness and barrier burn.'
    ],
    modernCosmeticComparison: 'Natural bio-mimetic lipid emulsion superior to synthetic multi-lamellar ceramide creams (Ceramide NP, AP, EOP).',
    labelReadingGuide: 'Listed as "Washed Ghee / Shata Dhauta Ghrita / Clarified Butter Extract". Texture should be a whipped, silky white, non-greasy soufflé.',
    greenwashingAlert: 'Industrial shortcuts use motorized homogenizers with mineral water instead of manual copper vessel washing, losing the essential copper trace bio-catalysts.',
    classicalPreparationMethod: 'Pure A2 organic cow ghee washed exactly 100 consecutive times with purified cold water in an authentic certified copper vessel (Kamsa/Tamra).',
    modernInciName: 'Clarified Butter (100x Washed Cow Ghee) / Copper Chelate Complex'
  },
  {
    id: 'ashwagandha',
    sanskritName: 'Ashwagandha / Varahakarni',
    botanicalName: 'Withania somnifera (L.) Dunal',
    commonName: 'Indian Ginseng / Winter Cherry',
    category: 'Rasayana',
    categoryLabel: 'Adaptogenic Cellular Stress Shield',
    classicalTreatise: 'Charaka Samhita Chikitsasthana 1/1 (Rasayanadhyaya) & Bhavaprakasha Nighantu',
    energetics: {
      rasa: 'Tikta (Bitter), Kashaya (Astringent), Madhura (Sweet)',
      guna: 'Laghu (Light), Snigdha (Unctuous)',
      virya: 'Ushna (Warm)',
      vipaka: 'Madhura (Sweet post-digestive)',
      doshaKarma: 'Vata-Kapha Shamaka, Balya (Strength imparting)'
    },
    primaryPhytoactives: ['Withaferin A', 'Withanolides A-Y', 'Withanosides', 'Sitoindosides', 'Alkaloids (Somniferine)'],
    dermalMechanisms: [
      'Inhibits cortisol-induced dermal collagen degradation from psycho-emotional stress.',
      'Stimulates DHEA synthesis to maintain skin firmness and dermal density.',
      'Boosts endogenous cellular superoxide dismutase (SOD) and catalase levels.'
    ],
    modernCosmeticComparison: 'Topical adaptogen and anti-cortisol peptide mimetic for stressed, fatigued, barrier-impaired skin.',
    labelReadingGuide: 'Look for "Withania Somnifera (Ashwagandha) Root Extract" standardized to withanolide content (>2.5%).',
    greenwashingAlert: 'Use of aerial leaf dust instead of aged therapeutic root extracts, providing negligible withanolide bio-activity.',
    classicalPreparationMethod: 'Roots processed with milk and ghee into "Ashwagandhadi Taila" or micro-milled root powder decoction.',
    modernInciName: 'Withania Somnifera (Ashwagandha) Root Extract'
  },
  {
    id: 'ushira',
    sanskritName: 'Ushira / Veeranabhooshana',
    botanicalName: 'Chrysopogon zizanioides (L.) Roberty',
    commonName: 'Khus / Vetiver Root',
    category: 'Twachya',
    categoryLabel: 'Thermal Cooling & Sebum Balancer',
    classicalTreatise: 'Charaka Samhita Sutrasthana 4/10 (Daha Prashamana) & Sushruta Samhita Sutrasthana 38',
    energetics: {
      rasa: 'Tikta (Bitter), Madhura (Sweet)',
      guna: 'Laghu (Light), Snigdha (Unctuous)',
      virya: 'Sheeta (Deep cellular cooling)',
      vipaka: 'Katu (Pungent)',
      doshaKarma: 'Pitta-Kapha Shamaka, Trishna-Daha Prashamana'
    },
    primaryPhytoactives: ['Khusimol', 'Vetivones (Alpha & Beta)', 'Isovalencenol', 'Vetivenene', 'Benzoic Acid'],
    dermalMechanisms: [
      'Instantly drops skin surface micro-temperature, preventing heat-induced capillary dilation and spider veins.',
      'Exhibits natural antiseptic cicatrizant action that balances lipid-rich T-zones without stripping hydration.',
      'Imparts deep grounding neuro-cosmetic benefits through olfactory olfactory-limbic nerve pathway activation.'
    ],
    modernCosmeticComparison: 'Natural thermal spring water replacement and botanical pore refiner.',
    labelReadingGuide: 'Listed as "Chrysopogon Zizanioides (Vetiver) Root Extract" or "Vetiveria Zizanoides Root Water (Hydrosol)".',
    greenwashingAlert: 'Cheap synthetic vetiver fragrance isolates (vetiverol synthetics) which lack the multi-constituent sesquiterpene cooling potency.',
    classicalPreparationMethod: 'Hydro-distilled in copper alembics to extract pristine floral hydrosol (Arka) or slow-macerated roots in oil.',
    modernInciName: 'Chrysopogon Zizanioides (Vetiver) Root Extract / Water'
  }
];

export const CLASSICAL_PROCESSES: ClassicalProcess[] = [
  {
    id: 'taila-paka-vidhi',
    sanskritName: 'Taila Paka Vidhi (Sneha Kalpana)',
    englishTitle: 'The 4-Stage Classical Lipid Decoction Science',
    category: 'Lipid Extraction & Fusion',
    classicalReference: 'Sharangadhara Samhita, Madhyama Khanda, Adhyaya 9',
    objective: 'To fuse water-soluble, alcohol-soluble, and lipid-soluble botanical phytonutrients into a single homogenous, bio-absorbable lipid matrix without chemical solvents.',
    stages: [
      {
        stageNumber: 1,
        title: 'Drava Dravya (Liquid Vehicle Formulation)',
        description: 'Preparation of 16-part botanical aqueous decoction (Kashaya), fresh herb juices (Swarasa), or pure animal/plant milks (Kshira).',
        biochemicalOutcome: 'Extracts water-soluble flavonoids, tannins, glycosides, and polyphenols into the liquid phase.'
      },
      {
        stageNumber: 2,
        title: 'Kalka Dravya (Herb Paste Integration)',
        description: 'Grinding fine micro-milled medicinal plants with water into a wet herbal paste cake (Kalka) comprising 1/4th the volume of the oil.',
        biochemicalOutcome: 'Introduces dense fiber-bound alkaloids, triterpenes, and essential trace minerals into the vessel.'
      },
      {
        stageNumber: 3,
        title: 'Sneha Dravya (The Carrier Oil Matrix)',
        description: 'Addition of pre-purified (Murchita) cold-pressed black sesame oil (Tila) or clarified butter (Ghrita).',
        biochemicalOutcome: 'Creates a tri-phasic emulsion system (Oil + Water Decoction + Solid Herb Paste) under controlled low flame (Mandagni).'
      },
      {
        stageNumber: 4,
        title: 'Paka Lakshana (The Evaporation & Testing Endpoint)',
        description: 'Simmered for multiple days until 100% of moisture has evaporated. Tested by rolling the Kalka paste between fingers (Varti test) and throwing paste in fire without crackling sound (Shabda Heena).',
        biochemicalOutcome: 'Zero free water remains, eliminating microbial spoilage and encapsulating botanical actives directly inside lipid micelles.'
      }
    ],
    modernEmulsionContrast: 'Modern cosmetics mix water and oil rapidly at high speed using synthetic PEG emulsifiers and petroleum thickeners with isolated powdered extracts. Taila Paka Vidhi is a slow kinetic molecular infusion where the plant cells rupture naturally and bond to triglycerides.',
    integrityMarkers: [
      'No crackling sound when dropped on heat (confirms 0% water content)',
      'Rich, natural deep botanical hue without added cosmetic dyes',
      'No rancid odor after 24 months due to natural lipid-antioxidant saturation',
      'Soft non-sticky paste consistency at filtration'
    ]
  },
  {
    id: 'murchana-sanskara',
    sanskritName: 'Sneha Murchana Sanskara',
    englishTitle: 'The Pre-Treatment & Detoxification of Base Oils',
    category: 'Carrier Oil Refinement',
    classicalReference: 'Bhaishajya Ratnavali, Jwaradhikara 5/1273',
    objective: 'To remove raw plant impurities (Amadosha), eliminate foul vegetative odor, and increase the micro-capillary absorption capacity (Sukshma Guna) of virgin cold-pressed oils before herbal cooking.',
    stages: [
      {
        stageNumber: 1,
        title: 'De-gumming & Moisture Evacuation',
        description: 'Slow initial heating of raw sesame or coconut oil to break up natural colloidal plant gums.',
        biochemicalOutcome: 'Stabilizes the oil against premature rancidity and free fatty acid spike.'
      },
      {
        stageNumber: 2,
        title: 'Herbal Detoxifying Bolus (Murchana Churna)',
        description: 'Boiling the oil with a precise paste of Triphala (Amalaki, Haritaki, Bibhitaki), Musta (Nutgrass), Haridra (Turmeric), Lodhra, and Manjistha.',
        biochemicalOutcome: 'Tannins in Triphala bind and precipitate heavy trace contaminants; turmeric and manjistha infuse initial lipid-soluble antioxidants.'
      },
      {
        stageNumber: 3,
        title: 'Filter & Potentiation (Gandha & Varna Samskara)',
        description: 'Filtration through fine multi-layer muslin cloth.',
        biochemicalOutcome: 'Transforms crude oil into a silky, pleasant, amber carrier oil with significantly lower surface tension for dermal penetration.'
      }
    ],
    modernEmulsionContrast: 'Commercial cosmetic brands use chemical hexane solvent extraction, high-heat deodorization at 240°C, and bleaching clays which strip all native vitamins E and phytosterols.',
    integrityMarkers: [
      'Translucent amber-golden clarity with subtle herbal aroma',
      'Instant non-greasy dermal absorption upon skin contact',
      'Elimination of raw sesame/mustard pungent bitterness'
    ]
  },
  {
    id: 'shata-dhauta-vidhi',
    sanskritName: 'Shata Dhauta Ghrita Nirmana',
    englishTitle: '100-Fold Copper Hydro-Shearing Alchemy',
    category: 'Bio-Lipid Emulsification',
    classicalReference: 'Charaka Samhita Chikitsasthana 21 & Sushruta Samhita',
    objective: 'To transform dense, occlusive cow ghee into an ultra-light, feather-weight whipped micro-emulsion that penetrates all 7 layers of the human skin.',
    stages: [
      {
        stageNumber: 1,
        title: 'Purified Copper Vessel Preparation (Tamra Patra)',
        description: 'An authentic pure copper plate is sterilized and washed with lemon and rock salt to expose reactive elemental copper.',
        biochemicalOutcome: 'Creates a high-surface-area copper catalyst bed.'
      },
      {
        stageNumber: 2,
        title: '100 Sequential Washing & Manual Shearing Cycles',
        description: 'Pure A2 Cow Ghee is placed in the plate with chilled mountain water. It is manually rubbed with the palm or a copper bowl in circular motion for 100 consecutive cycles, draining and replenishing fresh water each time.',
        biochemicalOutcome: 'Mechanical shear breaks macro-lipid globules into nano-scale lipid vesicles while incorporating micro-elemental copper ions.'
      },
      {
        stageNumber: 3,
        title: 'The Silky Soufflé Climax',
        description: 'After 100 washes, the yellow solid butter transforms into a snow-white, cooling, non-comedogenic medicinal cream.',
        biochemicalOutcome: 'Zero greasy residue; binds water molecules directly into fatty acid chains (Water-in-Oil micro-matrix).'
      }
    ],
    modernEmulsionContrast: 'Modern creams require synthetic carbomers, parabens, polysorbates, and synthetic emulsifying waxes to keep oil and water mixed.',
    integrityMarkers: [
      'Brilliant pearl-white color (pure ghee is yellow)',
      'Subtle metallic-sweet natural aroma without any rancid butter notes',
      'Melts instantly at human skin temperature (37°C) without pore clogging'
    ]
  },
  {
    id: 'arka-kalpana',
    sanskritName: 'Arka Kalpana (Hydro-Distillation)',
    englishTitle: 'Hydro-Aromatic Steam Essence Distillation',
    category: 'Volatile Essence Extraction',
    classicalReference: 'Arka Prakasha of Ravana (Classical Distillation Treatise)',
    objective: 'To capture the volatile, delicate aromatic and thermodynamic properties of flowers (Rose, Jasmine) and roots (Vetiver) without thermal degradation.',
    stages: [
      {
        stageNumber: 1,
        title: 'Maceration in Pure Water (Drava Sthapana)',
        description: 'Fresh botanical petals and crushed roots soaked in pure spring water in a copper or glass distillation vessel (Arka Yantra) for 12 hours.',
        biochemicalOutcome: 'Osmotic swelling releases volatile terpene reservoirs from glandular trichomes.'
      },
      {
        stageNumber: 2,
        title: 'Controlled Low-Flame Vaporization (Mandagni Vashpa)',
        description: 'Gentle boiling where aromatic vapors ascend through the swan neck condenser.',
        biochemicalOutcome: 'Vapor carries volatile essential oil fractions and water-soluble botanical condensates.'
      },
      {
        stageNumber: 3,
        title: 'Condensation & Maturation',
        description: 'Collection of pristine, crystal-clear floral distillate (Arka).',
        biochemicalOutcome: 'Produces a stable, self-preserving aromatic hydrosol free of alcohols or chemical glycols.'
      }
    ],
    modernEmulsionContrast: 'Commercial "Rose waters" or "Toners" are usually 98% tap water + 1% synthetic fragrance + 0.5% solubilizer + 0.5% Phenoxyethanol.',
    integrityMarkers: [
      'Completely clear, uncolored liquid',
      'True botanical scent that matches freshly crushed flowers rather than heavy perfume',
      'Natural pH of 4.5 - 5.5 corresponding to human skin acid mantle'
    ]
  }
];

export const GREENWASHING_DECONSTRUCTIONS: GreenwashingDeconstruction[] = [
  {
    id: 'gw-1',
    commonMarketingClaim: '"100% Ayurvedic Saffron / Kumkumadi Miracle Cream"',
    actualCommercialFormulation: '90% Light Liquid Paraffin (Mineral Oil) + 5% Stearic Acid + 0.001% Saffron Extract + CI 15985 (Artificial Sunset Yellow Dye) + Synthetic Rose Parfum.',
    hiddenSyntheticsOrFillers: ['Mineral Oil / Liquidum Paraffinum', 'Synthetic Azo Dyes (CI 15985, CI 16255)', 'Synthetic Fragrance (Parfum)', 'Dimethicone'],
    authenticVedicStandard: 'Classical Kumkumadi Taila contains 26 specific botanical decoctions boiled in pure sesame oil (Tila Taila) and Goat Milk. It is naturally a dark amber-ruby lipid, NEVER a white or fluorescent orange cream.',
    howToDecodeOnLabel: 'Check the first 3 ingredients on the back INCI list. If you see Mineral Oil, Paraffin, Isopropyl Myristate, or Aqua before the herbs, it is an industrial mineral cream masquerading as Vedic.',
    riskToSkinBarrier: 'Occludes skin pores with petroleum byproduct, causing comedones while providing zero authentic cellular nutrition.'
  },
  {
    id: 'gw-2',
    commonMarketingClaim: '"Pure Natural Neem & Tea Tree Anti-Acne Face Wash"',
    actualCommercialFormulation: '75% Aqua + 15% Sodium Laureth Sulfate (SLES) + 5% Cocamidopropyl Betaine + 0.1% Neem Leaf Powder + CI 19140 (Yellow 5) & CI 42090 (Blue 1) to create fake green color.',
    hiddenSyntheticsOrFillers: ['Sodium Laureth Sulfate (SLES)', 'Cocamidopropyl Betaine', 'FD&C Green / Tartrazine Dyes', 'Disodium EDTA', 'Methylchloroisothiazolinone'],
    authenticVedicStandard: 'Classical skin cleansing uses "Kashaya Snana" (herbal decoctions) or "Ubtan / Snaniya Churna" (micro-milled pulse flours like Green Gram, Neem leaf, Sandalwood, and Lodhra) which gently remove sebum without stripping the acid mantle.',
    howToDecodeOnLabel: 'Look at the color. Real neem leaf extract is brown-green and does not foam into massive suds unless chemical sulfate surfactants are present.',
    riskToSkinBarrier: 'High alkaline pH (7.5-8.5) of sulfate foam damages the lipid barrier, triggers rebound sebum overproduction, and worsens acne inflammation long-term.'
  },
  {
    id: 'gw-3',
    commonMarketingClaim: '"Botanical Sandalwood Soap (Handmade & Ayurvedic)"',
    actualCommercialFormulation: 'Soap Base (Sodium Palmate, Sodium Palm Kernelate) + 2% Synthetic Sandalwood Fragrance + 0.01% Sandalwood extract + Titanium Dioxide.',
    hiddenSyntheticsOrFillers: ['Processed Soap Noodles / Palm Base', 'Synthetic Sandalwood Aroma (Sandalore / Bacdanol)', 'Titanium Dioxide', 'BHT (Preservative)'],
    authenticVedicStandard: 'True Sandalwood cleansing blocks use cold-pressed virgin oils saponified with plant wood-ash alkalis (Kshara) or infused with genuine Santalum album heartwood paste and wild vetiver roots.',
    howToDecodeOnLabel: 'True East Indian Sandalwood (Santalum album) is endangered and priced over $3,000/kg. A $2 soap bar boasting "pure sandalwood" is guaranteed to use synthetic fragrance.',
    riskToSkinBarrier: 'Synthetic sandalwood aromachemicals are among the top causes of allergic contact dermatitis and photo-sensitization.'
  },
  {
    id: 'gw-4',
    commonMarketingClaim: '"Ayurvedic Retinol Alternative Bakuchiol 2% Serum"',
    actualCommercialFormulation: 'Caprylic/Capric Triglyceride + 98% Hydrogenated Soybean Oil + 0.1% crude Babchi oil (unpurified, containing phototoxic psoralens).',
    hiddenSyntheticsOrFillers: ['Unpurified raw Babchi crude oil', 'Silicones (Cyclopentasiloxane)', 'Synthetic Emollients'],
    authenticVedicStandard: 'Vedic formulations prescribe Shodhana (purification) of Bakuchi seeds before formulation. Modern purified Bakuchiol isolates the therapeutic meroterpene to >99% purity, eliminating irritating psoralens.',
    howToDecodeOnLabel: 'Ensure the INCI explicitly states "Bakuchiol" (pure molecule), not just "Psoralea Corylifolia Seed Oil" for leave-on daytime facial serums, unless accompanied by safety certificates.',
    riskToSkinBarrier: 'Unpurified raw babchi seed oil exposed to direct sunlight can induce phototoxic hyperpigmentation (berloque dermatitis).'
  }
];

export const DOSHA_DERMAL_PROFILES: DoshaDermalProfile[] = [
  {
    dosha: 'Vata',
    sanskritName: 'Vata Twacha',
    elementalRoot: 'Air & Ether (Dry, Cold, Rough, Light, Mobile)',
    dermalManifestation: 'Thin, fine-pored, cool to touch, prone to premature fine lines, rough patches, dehydrated dullness, and compromised barrier integrity.',
    imbalanceTriggers: ['Dry autumn/winter weather', 'Excessive air conditioning', 'Over-exfoliation with harsh physical scrubs', 'High stress & irregular sleep'],
    idealBotanicals: [
      { sanskrit: 'Ashwagandha', botanical: 'Withania somnifera', role: 'Dermal density & adaptogenic stress shield' },
      { sanskrit: 'Bala', botanical: 'Sida cordifolia', role: 'Nerve nourishing & muscular tone' },
      { sanskrit: 'Yashtimadhu', botanical: 'Glycyrrhiza glabra', role: 'Deep demulcent hydration & moisture retention' },
      { sanskrit: 'Shatavari', botanical: 'Asparagus racemosus', role: 'Phytoestrogenic cellular plumping' }
    ],
    optimalCarrierVehicles: ['Murchita Sesame Oil (Tila Taila)', 'Almond Oil (Badam Taila)', '100x Washed Ghee (Shata Dhauta Ghrita)'],
    ingredientsToAvoid: ['Denatured Alcohol', 'High-percentage BHA/Salicylic acid', 'Clay masks left to dry until cracking', 'Foaming SLS cleansers'],
    classicalRitualPrinciple: '"Abhyanga & Snehana" — Daily application of warm lipid decoctions to seal intercellular ceramides and pacify kinetic drying Vata.'
  },
  {
    dosha: 'Pitta',
    sanskritName: 'Pitta Twacha',
    elementalRoot: 'Fire & Water (Hot, Sharp, Light, Acidic, Oily)',
    dermalManifestation: 'Warm, highly sensitive, prone to flushing, erythema, rosacea, inflammatory red papules, sun-spots, and photo-sensitivity.',
    imbalanceTriggers: ['Direct sun exposure', 'Spicy foods & alcohol', 'Synthetic artificial fragrances', 'Overheating & emotional anger'],
    idealBotanicals: [
      { sanskrit: 'Chandana', botanical: 'Santalum album', role: 'Instant thermal reduction & TRPV1 calming' },
      { sanskrit: 'Ushira (Khus)', botanical: 'Chrysopogon zizanioides', role: 'Deep capillary cooling & pore toning' },
      { sanskrit: 'Manjistha', botanical: 'Rubia cordifolia', role: 'Blood microcirculation purification & erythema reduction' },
      { sanskrit: 'Kumari', botanical: 'Aloe barbadensis', role: 'Anti-inflammatory polysaccharides & cooling gel matrix' }
    ],
    optimalCarrierVehicles: ['Cold-Pressed Coconut Oil (Narikela Taila)', '100x Washed Ghee in Copper Plate', 'Sunflower Seed Oil'],
    ingredientsToAvoid: ['Essential oils in high concentrations (Cinnamon, Clove)', 'Glycolic acid >10%', 'Synthetic Parfum', 'Hot water cleansing'],
    classicalRitualPrinciple: '"Sheeta & Prasadhana" — Cooling botanical compresses, floral Arka mists, and soothing lipids to pacify metabolic fire (Bhrajaka Pitta).'
  },
  {
    dosha: 'Kapha',
    sanskritName: 'Kapha Twacha',
    elementalRoot: 'Water & Earth (Cold, Heavy, Moist, Dull, Stable)',
    dermalManifestation: 'Thick, oily, well-hydrated, enlarged pores, prone to cystic congestion, open comedones, water retention, and dull lymphatic stagnation.',
    imbalanceTriggers: ['Heavy humid weather', 'Excess dairy & sugar intake', 'Sedentary routine', 'Over-application of heavy occlusive waxes/oils'],
    idealBotanicals: [
      { sanskrit: 'Nimba (Neem)', botanical: 'Azadirachta indica', role: 'Potent antimicrobial & 5-alpha reductase regulation' },
      { sanskrit: 'Haridra (Turmeric)', botanical: 'Curcuma longa', role: 'Antioxidant clearing & anti-inflammatory balance' },
      { sanskrit: 'Daruharidra', botanical: 'Berberis aristata', role: 'Berberine-rich bacterial biofilm breaker' },
      { sanskrit: 'Lodhra', botanical: 'Symplocos racemosa', role: 'Classical astringent (Kashaya) pore refiner' }
    ],
    optimalCarrierVehicles: ['Jojoba Seed Oil', 'Mustard Seed Oil (Sarshapa - light)', 'Herbal Decoctions & Distillates (Arka)'],
    ingredientsToAvoid: ['Heavy mineral oils', 'Solid coconut oil on active acne', 'Thick petrolatum ointments', 'Comedogenic fatty esters (Isopropyl Isostearate)'],
    classicalRitualPrinciple: '"Udvartana & Lekhana" — Invigorating dry micro-ground botanical grain scrubs and bitter clarifying waters to scrape stagnant sebum.'
  }
];

export const MYTH_BUSTERS = [
  {
    id: 'myth-1',
    myth: '"If an ingredient is natural or Ayurvedic, it cannot cause any allergic reaction or skin irritation."',
    verdict: 'FACT: UNTRUE & DANGEROUS',
    explanation: 'Plants contain thousands of complex organic molecules. Undiluted essential oils (like Cinnamon, Clove, Lemongrass), unpurified Bakuchi seeds, or contaminated herbs can cause acute allergic contact dermatitis and phototoxicity. Vedic science strictly mandates "Shodhana" (purification) and "Samskara" (processing with carrier bases) to neutralize plant irritants.'
  },
  {
    id: 'myth-2',
    myth: '"Modern scientific cosmetic actives (like Niacinamide, Peptides, Vitamin C) conflict with Vedic and botanical remedies."',
    verdict: 'FACT: FALSE — THEY ARE HIGHLY SYNERGISTIC',
    explanation: 'Modern actives are often pure isolated equivalents of the identical molecules discovered in classical herbs. For example, Madecassoside is Gotu Kola, Bakuchiol is Babchi, and Glabridin is Licorice. Combining standardized actives with classical whole-plant liposomes enhances bioavailability and barrier stability.'
  },
  {
    id: 'myth-3',
    myth: '"Ayurvedic face oils make acne-prone and oily skin worse."',
    verdict: 'FACT: NUANCED — DEPENDS ON THE CARRIER & PROCESSING',
    explanation: 'When prepared via classical Taila Paka Vidhi in high-linoleic cured sesame oil with astringent herbs (Lodhra, Manjistha, Neem), the lipid matches human sebum and signals sebocytes to downregulate oil overproduction. However, mass-market mineral oil or crude unrefined heavy coconut oil can certainly clog pores.'
  }
];
