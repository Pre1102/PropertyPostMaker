import type { ColorTheme, PosterStyleOption, PosterSizeOption } from '../types';

export const COLOR_THEMES: ColorTheme[] = [
  {
    id: 'terracotta-cream',
    name: 'Terracotta & Cream',
    bg: '#FAF6EF', // Warm Cream
    text: '#1C2E24', // Deep Forest Charcoal
    primary: '#C05C46', // Terracotta
    accent: '#D4A373', // Mustard sand
    previewBg: 'bg-[#FAF6EF]',
    previewPrimary: 'bg-[#C05C46]',
    previewText: 'bg-[#1C2E24]'
  },
  {
    id: 'mustard-charcoal',
    name: 'Mustard & Charcoal',
    bg: '#1A1A1A', // Charcoal Black
    text: '#FAF8F5', // Creamy White
    primary: '#E9C46A', // Warm Mustard Gold
    accent: '#E76F51', // Soft Coral Terracotta
    previewBg: 'bg-[#1A1A1A]',
    previewPrimary: 'bg-[#E9C46A]',
    previewText: 'bg-[#FAF8F5]'
  },
  {
    id: 'forest-cream',
    name: 'Forest Green & Cream',
    bg: '#FAF9F6', // Off-White
    text: '#1A352B', // Forest green text
    primary: '#1A352B', // Forest green primary
    accent: '#D4AF37', // Pure Gold accent
    previewBg: 'bg-[#FAF9F6]',
    previewPrimary: 'bg-[#1A352B]',
    previewText: 'bg-[#1D352E]'
  },
  {
    id: 'plum-sand',
    name: 'Plum & Sand',
    bg: '#EAE3D2', // Soft Sand
    text: '#222222', // Charcoal
    primary: '#4A2E35', // Rich Plum
    accent: '#8E3F2E', // Terracotta rust
    previewBg: 'bg-[#EAE3D2]',
    previewPrimary: 'bg-[#4A2E35]',
    previewText: 'bg-[#222222]'
  },
  {
    id: 'black-gold',
    name: 'Black & Gold',
    bg: '#0F0F0F', // Rich Obsidian
    text: '#FFFFFF', // High White
    primary: '#D4AF37', // Gold Leaf
    accent: '#8C7853', // Dark gold
    previewBg: 'bg-[#0F0F0F]',
    previewPrimary: 'bg-[#D4AF37]',
    previewText: 'bg-[#FFFFFF]'
  },
  {
    id: 'pink-blush',
    name: 'Pink & Charcoal',
    bg: '#FFF0F5', // Lavender Blush Pink
    text: '#2B2B2B', // Deep Charcoal
    primary: '#DB7093', // Pale Violet Red
    accent: '#E6C280', // Champagne Gold
    previewBg: 'bg-[#FFF0F5]',
    previewPrimary: 'bg-[#DB7093]',
    previewText: 'bg-[#2B2B2B]'
  },
  {
    id: 'custom',
    name: 'Custom Theme',
    bg: '#FFFFFF',
    text: '#000000',
    primary: '#C05C46',
    accent: '#D4A373',
    previewBg: 'bg-gradient-to-tr from-rose-100 to-amber-200',
    previewPrimary: 'bg-emerald-600',
    previewText: 'bg-slate-900'
  }
];

export const POSTER_STYLES: PosterStyleOption[] = [
  {
    id: 'editorial',
    name: 'Editorial',
    description: 'Magazine-inspired typography and asymmetric elegant layout.'
  },
  {
    id: 'luxury',
    name: 'Luxury',
    description: 'Gold-accented detailing, premium dark overlay features.'
  },
  {
    id: 'modern',
    name: 'Modern',
    description: 'Bohemian clean grid lines and bold minimalist geometric layout.'
  },
  {
    id: 'minimal',
    name: 'Minimal',
    description: 'Restrained typography weight with max whitespace and elegant lines.'
  },
  {
    id: 'elegant',
    name: 'Elegant',
    description: 'High-contrast editorial serif headers, signature brand accent lines.'
  },
  {
    id: 'bold',
    name: 'Bold',
    description: 'Prominent price banners, heavy headings, and striking contrast panels.'
  },
  {
    id: 'premium',
    name: 'Premium',
    description: 'Prestige layout split, refined metadata frames for elite properties.'
  }
];

export const POSTER_SIZES: PosterSizeOption[] = [
  {
    id: 'insta-portrait',
    name: 'Instagram Portrait',
    ratio: '4:5',
    label: '1080 × 1350 px',
    aspectClass: 'aspect-insta-portrait'
  },
  {
    id: 'insta-square',
    name: 'Instagram Square',
    ratio: '1:1',
    label: '1080 × 1080 px',
    aspectClass: 'aspect-insta-square'
  },
  {
    id: 'insta-story',
    name: 'Instagram Story',
    ratio: '9:16',
    label: '1080 × 1920 px',
    aspectClass: 'aspect-insta-story'
  },
  {
    id: 'a4',
    name: 'A4 Document',
    ratio: '210:297',
    label: '210 × 297 mm (Print)',
    aspectClass: 'aspect-a4'
  },
  {
    id: 'a3',
    name: 'A3 Poster',
    ratio: '297:420',
    label: '297 × 420 mm (Print)',
    aspectClass: 'aspect-a3'
  },
  {
    id: 'landscape',
    name: 'Landscape Broadcast',
    ratio: '16:9',
    label: '1920 × 1080 px',
    aspectClass: 'aspect-landscape'
  },
  {
    id: 'custom',
    name: 'Custom dimensions',
    ratio: 'Custom',
    label: 'Define width & height',
    aspectClass: ''
  }
];
