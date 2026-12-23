import raw from './data/flashcards.json';

/** One flashcard as stored in the bundled notes file. */
export interface RawFlashcard {
  id: string;
  /** Subject and year, for example "Biology Year 2". */
  subject: string;
  term: string;
  definition: string;
  page?: number | null;
}

/** One flashcard ready to show in the app. */
export interface Flashcard {
  id: string;
  /** Subject only, for example "Biology". */
  subject: string;
  term: string;
  definition: string;
  page?: number | null;
}

/** A deck of cards for one subject. */
export interface FlashcardDeck {
  id: string;
  subject: string;
  cards: Flashcard[];
}

interface FlashcardsFile {
  version: number;
  cards: RawFlashcard[];
}

const file = raw as unknown as FlashcardsFile;

/** Drops the year from "Biology Year 2", giving "Biology". */
export function baseSubject(subject: string): string {
  return subject.replace(/\s+Year\s+\d+$/i, '').trim();
}

/** A stable, readable id for a subject deck. */
export function deckIdFor(subject: string): string {
  return baseSubject(subject)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

/**
 * Groups cards into one deck per subject. Years 1, 2 and 3 of a subject share
 * a deck. A term that appears in more than one year is kept once.
 */
export function buildDecks(cards: readonly Flashcard[]): FlashcardDeck[] {
  const bySubject = new Map<string, Flashcard[]>();
  const seenTerms = new Map<string, Set<string>>();

  for (const card of cards) {
    const subject = baseSubject(card.subject);
    const terms = seenTerms.get(subject) ?? new Set<string>();
    const key = card.term.toLowerCase();
    if (terms.has(key)) {
      continue;
    }
    terms.add(key);
    seenTerms.set(subject, terms);

    const list = bySubject.get(subject) ?? [];
    list.push({...card, subject});
    bySubject.set(subject, list);
  }

  return [...bySubject.entries()]
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([subject, list]) => ({
      id: deckIdFor(subject),
      subject,
      cards: list,
    }));
}

/** Every bundled card, with the year removed from the subject label. */
export const allCards: Flashcard[] = (file.cards ?? []).map(card => ({
  ...card,
  subject: baseSubject(card.subject),
}));

/** The bundled decks, one per subject. */
export const decks: FlashcardDeck[] = buildDecks(allCards);

/** Finds a deck by its id. */
export function findDeck(id: string | undefined): FlashcardDeck | undefined {
  return decks.find(deck => deck.id === id);
}

/** Returns a new shuffled copy of the list. */
export function shuffle<T>(
  items: readonly T[],
  random: () => number = Math.random,
): T[] {
  const out = items.slice();
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

/** Counts how many cards are marked as known. */
export function countKnown(
  cards: readonly Flashcard[],
  known: Record<string, boolean | undefined>,
): number {
  return cards.reduce((total, card) => total + (known[card.id] ? 1 : 0), 0);
}

/**
 * Puts the cards the student has not marked as known first, so a new round
 * starts with what still needs practice. Each group is shuffled.
 */
export function orderForStudy(
  cards: readonly Flashcard[],
  known: Record<string, boolean | undefined>,
  random: () => number = Math.random,
): Flashcard[] {
  const stillLearning = cards.filter(card => !known[card.id]);
  const knownCards = cards.filter(card => known[card.id]);
  return [...shuffle(stillLearning, random), ...shuffle(knownCards, random)];
}
