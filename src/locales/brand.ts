import _ from 'lodash';

/**
 * StudyMate branding for the app's text.
 *
 * The app's translation files still carry the original PocketPal wording.
 * Rather than editing 20+ language files, every language passes through
 * `applyBrand` when it loads:
 *   1. every "PocketPal AI" / "PocketPal" becomes "StudyMate", then
 *   2. the StudyMate wording below replaces text that needs more than a
 *      name swap (the welcome screens and the About page).
 *
 * The overrides are English and are applied to every language. To change
 * the welcome text, edit `STUDYMATE_OVERRIDES` here.
 */
export const BRAND_NAME = 'StudyMate';

export const STUDYMATE_OVERRIDES = {
  about: {
    description:
      'StudyMate is an offline AI tutor for Ghanaian Senior High School students. It is built on PocketPal AI, llama.cpp and llama.rn.',
    supportProjectDescription:
      'StudyMate is built on the open-source PocketPal AI. If you find it useful, please consider supporting that project by:',
    tourDescription: 'Replay the welcome screens to see what StudyMate offers.',
  },
  onboarding: {
    splash: {
      brand: 'StudyMate',
    },
    screen1: {
      eyebrow: 'Welcome to StudyMate',
      title: 'Meet your study mate.',
      titleAccent: 'study mate.',
      body: 'A friendly tutor that lives inside your phone.\nLet’s take a quick look around.',
      cta: 'Show me around',
    },
    screen2: {
      eyebrow: 'The idea',
      title: 'Anytime,\nAnywhere.',
      titleAccent: 'Anytime,',
      body: 'StudyMate lives inside your phone.\nNo internet, no signal - study at school, at home, or on the road.',
      highlight: 'No internet, no signal',
      cta: 'Next',
    },
    screen3: {
      eyebrow: 'A heads-up',
      title: 'Small,\nbut helpful.',
      titleAccent: 'Small,',
      body: 'StudyMate runs a small AI model on your phone - quick and private, but lighter than cloud AI. Always check important facts with your teacher or textbook.',
      highlight: 'quick and private',
      cta: 'Got it',
    },
    screen4: {
      eyebrow: 'Privacy promised',
      title: 'Nothing leaves your phone.',
      titleAccent: 'leaves',
      body: 'No accounts. No cloud. No tracking. Your questions stay yours.',
      highlight: 'No accounts. No cloud. No tracking.',
      cta: 'Get Started',
    },
  },
};

const rebrandString = (value: string): string =>
  value.replace(/PocketPal AI/g, BRAND_NAME).replace(/PocketPal/g, BRAND_NAME);

/**
 * Returns a rebranded copy of a translations object. The overrides are
 * merged in after the name swap so deliberate credits to PocketPal AI
 * (see `about.description`) are kept.
 */
export function applyBrand<T extends object>(translations: T): T {
  const rebranded = _.cloneDeepWith(translations, value =>
    typeof value === 'string' ? rebrandString(value) : undefined,
  );
  return _.merge(rebranded, STUDYMATE_OVERRIDES);
}
