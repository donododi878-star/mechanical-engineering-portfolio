export type Language = 'id' | 'en';

export interface LocalizedText {
  id: string;
  en: string;
}

export interface NavItem {
  id: string;
  label: LocalizedText;
}

export interface HeroHighlight {
  value: LocalizedText;
  label: LocalizedText;
}

export interface PersonalFact {
  label: LocalizedText;
  value: LocalizedText;
}

export interface EducationEntry {
  id: string;
  yearBadge: LocalizedText;
  degree: LocalizedText;
  major: LocalizedText;
  institution: string;
  location: LocalizedText;
  summary: LocalizedText;
  focusAreas: LocalizedText[];
  editableNote?: LocalizedText;
}

export interface InterestCard {
  id: string;
  icon: 'flame' | 'cpu' | 'layers' | 'sparkles';
  title: LocalizedText;
  description: LocalizedText;
  tags: {
    label: LocalizedText;
    isPlaceholder?: boolean;
  }[];
  isPlaceholder?: boolean;
}

export interface JourneyMilestone {
  id: string;
  year: LocalizedText;
  category: LocalizedText;
  title: LocalizedText;
  organization: LocalizedText;
  location?: LocalizedText;
  summary: LocalizedText;
  details: {
    text: LocalizedText;
    isPlaceholder?: boolean;
  }[];
  isPlaceholder?: boolean;
}

export type GalleryCategory = 'all' | 'personal' | 'campus' | 'workshop';

export interface GalleryItem {
  id: string;
  category: Exclude<GalleryCategory, 'all'>;
  year: string;
  title: LocalizedText;
  caption: LocalizedText;
  location?: LocalizedText;
  image?: string;
  visualVariant?: 'campus' | 'workshop' | 'spark';
  isPlaceholder?: boolean;
}

export interface ContactInfo {
  email: string;
  whatsappDisplay: string;
  whatsappNumber: string;
  linkedinUrl: string;
  linkedinDisplay: string;
  location: LocalizedText;
  formEndpoint: string;
}

export interface PortfolioData {
  profile: {
    fullName: string;
    monogram: string;
    brandTagline: LocalizedText;
    heroBadge: LocalizedText;
    heroGreeting: LocalizedText;
    heroRole: LocalizedText;
    heroSummary: LocalizedText;
    profileImage: string;
    heroHighlights: HeroHighlight[];
  };
  navigation: NavItem[];
  about: {
    sectionNumber: string;
    sectionLabel: LocalizedText;
    title: LocalizedText;
    paragraphs: LocalizedText[];
    facts: PersonalFact[];
  };
  education: {
    sectionNumber: string;
    sectionLabel: LocalizedText;
    title: LocalizedText;
    subtitle: LocalizedText;
    items: EducationEntry[];
  };
  interests: {
    sectionNumber: string;
    sectionLabel: LocalizedText;
    title: LocalizedText;
    subtitle: LocalizedText;
    items: InterestCard[];
  };
  journey: {
    sectionNumber: string;
    sectionLabel: LocalizedText;
    title: LocalizedText;
    subtitle: LocalizedText;
    items: JourneyMilestone[];
  };
  gallery: {
    sectionNumber: string;
    sectionLabel: LocalizedText;
    title: LocalizedText;
    subtitle: LocalizedText;
    categories: {
      key: GalleryCategory;
      label: LocalizedText;
    }[];
    items: GalleryItem[];
  };
  contact: {
    sectionNumber: string;
    sectionLabel: LocalizedText;
    title: LocalizedText;
    subtitle: LocalizedText;
    info: ContactInfo;
  };
  ui: {
    navCta: LocalizedText;
    heroPrimaryCta: LocalizedText;
    heroSecondaryCta: LocalizedText;
    editableBadge: LocalizedText;
    expandDetails: LocalizedText;
    collapseDetails: LocalizedText;
    openLightbox: LocalizedText;
    close: LocalizedText;
    copyEmail: LocalizedText;
    emailCopied: LocalizedText;
    backToTop: LocalizedText;
    footerNote: LocalizedText;
    form: {
      nameLabel: LocalizedText;
      namePlaceholder: LocalizedText;
      emailLabel: LocalizedText;
      emailPlaceholder: LocalizedText;
      topicLabel: LocalizedText;
      topicOptions: {
        value: string;
        label: LocalizedText;
      }[];
      messageLabel: LocalizedText;
      messagePlaceholder: LocalizedText;
      submitButton: LocalizedText;
      submittingButton: LocalizedText;
      successTitle: LocalizedText;
      successDescription: LocalizedText;
      directDeliveryNote: LocalizedText;
      errorRequired: LocalizedText;
      errorInvalidEmail: LocalizedText;
    };
  };
}
