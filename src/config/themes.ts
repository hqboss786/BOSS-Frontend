import { Theme } from '../contexts/ThemeContext';

/**
 * Theme Configuration
 *
 * Professional business themes designed for client brand colors.
 * Each theme uses subtle variations that feel natural and professional.
 *
 * RECOMMENDATION FOR CLIENTS:
 * - Offer 3-5 themes initially (Corporate Blue, Professional Gray, Success Green, + 1-2 others)
 * - Too many choices can overwhelm users
 * - Allow custom themes for enterprise clients
 * - Most businesses prefer: Blue, Gray, Green, or subtle Purple
 */

export const themes: Theme[] = [
  // Professional Blues (Most Popular for Business)
  {
    id: 'corporate-blue',
    name: 'Corporate Blue',
    cssFile: 'corporate-blue.css',
    description: 'Professional blue - trusted and reliable'
  },
  {
    id: 'sky-blue',
    name: 'Sky Blue',
    cssFile: 'sky-blue.css',
    description: 'Light blue - clean and modern'
  },

  // Professional Grays (Second Most Popular)
  {
    id: 'professional-gray',
    name: 'Professional Gray',
    cssFile: 'professional-gray.css',
    description: 'Neutral gray - elegant and timeless'
  },
  {
    id: 'slate',
    name: 'Slate',
    cssFile: 'slate.css',
    description: 'Dark slate - sophisticated and modern'
  },

  // Business Greens (Growth & Success)
  {
    id: 'success-green',
    name: 'Success Green',
    cssFile: 'success-green.css',
    description: 'Fresh green - growth and vitality'
  },
  {
    id: 'teal',
    name: 'Teal',
    cssFile: 'teal.css',
    description: 'Teal - balanced and professional'
  },

  // Modern Purples (Innovation & Creativity)
  {
    id: 'royal-purple',
    name: 'Royal Purple',
    cssFile: 'royal-purple.css',
    description: 'Purple - creative and premium'
  },

  // Warm Tones (Energy & Trust)
  {
    id: 'amber',
    name: 'Amber',
    cssFile: 'amber.css',
    description: 'Warm amber - friendly and approachable'
  },

  // Premium Options
  {
    id: 'navy',
    name: 'Navy',
    cssFile: 'navy.css',
    description: 'Deep navy - corporate and strong'
  },
  {
    id: 'charcoal',
    name: 'Charcoal',
    cssFile: 'charcoal.css',
    description: 'Charcoal - bold and confident'
  }
];

export const defaultThemeId = 'corporate-blue';

/**
 * Recommended Theme Sets for Different Client Types:
 *
 * CONSERVATIVE CLIENTS (Finance, Legal, Corporate):
 * - Corporate Blue, Navy, Professional Gray, Slate
 *
 * MODERN STARTUPS (Tech, Creative):
 * - Sky Blue, Teal, Royal Purple, Amber
 *
 * HEALTH/WELLNESS (Medical, Fitness):
 * - Success Green, Teal, Sky Blue, Professional Gray
 *
 * GENERAL BUSINESS (Default offering):
 * - Corporate Blue, Professional Gray, Success Green, Royal Purple, Slate
 */
