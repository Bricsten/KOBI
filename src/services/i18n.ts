import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

const resources = {
  en: {
    translation: {
      account: 'Account',
      ctaCreateAccount: 'Create an account and start selling',
      visitProfile: 'Visit Profile',
      logOut: 'Log Out',
      categories: 'Categories',
      showing: 'Showing',
      of: 'of',
      vendor: 'Vendor',
      vendorsPlural: 'vendors',
      vendorSingular: 'vendor',
      previous: 'Previous',
      next: 'Next',
      noVendors: 'No vendors found',
      adjustFilters: 'Try adjusting your filters or search terms',
      showAll: 'Show All',
      searchKeywords: 'Search keywords...',
      gallery: 'Gallery',
      bioDetails: 'Bio & Details',
      location: 'Location',
      age: 'Age',
      category: 'Category',
      tier: 'Tier',
      chatInApp: 'Chat in app',
      whatsapp: 'WhatsApp',
    },
  },
  fr: {
    translation: {
      account: 'Compte',
      ctaCreateAccount: 'Créez un compte et commencez à vendre',
      visitProfile: 'Voir le profil',
      logOut: 'Se déconnecter',
      categories: 'Catégories',
      showing: 'Affichage',
      of: 'sur',
      vendor: 'Vendeur',
      vendorsPlural: 'vendeurs',
      vendorSingular: 'vendeur',
      previous: 'Précédent',
      next: 'Suivant',
      noVendors: 'Aucun vendeur trouvé',
      adjustFilters: 'Essayez d’ajuster vos filtres ou vos mots-clés',
      showAll: 'Voir tout',
      searchKeywords: 'Rechercher des mots-clés...',
      gallery: 'Galerie',
      bioDetails: 'Bio & Détails',
      location: 'Localisation',
      age: 'Âge',
      category: 'Catégorie',
      tier: 'Niveau',
      chatInApp: 'Discuter dans l’application',
      whatsapp: 'WhatsApp',
    },
  },
};

const savedLang = localStorage.getItem('lang');

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: savedLang || 'en',
    fallbackLng: 'en',
    interpolation: { escapeValue: false },
  });

// Persist on change
i18n.on('languageChanged', (lng) => {
  localStorage.setItem('lang', lng);
});

export default i18n;


