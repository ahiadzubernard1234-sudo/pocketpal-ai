/**
 * Color tokens — light and dark bindings.
 *
 * StudyMate palette: deep forest green with gold accents, matching the
 * StudyMate website (light page #F5FAF7, dark page #06140E, gold #F2B705).
 * The token KEYS are unchanged from the original design system; only the
 * values were re-pointed, so every screen picks the new look up automatically.
 *
 * Pairing rule used throughout: every `x` / `onX` pair keeps strong contrast
 * (dark green on light surfaces, light green or white on dark surfaces).
 *
 * `withOpacity` calls are deferred to a util (not inlined as literals).
 *
 * NOTE on imports: this module imports from `../../utils/colorUtils` only,
 * which is a pure utility (no React, no Paper, no MobX). The purity
 * constraint for this module forbids React/Paper/MobX imports only.
 */
import {withOpacity, stateLayerOpacity} from '../../utils/colorUtils';

import {TokenColors} from './types';

// Light base colors — StudyMate.
const LIGHT_PRIMARY = '#0B3D2E';
const LIGHT_SECONDARY = '#0B7A55';
const LIGHT_TERTIARY = '#A67C00';
const LIGHT_ERROR = '#FF653F';
const LIGHT_BACKGROUND = '#F5FAF7';
const LIGHT_ON_BACKGROUND = '#0F2018';
const LIGHT_SURFACE = '#FFFFFF';
const LIGHT_ON_SURFACE = '#1B2A25';
const LIGHT_INVERSE_ON_SURFACE = '#F5FAF7';

export const lightColors: TokenColors = {
  // MD3 base palette (light)
  primary: LIGHT_PRIMARY,
  onPrimary: '#FFFFFF',
  primaryContainer: '#D6EBE0',
  onPrimaryContainer: '#0B3D2E',
  secondary: LIGHT_SECONDARY,
  onSecondary: '#FFFFFF',
  secondaryContainer: '#CFE5D9',
  onSecondaryContainer: '#0B3D2E',
  tertiary: LIGHT_TERTIARY,
  onTertiary: '#FFFFFF',
  tertiaryContainer: '#FFF1C2',
  onTertiaryContainer: '#4A3800',
  error: LIGHT_ERROR,
  onError: '#FFFFFF',
  errorContainer: '#E6ACA9',
  onErrorContainer: '#330B09',
  background: LIGHT_BACKGROUND,
  onBackground: LIGHT_ON_BACKGROUND,
  surface: LIGHT_SURFACE,
  onSurface: LIGHT_ON_SURFACE,
  surfaceVariant: '#E3EEE8',
  onSurfaceVariant: '#475D52',
  outline: withOpacity(LIGHT_PRIMARY, 0.05),
  outlineVariant: '#9DB3A8',
  mutedLight: '#E3EEE8',
  // Figma `Color/Secondary/Default` — the secondary surface used by
  // small DS buttons (back chevron, audio glyph) over the muted canvas.
  secondaryDefault: '#EEF5F1',
  // MD3 extras
  surfaceDisabled: withOpacity('#fcfcfc', 0.12),
  onSurfaceDisabled: withOpacity('#333333', 0.38),
  inverseSurface: '#3A4B44',
  inverseOnSurface: LIGHT_INVERSE_ON_SURFACE,
  inversePrimary: '#BFE6D4',
  inverseSecondary: '#7FD8B4',
  shadow: '#000000',
  scrim: 'rgba(0, 0, 0, 0.25)',
  backdrop: 'rgba(11, 61, 46, 0.6)',

  // Semantic surface variants (light derives via primary-tint math)
  surfaceContainerHighest: withOpacity(LIGHT_PRIMARY, 0.05),
  surfaceContainerHigh: withOpacity(LIGHT_PRIMARY, 0.03),
  surfaceContainer: withOpacity(LIGHT_PRIMARY, 0.02),
  surfaceContainerLow: withOpacity(LIGHT_PRIMARY, 0.01),
  surfaceContainerLowest: LIGHT_SURFACE,
  surfaceDim: withOpacity(LIGHT_PRIMARY, 0.06),
  surfaceBright: LIGHT_SURFACE,

  // Text
  text: LIGHT_ON_BACKGROUND,
  textSecondary: withOpacity(LIGHT_ON_SURFACE, 0.5),
  inverseText: LIGHT_INVERSE_ON_SURFACE,
  inverseTextSecondary: withOpacity(LIGHT_INVERSE_ON_SURFACE, 0.5),

  // Border / placeholder
  border: withOpacity(LIGHT_ON_SURFACE, 0.05),
  placeholder: withOpacity(LIGHT_ON_SURFACE, 0.3),

  // Interactive state opacities
  stateLayerOpacity: 0.12,
  hoverStateOpacity: stateLayerOpacity.hover,
  pressedStateOpacity: stateLayerOpacity.pressed,
  draggedStateOpacity: stateLayerOpacity.dragged,
  focusStateOpacity: stateLayerOpacity.focus,

  // Menu
  menuBackground: LIGHT_SURFACE,
  menuBackgroundDimmed: withOpacity(LIGHT_SURFACE, 0.9),
  menuBackgroundActive: withOpacity(LIGHT_PRIMARY, 0.08),
  menuSeparator: withOpacity(LIGHT_PRIMARY, 0.5),
  menuGroupSeparator: withOpacity('#000000', 0.08),
  menuText: LIGHT_ON_SURFACE,
  menuDangerText: LIGHT_ERROR,

  // Messages — the student's own bubble is a soft gold, like the website demo.
  authorBubbleBackground: '#FCEFC0',
  receivedMessageDocumentIcon: LIGHT_PRIMARY,
  sentMessageDocumentIcon: LIGHT_ON_SURFACE,
  userAvatarImageBackground: 'transparent',
  userAvatarNameColors: [
    LIGHT_PRIMARY,
    LIGHT_SECONDARY,
    LIGHT_TERTIARY,
    LIGHT_ERROR,
  ],
  searchBarBackground: 'rgba(118, 118, 128, 0.12)',

  // Thinking bubble (green)
  thinkingBubbleBackground: '#EEF7F2',
  thinkingBubbleText: '#0B5A41',
  thinkingBubbleBorder: 'rgba(11, 122, 85, 0.4)',
  thinkingBubbleShadow: '#0B7A55',
  thinkingBubbleChevronBackground: 'rgba(11, 122, 85, 0.1)',
  thinkingBubbleChevronBorder: 'rgba(11, 122, 85, 0.2)',

  // Status bar
  bgStatusActive: '#22c55e',
  bgStatusIdle: '#d1d5db',
  statusLoaded: '#1e9e4f',

  // Buttons
  btnPrimaryBg: '#E8F4EE',
  btnPrimaryBorder: '#BFE0CF',
  btnPrimaryText: '#0B5A41',
  btnReadyBg: '#ecfdf5',
  btnReadyBorder: '#bbf7d0',
  btnReadyText: '#047857',
  btnDownloadBg: '#ecfdf5',
  btnDownloadBorder: '#bbf7d0',
  btnDownloadText: '#047857',

  // Icons
  iconModelTypeText: '#3b82f6',
  iconModelTypeVision: '#9810fa',
  iconModelTypeAudio: '#f97316',

  // Accent — gold pill background.
  accent: {
    peach: '#FDEFC2',
    // Progress-bar fill (canonical Figma `Color/Green/Strong`).
    greenStrong: '#7c8e8a',
  },
};

// Dark base values — StudyMate (website dark mode: #06140E page, #34C993 green).
const DARK_PRIMARY = '#34C993';
const DARK_SECONDARY = '#6FE0B4';
const DARK_TERTIARY = '#F2B705';
const DARK_ERROR = '#FF653F';
const DARK_BACKGROUND = '#06140E';
const DARK_ON_BACKGROUND = '#E9F3ED';
const DARK_SURFACE = '#0A1D15';
const DARK_ON_SURFACE = '#E9F3ED';
const DARK_INVERSE_ON_SURFACE = '#0F2018';

export const darkColors: TokenColors = {
  // MD3 base palette (dark)
  primary: DARK_PRIMARY,
  onPrimary: '#052016',
  primaryContainer: '#14382C',
  onPrimaryContainer: '#BFE6D4',
  secondary: DARK_SECONDARY,
  onSecondary: '#06281D',
  secondaryContainer: '#1B4637',
  onSecondaryContainer: '#CFE5D9',
  tertiary: DARK_TERTIARY,
  onTertiary: '#2A2000',
  tertiaryContainer: '#5E4A06',
  onTertiaryContainer: '#FFE7A0',
  error: DARK_ERROR,
  onError: '#4C100D',
  errorContainer: '#661511',
  onErrorContainer: '#E6ACA9',
  background: DARK_BACKGROUND,
  onBackground: DARK_ON_BACKGROUND,
  surface: DARK_SURFACE,
  onSurface: DARK_ON_SURFACE,
  surfaceVariant: '#1F3A2F',
  onSurfaceVariant: '#C5D9CE',
  outline: '#2E4A3E',
  outlineVariant: '#7E968A',
  mutedLight: '#18332A',
  // Figma `Color/Secondary/Default` — dark binding.
  secondaryDefault: '#12281F',
  // MD3 extras
  surfaceDisabled: withOpacity('#333333', 0.12),
  onSurfaceDisabled: withOpacity('#e5e5e6', 0.38),
  inverseSurface: '#E9F3ED',
  inverseOnSurface: DARK_INVERSE_ON_SURFACE,
  inversePrimary: '#0B7A55',
  inverseSecondary: LIGHT_SECONDARY,
  shadow: '#ffffff',
  scrim: 'rgba(0, 0, 0, 0.25)',
  backdrop: 'rgba(6, 20, 14, 0.8)',

  // Semantic surface variants (dark derives via surface-tint math)
  // Explicit binding pending in a later design-system phase.
  surfaceContainerHighest: withOpacity(DARK_SURFACE, 0.22),
  surfaceContainerHigh: withOpacity(DARK_SURFACE, 0.16),
  surfaceContainer: withOpacity(DARK_SURFACE, 0.12),
  surfaceContainerLow: withOpacity(DARK_SURFACE, 0.08),
  surfaceContainerLowest: withOpacity(DARK_SURFACE, 0.04),
  surfaceDim: withOpacity(DARK_SURFACE, 0.06),
  surfaceBright: withOpacity(DARK_SURFACE, 0.24),

  // Text
  text: DARK_ON_BACKGROUND,
  textSecondary: withOpacity(DARK_ON_SURFACE, 0.5),
  inverseText: DARK_INVERSE_ON_SURFACE,
  inverseTextSecondary: withOpacity(DARK_INVERSE_ON_SURFACE, 0.5),

  // Border / placeholder
  border: withOpacity(DARK_ON_SURFACE, 0.05),
  placeholder: withOpacity(DARK_ON_SURFACE, 0.3),

  // Interactive state opacities
  stateLayerOpacity: 0.12,
  hoverStateOpacity: stateLayerOpacity.hover,
  pressedStateOpacity: stateLayerOpacity.pressed,
  draggedStateOpacity: stateLayerOpacity.dragged,
  focusStateOpacity: stateLayerOpacity.focus,

  // Menu
  menuBackground: '#0F2A20',
  menuBackgroundDimmed: withOpacity(DARK_SURFACE, 0.9),
  menuBackgroundActive: withOpacity(DARK_PRIMARY, 0.08),
  menuSeparator: withOpacity(DARK_PRIMARY, 0.5),
  menuGroupSeparator: withOpacity('#FFFFFF', 0.08),
  menuText: DARK_ON_SURFACE,
  menuDangerText: DARK_ERROR,

  // Messages — the student's own bubble is deep green, like the website demo.
  authorBubbleBackground: '#1D3B30',
  receivedMessageDocumentIcon: DARK_PRIMARY,
  sentMessageDocumentIcon: DARK_ON_SURFACE,
  userAvatarImageBackground: 'transparent',
  userAvatarNameColors: [
    DARK_PRIMARY,
    DARK_SECONDARY,
    DARK_TERTIARY,
    DARK_ERROR,
  ],
  searchBarBackground: 'rgba(15, 42, 32, 0.92)',

  // Thinking bubble (green)
  thinkingBubbleBackground: '#0F2A20',
  thinkingBubbleText: '#6FE0B4',
  thinkingBubbleBorder: 'rgba(52, 201, 147, 0.5)',
  thinkingBubbleShadow: '#34C993',
  thinkingBubbleChevronBackground: 'rgba(52, 201, 147, 0.15)',
  thinkingBubbleChevronBorder: 'rgba(52, 201, 147, 0.3)',

  // Status bar
  bgStatusActive: '#22c55e',
  bgStatusIdle: '#4b5563',
  statusLoaded: '#34c768',

  // Buttons
  btnPrimaryBg: '#0B2218',
  btnPrimaryBorder: '#164A36',
  btnPrimaryText: '#6FE0B4',
  btnReadyBg: '#052e16',
  btnReadyBorder: '#166534',
  btnReadyText: '#6ee7b7',
  btnDownloadBg: '#0a1f17',
  btnDownloadBorder: '#143d2d',
  btnDownloadText: '#34d399',

  // Icons
  iconModelTypeText: '#93c5fd',
  iconModelTypeVision: '#c4b5fd',
  iconModelTypeAudio: '#fdba74',

  // Accent — gold pill background (dark).
  accent: {
    peach: '#5E4A06',
    // Progress-bar fill — dark binding mirrors the light token (same hue).
    greenStrong: '#7c8e8a',
  },
};
