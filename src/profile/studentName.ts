/**
 * Pure helpers for learning a student's name from what they type.
 * No imports on purpose, so this file is easy to test.
 */

const NAME_WORD = "[A-Za-z][A-Za-z'’\\-]{1,24}";

// Words that can follow "call me" or "my name is" but are not names.
const NOT_NAMES = new Set([
  'not',
  'a',
  'an',
  'the',
  'is',
  'and',
  'but',
  'so',
  'just',
  'sorry',
  'confused',
  'lost',
  'stuck',
  'here',
  'ready',
  'please',
  'student',
  'sir',
  'madam',
  'later',
  'back',
  'now',
  'tomorrow',
  'maybe',
  'when',
  'if',
]);

const SET_PATTERNS: Array<{re: RegExp; requireCapital: boolean}> = [
  {
    re: new RegExp(`\\bmy\\s+name\\s*(?:is|'s|’s)\\s+(${NAME_WORD})`, 'i'),
    requireCapital: false,
  },
  // "call me later" is not a name, so this form needs a capital letter.
  {
    re: new RegExp(`\\bcall\\s+me\\s+(${NAME_WORD})`, 'i'),
    requireCapital: true,
  },
];

const CLEAR_PATTERN = /\b(?:forget|clear|delete|remove)\s+my\s+name\b/i;

export type NameAction =
  | {action: 'set'; name: string}
  | {action: 'clear'}
  | null;

/** Tidies a typed name: letters only, first letter capital, short. */
export function cleanStudentName(raw: string): string {
  const word = raw.replace(/[^A-Za-z'’\-]/g, '').slice(0, 25);
  if (!word) {
    return '';
  }
  const sameCase = word === word.toLowerCase() || word === word.toUpperCase();
  return sameCase
    ? word[0].toUpperCase() + word.slice(1).toLowerCase()
    : word[0].toUpperCase() + word.slice(1);
}

/**
 * Looks for "my name is Kofi", "call me Kofi" or "forget my name" in what the
 * student typed. Returns null when there is nothing to learn or forget.
 */
export function extractStudentName(text: string): NameAction {
  if (!text) {
    return null;
  }
  if (CLEAR_PATTERN.test(text)) {
    return {action: 'clear'};
  }
  for (const {re, requireCapital} of SET_PATTERNS) {
    const match = re.exec(text);
    if (!match) {
      continue;
    }
    const raw = match[1];
    if (requireCapital && raw[0] !== raw[0].toUpperCase()) {
      continue;
    }
    if (NOT_NAMES.has(raw.toLowerCase())) {
      continue;
    }
    const name = cleanStudentName(raw);
    if (name.length >= 2) {
      return {action: 'set', name};
    }
  }
  return null;
}

/** The line added to the model's instructions when the student's name is known. */
export function studentNameInstruction(name: string): string {
  return `The student's name is ${name}. Address them by name now and then, kindly and naturally, but not in every sentence.`;
}
