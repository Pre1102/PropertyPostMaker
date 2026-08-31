export interface PropertyDetails {
  title: string;
  location: string;
  price: string;
  highlights: string;
  imageFile?: string; // base64 local upload path
  imageUrl?: string;  // web address string
  agentName?: string;
  agentPhone?: string;
}

export type ColorThemeId = 
  | 'terracotta-cream'
  | 'mustard-charcoal'
  | 'forest-cream'
  | 'plum-sand'
  | 'black-gold'
  | 'pink-blush'
  | 'custom';

export interface ColorTheme {
  id: ColorThemeId;
  name: string;
  bg: string;          // Hex or tailwind class
  text: string;        // Hex or tailwind class
  primary: string;     // Hex or tailwind class
  accent: string;      // Hex or tailwind class
  previewBg: string;   // Styles for theme swatch picker
  previewPrimary: string;
  previewText: string;
  customBg?: string;   // User input for custom theme
  customText?: string;
  customPrimary?: string;
}

export type PosterStyle =
  | 'editorial'
  | 'luxury'
  | 'modern'
  | 'minimal'
  | 'elegant'
  | 'bold'
  | 'premium';

export interface PosterStyleOption {
  id: PosterStyle;
  name: string;
  description: string;
}

export type PosterSizeId =
  | 'insta-portrait'
  | 'insta-square'
  | 'insta-story'
  | 'a4'
  | 'a3'
  | 'landscape'
  | 'custom';

export interface PosterSizeOption {
  id: PosterSizeId;
  name: string;
  ratio: string;
  label: string;
  aspectClass: string;
  width?: number; // for custom dimensions
  height?: number;
}

export type TargetAudienceId =
  | 'families'
  | 'luxury'
  | 'investors'
  | 'first-time'
  | 'nris';

export interface TargetAudienceOption {
  id: TargetAudienceId;
  name: string;
  description: string;
}

export interface MarketingPackage {
  caption: string;
  whatsapp: string;
  shortDesc: string;
  listingDesc: string;
  hashtags: string[];
}

export interface ParsedInstructions {
  themeId?: ColorThemeId;
  styleId?: PosterStyle;
  titleScale?: 'medium' | 'large' | 'xlarge';
  titleAlignment?: 'left' | 'center' | 'right';
  titlePosition?: 'top' | 'middle' | 'bottom';
  priceScale?: 'subtle' | 'medium' | 'large' | 'xlarge' | 'huge';
  priceAlignment?: 'left' | 'center' | 'right';
  pricePosition?: 'top' | 'middle' | 'bottom';
  contentAlignment?: 'left' | 'center' | 'right';
  detailsAlignment?: 'left' | 'center' | 'right';
  showContact?: boolean;
  contactScale?: 'small' | 'medium' | 'large';
  contactPosition?: 'top' | 'bottom';
  imageFilter?: 'normal' | 'grayscale' | 'contrast';
  imageOverlay?: 'none' | 'dark' | 'gradient' | 'light';
  imageSize?: 'normal' | 'large' | 'small';
  imagePosition?: 'left' | 'right' | 'top' | 'bottom';
  detailsDensity?: 'minimal' | 'normal' | 'detailed';
  spacing?: 'normal' | 'spacious' | 'compact';
  borderStyle?: 'none' | 'thin' | 'double' | 'bold';
  decorativeIntensity?: 'none' | 'low' | 'medium' | 'high';
}

