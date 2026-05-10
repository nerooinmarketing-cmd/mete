import React, { createContext, useContext, useState, useEffect } from 'react';

export interface Product {
  id: number;
  titleEn: string; titleEs: string; titleFr: string;
  descEn: string; descEs: string; descFr: string;
  imageUrl: string; videoUrl: string;
  linkText: string; offset?: boolean;
  
  // Popup fields
  images: string[];
  benefitsEn: string; benefitsEs: string; benefitsFr: string;
  compositionEn: string; compositionEs: string; compositionFr: string;
  directionsEn: string; directionsEs: string; directionsFr: string;
  amazonLink: string;
}

export interface GlobalData {
  logoText: string;
  logoUrl: string;
  logoLink: string;
  menu1En: string; menu1Es: string; menu1Fr: string; menu1Link: string;
  menu2En: string; menu2Es: string; menu2Fr: string; menu2Link: string;
  menu3En: string; menu3Es: string; menu3Fr: string; menu3Link: string;
  menu4En: string; menu4Es: string; menu4Fr: string; menu4Link: string;
  discountCode: string;
  discountLink: string;
}

export interface HomeData {
  badgeEn: string; badgeEs: string; badgeFr: string;
  titleEn: string; titleEs: string; titleFr: string;
  descEn: string; descEs: string; descFr: string;
  button1En: string; button1Es: string; button1Fr: string;
  button2En: string; button2Es: string; button2Fr: string;
  imageUrl: string;
}

export interface AboutData {
  badgeEn: string; badgeEs: string; badgeFr: string;
  titleEn: string; titleEs: string; titleFr: string;
  descEn: string; descEs: string; descFr: string;
  stat1Value: string; stat1LabelEn: string; stat1LabelEs: string; stat1LabelFr: string;
  stat2Value: string; stat2LabelEn: string; stat2LabelEs: string; stat2LabelFr: string;
  image1Url: string; image2Url: string;
}

export interface Review {
  id: number;
  name: string; location: string; initials: string; rating: number;
  textEn: string; textEs: string; textFr: string;
}

export interface FooterData {
  descEn: string; descEs: string; descFr: string;
  copyrightEn: string; copyrightEs: string; copyrightFr: string;
  
  // Navigation Links
  navTitleEn: string; navTitleEs: string; navTitleFr: string;
  navLink1En: string; navLink1Es: string; navLink1Fr: string; navLink1Url: string;
  navLink2En: string; navLink2Es: string; navLink2Fr: string; navLink2Url: string;
  navLink3En: string; navLink3Es: string; navLink3Fr: string; navLink3Url: string;
  navLink4En: string; navLink4Es: string; navLink4Fr: string; navLink4Url: string;

  // Information Links
  infoTitleEn: string; infoTitleEs: string; infoTitleFr: string;
  infoLink1En: string; infoLink1Es: string; infoLink1Fr: string; infoLink1Url: string;
  infoLink2En: string; infoLink2Es: string; infoLink2Fr: string; infoLink2Url: string;
  infoLink3En: string; infoLink3Es: string; infoLink3Fr: string; infoLink3Url: string;
  infoLink4En: string; infoLink4Es: string; infoLink4Fr: string; infoLink4Url: string;

  // Support
  supportTitleEn: string; supportTitleEs: string; supportTitleFr: string;
  supportDescEn: string; supportDescEs: string; supportDescFr: string;
  contactBtnEn: string; contactBtnEs: string; contactBtnFr: string; contactBtnUrl: string;

  // Social Links
  instagramUrl: string;
  twitterUrl: string;
  facebookUrl: string;
}

export interface DiscountLead {
  id: number;
  firstName: string;
  lastName: string;
  phone: string;
  email: string;
  country: string;
  city: string;
  date: string;
}

export interface NewsletterLead {
  id: number;
  email: string;
  date: string;
}

export interface WelcomePopupData {
  isActive: boolean;
  imageUrl: string;
  titleEn: string; titleEs: string; titleFr: string;
  descEn: string; descEs: string; descFr: string;
  btn1TextEn: string; btn1TextEs: string; btn1TextFr: string;
  btn1Url: string;
  btn2TextEn: string; btn2TextEs: string; btn2TextFr: string;
}

interface AppState {
  language: 'en' | 'es' | 'fr';
  setLanguage: (lang: 'en' | 'es' | 'fr') => void;
  adminLang: 'en' | 'tr';
  setAdminLang: (lang: 'en' | 'tr') => void;
  globalData: GlobalData;
  updateGlobal: (data: GlobalData) => void;
  products: Product[];
  updateProduct: (product: Product) => void;
  addProduct: (product: Product) => void;
  deleteProduct: (id: number) => void;
  homeData: HomeData;
  updateHome: (data: HomeData) => void;
  aboutData: AboutData;
  updateAbout: (data: AboutData) => void;
  reviews: Review[];
  updateReview: (review: Review) => void;
  footerData: FooterData;
  updateFooter: (data: FooterData) => void;
  discountLeads: DiscountLead[];
  addDiscountLead: (lead: Omit<DiscountLead, 'id' | 'date'>) => void;
  deleteDiscountLead: (id: number) => void;
  newsletterLeads: NewsletterLead[];
  addNewsletterLead: (email: string) => void;
  deleteNewsletterLead: (id: number) => void;
  welcomePopupData: WelcomePopupData;
  updateWelcomePopup: (data: WelcomePopupData) => void;
}

const defaultPopupFields = {
  images: [
    "https://lh3.googleusercontent.com/aida-public/AB6AXuD3sygrqrC44uuuoStIths0D-SmjV4bMgbhJf4udUWv8soJ1jkl4oedV2NdEuoq5eatEClBNNNXQ0ndh_xZ5Wzm3rsUwEhbkC-L3BNx1tkcjL-sWB_dIoFJfGWQqsY4y8Kok0sN0eZvC_DAyfhvQEs2f4pIzI_q-ynNTQUKsqCaKdPdgOMZCzcrjOd-tAu0RszOD4SiHpB3fMSPAcYZDSq6ayLNXPcvnKMOq7Oc9WyAw0TYf6FzmjGFV-syEu6OwPyWpJ2xl2CR_RZE",
    "https://lh3.googleusercontent.com/aida-public/AB6AXuDUn6zpVQsSeZCVEbl0GvWckUIUa6x5_tBOMVt2-qlHpac4f5Vxm_IclRA1UjrQfamu7RMQmzb-dUVOm2eDpV1CtWzH8AxeH6jrH9ORp0bZXEtTJ3zGbQ-RlzAZDJLbuq8CEWo8z8RoO7P-laEFhd4y21B5p8xZufZ4OFzfAgFyGA18au7U2IkXEhkuGfQi1L2ReUfGdy98eWTHY4Fxz9qOAZ5TGsU_kRxxAR8T-HDnOTRrqqLYX68JPzXwmcFYBxGyCOE2QDk5BlBh",
    "https://lh3.googleusercontent.com/aida-public/AB6AXuCDzVsREyREtcz8alO_DUAxk5bV19eirloJQ4yyI4MlW2cP6JNYX2N3giWmEuOIYLXOpewGOr4ke4FkFRugzJVc89qQ2I6PfTAfvwZ7n60rHD_q__mRWPxzrcx1gkmAzk2TG-8gq1DMevG2VGNj3AlVs8WiMVMvIig-7Sg2CRTlCZEBhZKiBhXGzAoVjV_NzQ9ZT6dc-KdjnhQUZ__Ln1wbolOMaWa__7uH63tKaZZ3A4tr_46Z6ygFGha0BnWl0GhBf6_kjHnvXLXR",
    "https://lh3.googleusercontent.com/aida-public/AB6AXuAC8A9vdHhpXN9OSLzl51MEi94ozV_3z7i_vZnxO5lvtrsWv0yle8_kAuL6PbIiARwGtGEkgmIJP4Vv7I6PkSlyTTzgYRxU154rlHCQQ77X9J8ez8PN0CqzwA09x3trZrSdKYDfMo7fJIWH2_ZwKfdli4NrXXtIFNESuhZdmBGfwEhqCHfNEDwkiqtL_3Bi6S4MJicrIVVEGij8vpj1bvufNfAF6LJVb1jZx_4I6ptHRz3DDRJYKys2IwiDE0dQ2HN5BhLcA_QHgNyd",
    "https://lh3.googleusercontent.com/aida-public/AB6AXuC2iJbiXH7bIUJ6oAyxCwjsc_U8rWTABvpUMHeSbfQiV7faD_G7i7j1_bUnWafEPOmKAwrrBYVkAk5E2FBsc7rH8M3oLtLfegERWOIB4tRtEfSa6iFhEStwAtGfL19doWJRe5HGRdz6HTdJ9_fe0oaL85wLKIQrIDQGBI0i_BocGznW7xVM4eDcEbBnTQhUbdew4cpLw-2ZGul17BWLgWEUfrWYL3UxO5PSG24s9__z7BDbjlv1P2GXtRVJ3eUuuvsDK6ul2h2FbAdi"
  ],
  benefitsEn: "Effective against a wide range of bacteria\nLong-lasting formula for overnight relief\nEasy to apply gel consistency",
  benefitsEs: "Eficaz contra una amplia gama de bacterias\nFórmula de larga duración para alivio nocturno\nConsistencia de gel fácil de aplicar",
  benefitsFr: "Efficace contre une large gamme de bactéries\nFormule longue durée pour un soulagement nocturne\nConsistance de gel facile à appliquer",
  compositionEn: "Our proprietary blend includes high-purity L-Glutamine, Omega-3 Phospholipids, and Bio-Available Zinc, synthesized in a sterile lab environment to ensure maximum bioavailability.",
  compositionEs: "Nuestra mezcla patentada incluye L-Glutamina de alta pureza, fosfolípidos Omega-3 y zinc biodisponible, sintetizados en un entorno de laboratorio estéril para garantizar la máxima biodisponibilidad.",
  compositionFr: "Notre mélange exclusif comprend de la L-Glutamine de haute pureté, des phospholipides oméga-3 et du zinc biodisponible, synthétisés dans un environnement de laboratoire stérile pour assurer une biodisponibilité maximale.",
  directionsEn: "Sanitize contact area with a sterile damp cloth.\nAdminister 1cm dosage into the lower orbital cavity.",
  directionsEs: "Desinfecte el área de contacto con un paño húmedo estéril.\nAdministre una dosis de 1 cm en la cavidad orbital inferior.",
  directionsFr: "Désinfectez la zone de contact avec un chiffon humide stérile.\nAdministrez une dose de 1 cm dans la cavité orbitaire inférieure.",
  amazonLink: "#"
};

const INITIAL_PRODUCTS: Product[] = [
  {
    id: 1,
    titleEn: "Terrapet", titleEs: "Terrapet", titleFr: "Terrapet",
    descEn: "500 IU/g + 5 mg/g eye ointment (Bacitracin - Neomycin Sulfate)",
    descEs: "500 IU/g + 5 mg/g pomada oftálmica (Bacitracina - Sulfato de Neomicina)",
    descFr: "500 IU/g + 5 mg/g pommade ophtalmique (Bacitracine - Sulfate de Néomycine)",
    imageUrl: "https://images.unsplash.com/photo-1583337130417-3346a1be7dee?auto=format&fit=crop&q=80&w=800",
    videoUrl: "", linkText: "Discover Benefits",
    images: [
      "https://lh3.googleusercontent.com/aida-public/AB6AXuD3sygrqrC44uuuoStIths0D-SmjV4bMgbhJf4udUWv8soJ1jkl4oedV2NdEuoq5eatEClBNNNXQ0ndh_xZ5Wzm3rsUwEhbkC-L3BNx1tkcjL-sWB_dIoFJfGWQqsY4y8Kok0sN0eZvC_DAyfhvQEs2f4pIzI_q-ynNTQUKsqCaKdPdgOMZCzcrjOd-tAu0RszOD4SiHpB3fMSPAcYZDSq6ayLNXPcvnKMOq7Oc9WyAw0TYf6FzmjGFV-syEu6OwPyWpJ2xl2CR_RZE",
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDUn6zpVQsSeZCVEbl0GvWckUIUa6x5_tBOMVt2-qlHpac4f5Vxm_IclRA1UjrQfamu7RMQmzb-dUVOm2eDpV1CtWzH8AxeH6jrH9ORp0bZXEtTJ3zGbQ-RlzAZDJLbuq8CEWo8z8RoO7P-laEFhd4y21B5p8xZufZ4OFzfAgFyGA18au7U2IkXEhkuGfQi1L2ReUfGdy98eWTHY4Fxz9qOAZ5TGsU_kRxxAR8T-HDnOTRrqqLYX68JPzXwmcFYBxGyCOE2QDk5BlBh",
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCDzVsREyREtcz8alO_DUAxk5bV19eirloJQ4yyI4MlW2cP6JNYX2N3giWmEuOIYLXOpewGOr4ke4FkFRugzJVc89qQ2I6PfTAfvwZ7n60rHD_q__mRWPxzrcx1gkmAzk2TG-8gq1DMevG2VGNj3AlVs8WiMVMvIig-7Sg2CRTlCZEBhZKiBhXGzAoVjV_NzQ9ZT6dc-KdjnhQUZ__Ln1wbolOMaWa__7uH63tKaZZ3A4tr_46Z6ygFGha0BnWl0GhBf6_kjHnvXLXR",
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAC8A9vdHhpXN9OSLzl51MEi94ozV_3z7i_vZnxO5lvtrsWv0yle8_kAuL6PbIiARwGtGEkgmIJP4Vv7I6PkSlyTTzgYRxU154rlHCQQ77X9J8ez8PN0CqzwA09x3trZrSdKYDfMo7fJIWH2_ZwKfdli4NrXXtIFNESuhZdmBGfwEhqCHfNEDwkiqtL_3Bi6S4MJicrIVVEGij8vpj1bvufNfAF6LJVb1jZx_4I6ptHRz3DDRJYKys2IwiDE0dQ2HN5BhLcA_QHgNyd",
      "https://lh3.googleusercontent.com/aida-public/AB6AXuC2iJbiXH7bIUJ6oAyxCwjsc_U8rWTABvpUMHeSbfQiV7faD_G7i7j1_bUnWafEPOmKAwrrBYVkAk5E2FBsc7rH8M3oLtLfegERWOIB4tRtEfSa6iFhEStwAtGfL19doWJRe5HGRdz6HTdJ9_fe0oaL85wLKIQrIDQGBI0i_BocGznW7xVM4eDcEbBnTQhUbdew4cpLw-2ZGul17BWLgWEUfrWYL3UxO5PSG24s9__z7BDbjlv1P2GXtRVJ3eUuuvsDK6ul2h2FbAdi"
    ],
    benefitsEn: "Terrapet\nA broad-spectrum antibiotic combination containing Bacitracin and Neomycin. With its bactericidal effect, it helps eliminate susceptible microorganisms that cause eye infections.\nCore Formulation\nBacitracin: Effective against gram-positive microorganisms (streptococci, anaerobic cocci, Clostridium spp., Corynebacterium spp., Neisseria gonorrhoeae, Neisseria meningitidis, and Fusobacterium spp.).\nNeomycin: Primarily targets gram-negative microorganisms (E. coli, Enterobacter aerogenes, Pasteurella spp., Proteus vulgaris, Salmonella spp., Shigella spp., Haemophilus influenzae, Neisseria meningitidis, and Vibrio cholerae).",
    benefitsEs: "Terrapet\nUna combinación de antibióticos de amplio espectro que contiene Bacitracina y Neomicina. Con su efecto bactericida, ayuda a eliminar los microorganismos susceptibles que causan infecciones oculares.\nFormulación Principal\nBacitracina: Eficaz contra microorganismos grampositivos.\nNeomicina: Se dirige principalmente a microorganismos gramnegativos.",
    benefitsFr: "Terrapet\nUne combinaison d'antibiotiques à large spectre contenant de la Bacitracine et de la Néomycine. Avec son effet bactéricide, il aide à éliminer les micro-organismes sensibles qui causent des infections oculaires.\nFormulation de Base\nBacitracine: Efficace contre les micro-organismes à Gram positif.\nNéomycine: Cible principalement les micro-organismes à Gram négatif.",
    compositionEn: "01 | Preparation: Prepare the affected eye for topical administration.\n02 | Administration: Administer Terrapet topically to the eye 2-4 times daily.\n03 | Observation: Monitor your pet closely after application, especially cats, for any signs of adverse reactions.",
    compositionEs: "01 | Preparación: Prepare el ojo afectado para la administración tópica.\n02 | Administración: Administre Terrapet tópicamente en el ojo 2-4 veces al día.\n03 | Observación: Controle a su mascota de cerca después de la aplicación, especialmente a los gatos, para detectar cualquier signo de reacciones adversas.",
    compositionFr: "01 | Préparation: Préparez l'œil affecté pour l'administration topique.\n02 | Administration: Administrez Terrapet par voie topique dans l'œil 2 à 4 fois par jour.\n03 | Observation: Surveillez attentivement votre animal après l'application, en particulier les chats, pour détecter tout signe d'effets indésirables.",
    directionsEn: "WARNINGS & PRECAUTIONS: \nCaution: In case of any possible situation, stop using the drug. If more symptoms occur, please consult a veterinarian.\nCat Warning (Severe): Serious, life-threatening hypersensitivity (anaphylactic) reactions have been reported in some cats. Discontinue treatment and contact your veterinarian immediately if your cat shows swelling of the face, itching, weakness, vomiting, or difficulty breathing within 4 hours of application.\nNote: May result in an overgrowth of resistant organisms such as Monilia, staphylococci, and other species of bacteria. If new infections due to nonsensitive bacteria or fungi appear, appropriate measures should be taken.\nRECOMMENDED STORAGE: \nStore at controlled room temperature between 20° to 25°C (68° to 77°F).\nExcursions permitted between 15° to 30°C (59° to 86°F).",
    directionsEs: "ADVERTENCIAS Y PRECAUCIONES: \nPrecaución: En caso de cualquier situación posible, deje de usar el medicamento. Si ocurren más síntomas, consulte a un veterinario.\nAdvertencia para gatos (grave): Se han notificado reacciones de hipersensibilidad (anafilácticas) graves y potencialmente mortales en algunos gatos. Suspenda el tratamiento y comuníquese con su veterinario inmediatamente si su gato muestra hinchazón de la cara, picazón, debilidad, vómitos o dificultad para respirar dentro de las 4 horas posteriores a la aplicación.\nNota: Puede resultar en un crecimiento excesivo de organismos resistentes como Monilia, estafilococos y otras especies de bacterias. Si aparecen nuevas infecciones debido a bacterias u hongos no sensibles, se deben tomar las medidas adecuadas.\nALMACENAMIENTO RECOMENDADO: \nAlmacenar a temperatura ambiente controlada entre 20° y 25°C (68° a 77°F).\nExcursiones permitidas entre 15° y 30°C (59° a 86°F).",
    directionsFr: "AVERTISSEMENTS ET PRÉCAUTIONS: \nAttention: En cas de situation possible, arrêtez d'utiliser le médicament. Si d'autres symptômes apparaissent, veuillez consulter un vétérinaire.\nAvertissement pour les chats (sévère): Des réactions d'hypersensibilité (anaphylactiques) graves et potentiellement mortelles ont été signalées chez certains chats. Arrêtez le traitement et contactez immédiatement votre vétérinaire si votre chat présente un gonflement du visage, des démangeaisons, une faiblesse, des vomissements ou des difficultés respiratoires dans les 4 heures suivant l'application.\nRemarque: Peut entraîner une prolifération d'organismes résistants tels que Monilia, staphylocoques et autres espèces de bactéries. Si de nouvelles infections dues à des bactéries ou des champignons non sensibles apparaissent, des mesures appropriées doivent être prises.\nSTOCKAGE RECOMMANDÉ: \nConserver à température ambiante contrôlée entre 20° et 25°C (68° à 77°F).\nExcursions autorisées entre 15° et 30°C (59° à 86°F).",
    amazonLink: "#"
  }
];

const INITIAL_GLOBAL: GlobalData = {
  logoText: "Mete Pet",
  logoUrl: "",
  logoLink: "/",
  menu1En: "Home", menu1Es: "Inicio", menu1Fr: "Accueil", menu1Link: "#home",
  menu2En: "The Apothecary", menu2Es: "La Botica", menu2Fr: "L'Apothicaire", menu2Link: "#products",
  menu3En: "Journal", menu3Es: "Diario", menu3Fr: "Journal", menu3Link: "#reviews",
  menu4En: "Our Philosophy", menu4Es: "Nuestra Filosofía", menu4Fr: "Notre Philosophie", menu4Link: "#about",
  discountCode: "METEPT05",
  discountLink: "#products",
};

const INITIAL_HOME: HomeData = {
  badgeEn: "The Modern Apothecary", badgeEs: "El Boticario Moderno", badgeFr: "L'Apothicaire Moderne",
  titleEn: "How to Use\nVetromycin", titleEs: "Cómo Usar\nVetromycin", titleFr: "Comment Utiliser\nVetromycin",
  descEn: "10.00IU/g+5mg/g Pet Eye Ointment\n(Oxytetracycline HCl with Polymyxin B Sulfate)",
  descEs: "10.00IU/g+5mg/g Pomada Oftálmica para Mascotas\n(Oxitetraciclina HCl con Sulfato de Polimixina B)",
  descFr: "10.00IU/g+5mg/g Pommade Ophtalmique pour Animaux\n(Oxytétracycline HCl avec Sulfate de Polymyxine B)",
  button1En: "Explore Products", button1Es: "Explorar Productos", button1Fr: "Explorer les Produits",
  button2En: "About Us", button2Es: "Sobre Nosotros", button2Fr: "À Propos",
  imageUrl: "https://images.unsplash.com/photo-1552053831-71594a27632d?auto=format&fit=crop&q=80&w=1200"
};

const INITIAL_ABOUT: AboutData = {
  badgeEn: "Our Story", badgeEs: "Nuestra Historia", badgeFr: "Notre Histoire",
  titleEn: "ABOUT METE PET", titleEs: "SOBRE METE PET", titleFr: "À PROPOS DE METE PET",
  descEn: "Mete Pet is dedicated to providing premium care for your companions. We believe that pet care should be a ritual of love, offering the best medical and wellness essentials.",
  descEs: "Mete Pet se dedica a brindar atención premium para sus compañeros. Creemos que el cuidado de las mascotas debe ser un ritual de amor, ofreciendo los mejores elementos esenciales médicos y de bienestar.",
  descFr: "Mete Pet se consacre à fournir des soins de qualité supérieure à vos compagnons. Nous pensons que les soins aux animaux de compagnie doivent être un rituel d'amour, offrant les meilleurs produits médicaux et de bien-être.",
  stat1Value: "12k+", stat1LabelEn: "Happy Pets", stat1LabelEs: "Mascotas Felices", stat1LabelFr: "Animaux Heureux",
  stat2Value: "100%", stat2LabelEn: "Ethically Sourced", stat2LabelEs: "Origen Ético", stat2LabelFr: "Source Éthique",
  image1Url: "https://images.unsplash.com/photo-1516733725897-1aa73b87c8e8?auto=format&fit=crop&q=80&w=1000",
  image2Url: "https://images.unsplash.com/photo-1534361960057-19889db9621e?auto=format&fit=crop&q=80&w=800"
};

const INITIAL_REVIEWS: Review[] = [
  {
    id: 1, name: "Eleanor Vance", location: "London, UK", initials: "EV", rating: 5,
    textEn: "The Vitality Nectar has completely transformed Jasper's energy. At 11, he's moving like a puppy again.",
    textEs: "El Néctar de Vitalidad ha transformado completamente la energía de Jasper. A los 11 años, se mueve como un cachorro de nuevo.",
    textFr: "Le Nectar de Vitalité a complètement transformé l'énergie de Jasper. À 11 ans, il bouge à nouveau comme un chiot."
  },
  {
    id: 2, name: "Julian Rossi", location: "Milan, IT", initials: "JR", rating: 5,
    textEn: "I finally found a brand that respects my home's aesthetic while providing the best possible nutrition.",
    textEs: "Finalmente encontré una marca que respeta la estética de mi hogar mientras proporciona la mejor nutrición posible.",
    textFr: "J'ai enfin trouvé une marque qui respecte l'esthétique de ma maison tout en offrant la meilleure nutrition possible."
  },
  {
    id: 3, name: "Sarah Jenkins", location: "New York, US", initials: "SJ", rating: 5,
    textEn: "Their commitment to ethical sourcing and rigorous quality standards is exactly what the pet industry missed.",
    textEs: "Su compromiso con el abastecimiento ético y los rigurosos estándares de calidad es exactamente lo que le faltaba a la industria de mascotas.",
    textFr: "Leur engagement envers un approvisionnement éthique et des normes de qualité rigoureuses est exactement ce qui manquait à l'industrie des animaux de compagnie."
  }
];

const INITIAL_FOOTER: FooterData = {
  descEn: "Nurturing the profound bond between human and kin through intentional design, scientific rigor, and restorative botanical care.",
  descEs: "Fomentando el profundo vínculo entre humanos y sus seres queridos a través del diseño intencional, el rigor científico y el cuidado botánico restaurador.",
  descFr: "Nourrir le lien profond entre l'homme et ses proches grâce à un design intentionnel, une rigueur scientifique et des soins botaniques réparateurs.",
  copyrightEn: "© 2024 Mete Pet. All rights reserved.",
  copyrightEs: "© 2024 Mete Pet. Todos los derechos reservados.",
  copyrightFr: "© 2024 Mete Pet. Tous droits réservés.",
  
  navTitleEn: "NAVIGATION", navTitleEs: "NAVEGACIÓN", navTitleFr: "NAVIGATION",
  navLink1En: "The Collections", navLink1Es: "Las Colecciones", navLink1Fr: "Les Collections", navLink1Url: "#products",
  navLink2En: "Brand Philosophy", navLink2Es: "Filosofía de Marca", navLink2Fr: "Philosophie de Marque", navLink2Url: "#about",
  navLink3En: "The Journal", navLink3Es: "El Diario", navLink3Fr: "Le Journal", navLink3Url: "#reviews",
  navLink4En: "Press & Media", navLink4Es: "Prensa y Medios", navLink4Fr: "Presse et Médias", navLink4Url: "#",

  infoTitleEn: "INFORMATION", infoTitleEs: "INFORMACIÓN", infoTitleFr: "INFORMATION",
  infoLink1En: "Partnerships", infoLink1Es: "Asociaciones", infoLink1Fr: "Partenariats", infoLink1Url: "#",
  infoLink2En: "Privacy Policy", infoLink2Es: "Política de Privacidad", infoLink2Fr: "Politique de Confidentialité", infoLink2Url: "#",
  infoLink3En: "Terms of Use", infoLink3Es: "Términos de Uso", infoLink3Fr: "Conditions d'Utilisation", infoLink3Url: "#",
  infoLink4En: "Connect With Us", infoLink4Es: "Conéctate con Nosotros", infoLink4Fr: "Connectez-vous avec Nous", infoLink4Url: "#",

  supportTitleEn: "SUPPORT", supportTitleEs: "SOPORTE", supportTitleFr: "SUPPORT",
  supportDescEn: "Need assistance with your sanctuary essentials? Our care team is here to help.",
  supportDescEs: "¿Necesita ayuda con los elementos esenciales de su santuario? Nuestro equipo de atención está aquí para ayudar.",
  supportDescFr: "Besoin d'aide avec les essentiels de votre sanctuaire ? Notre équipe de soins est là pour vous aider.",
  contactBtnEn: "CONTACT US", contactBtnEs: "CONTÁCTENOS", contactBtnFr: "NOUS CONTACTER", contactBtnUrl: "#",

  instagramUrl: "#",
  twitterUrl: "#",
  facebookUrl: "#",
};

const INITIAL_WELCOME_POPUP: WelcomePopupData = {
  isActive: false,
  imageUrl: "https://images.unsplash.com/photo-1583337130417-3346a1be7dee?auto=format&fit=crop&q=80&w=800",
  titleEn: "Welcome to Mete Pet", titleEs: "Bienvenido a Mete Pet", titleFr: "Bienvenue chez Mete Pet",
  descEn: "Discover our premium pet care products designed for the well-being of your furry friends.",
  descEs: "Descubre nuestros productos premium para el cuidado de mascotas diseñados para el bienestar de tus amigos peludos.",
  descFr: "Découvrez nos produits de soins pour animaux haut de gamme conçus pour le bien-être de vos amis à fourrure.",
  btn1TextEn: "Buy on Amazon", btn1TextEs: "Comprar en Amazon", btn1TextFr: "Acheter sur Amazon",
  btn1Url: "#",
  btn2TextEn: "Explore Site", btn2TextEs: "Explorar Sitio", btn2TextFr: "Explorer le Site"
};

import { collection, doc, onSnapshot, setDoc, addDoc, deleteDoc, getDocs, getDocFromServer } from 'firebase/firestore';
import { db, auth, handleFirestoreError, OperationType } from '../firebase';
import { onAuthStateChanged } from 'firebase/auth';

const AppContext = createContext<AppState | undefined>(undefined);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguage] = useState<'en' | 'es' | 'fr'>('en');
  const [adminLang, setAdminLang] = useState<'en' | 'tr'>(() => {
    return (localStorage.getItem('app_admin_lang') as 'en' | 'tr') || 'en';
  });
  
  const [isAuthReady, setIsAuthReady] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [userId, setUserId] = useState<string | null>(null);

  const [products, setProducts] = useState<Product[]>(INITIAL_PRODUCTS);
  const [globalData, setGlobalData] = useState<GlobalData>(INITIAL_GLOBAL);
  const [homeData, setHomeData] = useState<HomeData>(INITIAL_HOME);
  const [aboutData, setAboutData] = useState<AboutData>(INITIAL_ABOUT);
  const [reviews, setReviews] = useState<Review[]>(INITIAL_REVIEWS);
  const [footerData, setFooterData] = useState<FooterData>(INITIAL_FOOTER);
  const [discountLeads, setDiscountLeads] = useState<DiscountLead[]>([]);
  const [newsletterLeads, setNewsletterLeads] = useState<NewsletterLead[]>([]);
  const [welcomePopupData, setWelcomePopupData] = useState<WelcomePopupData>(INITIAL_WELCOME_POPUP);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setUserId(user ? user.uid : null);
      setIsAuthReady(true);
    });
    return () => unsubscribe();
  }, []);

  // Test connection on boot
  useEffect(() => {
    async function testConnection() {
      try {
        await getDocFromServer(doc(db, 'settings', 'connection_test'));
      } catch (error) {
        if(error instanceof Error && error.message.includes('the client is offline')) {
          console.error("Please check your Firebase configuration. ");
        }
      }
    }
    testConnection();
  }, []);

  useEffect(() => {
    if (!isAuthReady) return;

    let loadedCount = 0;
    const totalToLoad = 7;
    const checkLoaded = () => {
      loadedCount++;
      if (loadedCount >= totalToLoad) {
        setIsLoading(false);
      }
    };

    const unsubProducts = onSnapshot(collection(db, 'products'), (snapshot) => {
      if (!snapshot.empty) {
        setProducts(snapshot.docs.map(doc => ({ id: Number(doc.id), ...doc.data() } as Product)));
      }
      checkLoaded();
    }, (error) => {
      handleFirestoreError(error, OperationType.LIST, 'products');
      checkLoaded();
    });

    const unsubGlobal = onSnapshot(doc(db, 'settings', 'global'), (docSnap) => {
      if (docSnap.exists()) setGlobalData({ ...INITIAL_GLOBAL, ...docSnap.data() } as GlobalData);
      checkLoaded();
    }, (error) => {
      handleFirestoreError(error, OperationType.GET, 'settings/global');
      checkLoaded();
    });

    const unsubHome = onSnapshot(doc(db, 'settings', 'home'), (docSnap) => {
      if (docSnap.exists()) setHomeData({ ...INITIAL_HOME, ...docSnap.data() } as HomeData);
      checkLoaded();
    }, (error) => {
      handleFirestoreError(error, OperationType.GET, 'settings/home');
      checkLoaded();
    });

    const unsubAbout = onSnapshot(doc(db, 'settings', 'about'), (docSnap) => {
      if (docSnap.exists()) setAboutData({ ...INITIAL_ABOUT, ...docSnap.data() } as AboutData);
      checkLoaded();
    }, (error) => {
      handleFirestoreError(error, OperationType.GET, 'settings/about');
      checkLoaded();
    });

    const unsubReviews = onSnapshot(collection(db, 'reviews'), (snapshot) => {
      if (!snapshot.empty) {
        setReviews(snapshot.docs.map(doc => ({ id: Number(doc.id), ...doc.data() } as Review)));
      }
      checkLoaded();
    }, (error) => {
      handleFirestoreError(error, OperationType.LIST, 'reviews');
      checkLoaded();
    });

    const unsubFooter = onSnapshot(doc(db, 'settings', 'footer'), (docSnap) => {
      if (docSnap.exists()) setFooterData({ ...INITIAL_FOOTER, ...docSnap.data() } as FooterData);
      checkLoaded();
    }, (error) => {
      handleFirestoreError(error, OperationType.GET, 'settings/footer');
      checkLoaded();
    });

    const unsubWelcomePopup = onSnapshot(doc(db, 'settings', 'welcomePopup'), (docSnap) => {
      if (docSnap.exists()) setWelcomePopupData({ ...INITIAL_WELCOME_POPUP, ...docSnap.data() } as WelcomePopupData);
      checkLoaded();
    }, (error) => {
      handleFirestoreError(error, OperationType.GET, 'settings/welcomePopup');
      checkLoaded();
    });

    // Leads are only readable by admin, but we can try to listen. If it fails due to permissions, we catch it.
    let unsubDiscountLeads = () => {};
    let unsubNewsletterLeads = () => {};

    if (userId) {
      unsubDiscountLeads = onSnapshot(collection(db, 'discountLeads'), (snapshot) => {
        setDiscountLeads(snapshot.docs.map(doc => ({ id: Number(doc.id), ...doc.data() } as DiscountLead)));
      }, (error) => {
        console.warn("Could not load discount leads (requires admin):", error);
      });

      unsubNewsletterLeads = onSnapshot(collection(db, 'newsletterLeads'), (snapshot) => {
        setNewsletterLeads(snapshot.docs.map(doc => ({ id: Number(doc.id), ...doc.data() } as NewsletterLead)));
      }, (error) => {
        console.warn("Could not load newsletter leads (requires admin):", error);
      });
    }

    return () => {
      unsubProducts();
      unsubGlobal();
      unsubHome();
      unsubAbout();
      unsubReviews();
      unsubFooter();
      unsubWelcomePopup();
      unsubDiscountLeads();
      unsubNewsletterLeads();
    };
  }, [isAuthReady, userId]);

  useEffect(() => { localStorage.setItem('app_admin_lang', adminLang); }, [adminLang]);

  const updateProduct = async (updated: Product) => {
    try {
      await setDoc(doc(db, 'products', String(updated.id)), updated);
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, `products/${updated.id}`);
    }
  };

  const addProduct = async (product: Product) => {
    try {
      await setDoc(doc(db, 'products', String(product.id)), product);
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, `products/${product.id}`);
    }
  };

  const deleteProduct = async (id: number) => {
    try {
      await deleteDoc(doc(db, 'products', String(id)));
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, `products/${id}`);
    }
  };

  const updateGlobal = async (data: GlobalData) => {
    try {
      await setDoc(doc(db, 'settings', 'global'), data);
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, 'settings/global');
    }
  };

  const updateHome = async (data: HomeData) => {
    try {
      await setDoc(doc(db, 'settings', 'home'), data);
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, 'settings/home');
    }
  };

  const updateAbout = async (data: AboutData) => {
    try {
      await setDoc(doc(db, 'settings', 'about'), data);
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, 'settings/about');
    }
  };

  const updateReview = async (updated: Review) => {
    try {
      await setDoc(doc(db, 'reviews', String(updated.id)), updated);
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, `reviews/${updated.id}`);
    }
  };

  const updateFooter = async (data: FooterData) => {
    try {
      await setDoc(doc(db, 'settings', 'footer'), data);
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, 'settings/footer');
    }
  };

  const updateWelcomePopup = async (data: WelcomePopupData) => {
    try {
      await setDoc(doc(db, 'settings', 'welcomePopup'), data);
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, 'settings/welcomePopup');
    }
  };

  const addDiscountLead = async (leadData: Omit<DiscountLead, 'id' | 'date'>) => {
    try {
      const newId = Date.now();
      const newLead: DiscountLead = {
        ...leadData,
        id: newId,
        date: new Date().toISOString()
      };
      await setDoc(doc(db, 'discountLeads', String(newId)), newLead);
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, 'discountLeads');
    }
  };

  const deleteDiscountLead = async (id: number) => {
    try {
      await deleteDoc(doc(db, 'discountLeads', String(id)));
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, `discountLeads/${id}`);
    }
  };

  const addNewsletterLead = async (email: string) => {
    try {
      const newId = Date.now();
      const newLead: NewsletterLead = {
        id: newId,
        email,
        date: new Date().toISOString()
      };
      await setDoc(doc(db, 'newsletterLeads', String(newId)), newLead);
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, 'newsletterLeads');
    }
  };

  const deleteNewsletterLead = async (id: number) => {
    try {
      await deleteDoc(doc(db, 'newsletterLeads', String(id)));
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, `newsletterLeads/${id}`);
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#006A5A]"></div>
      </div>
    );
  }

  return (
    <AppContext.Provider value={{ 
      language, setLanguage, 
      adminLang, setAdminLang,
      globalData, updateGlobal,
      products, updateProduct, addProduct, deleteProduct,
      homeData, updateHome,
      aboutData, updateAbout,
      reviews, updateReview,
      footerData, updateFooter,
      discountLeads, addDiscountLead, deleteDiscountLead,
      newsletterLeads, addNewsletterLead, deleteNewsletterLead,
      welcomePopupData, updateWelcomePopup
    }}>
      {children}
    </AppContext.Provider>
  );
}

export function useAppContext() {
  const context = useContext(AppContext);
  if (!context) throw new Error('useAppContext must be used within AppProvider');
  return context;
}
