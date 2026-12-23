import {
  allCards,
  baseSubject,
  buildDecks,
  countKnown,
  deckIdFor,
  decks,
  findDeck,
  orderForStudy,
  shuffle,
  type Flashcard,
} from '../cards';

const card = (id: string, subject: string, term: string): Flashcard => ({
  id,
  subject,
  term,
  definition: `Definition of ${term}.`,
});

describe('bundled flashcards', () => {
  it('has cards for every main SHS subject', () => {
    expect(decks.length).toBe(14);
    expect(decks.map(deck => deck.subject)).toEqual(
      expect.arrayContaining([
        'Biology',
        'Chemistry',
        'Economics',
        'English Language',
        'General Science',
        'Geography',
        'Government',
        'History',
        'Mathematics',
        'Physics',
      ]),
    );
  });

  it('has a non-empty term and definition on every card', () => {
    expect(allCards.length).toBeGreaterThan(1000);
    for (const item of allCards) {
      expect(item.term.trim().length).toBeGreaterThan(0);
      expect(item.definition.trim().length).toBeGreaterThan(20);
      expect(item.subject).not.toMatch(/Year \d/);
    }
  });

  it('includes well-known SHS definitions', () => {
    const biology = findDeck('biology');
    expect(biology).toBeDefined();
    const photosynthesis = biology!.cards.find(
      item => item.term.toLowerCase() === 'photosynthesis',
    );
    expect(photosynthesis?.definition.toLowerCase()).toContain('green plants');

    const economics = findDeck('economics');
    expect(economics!.cards.some(item => item.term === 'Demand')).toBe(true);

    const accounting = findDeck('accounting');
    expect(
      accounting!.cards.some(item => item.term === 'Opportunity Cost'),
    ).toBe(true);
  });

  it('gives each deck a unique id', () => {
    const ids = decks.map(deck => deck.id);
    expect(new Set(ids).size).toBe(ids.length);
  });
});

describe('baseSubject and deckIdFor', () => {
  it('drops the year from a subject-year label', () => {
    expect(baseSubject('Biology Year 2')).toBe('Biology');
    expect(baseSubject('Economics Year 3')).toBe('Economics');
    expect(baseSubject('History')).toBe('History');
  });

  it('builds a readable deck id', () => {
    expect(deckIdFor('Biology Year 1')).toBe('biology');
    expect(deckIdFor('English Language Year 1')).toBe('english-language');
    expect(deckIdFor('Information Communication Technology (ICT) Year 2')).toBe(
      'information-communication-technology-ict',
    );
  });
});

describe('buildDecks', () => {
  it('merges years into one subject deck and keeps a repeated term once', () => {
    const built = buildDecks([
      card('a', 'Biology Year 1', 'Cell'),
      card('b', 'Biology Year 2', 'cell'),
      card('c', 'Biology Year 2', 'Mitosis'),
      card('d', 'Economics Year 1', 'Demand'),
    ]);
    expect(built.map(deck => deck.subject)).toEqual(['Biology', 'Economics']);
    expect(built[0].cards.map(item => item.id)).toEqual(['a', 'c']);
    expect(built[0].id).toBe('biology');
  });

  it('returns nothing for an empty list', () => {
    expect(buildDecks([])).toEqual([]);
  });
});

describe('study helpers', () => {
  const cards = [
    card('1', 'Biology', 'Cell'),
    card('2', 'Biology', 'Mitosis'),
    card('3', 'Biology', 'Osmosis'),
  ];

  it('shuffles without losing or copying items', () => {
    const source = [1, 2, 3, 4, 5];
    const out = shuffle(source, () => 0);
    expect(out).toHaveLength(source.length);
    expect(out.slice().sort()).toEqual(source.slice().sort());
    expect(source).toEqual([1, 2, 3, 4, 5]);
  });

  it('counts known cards only', () => {
    expect(countKnown(cards, {})).toBe(0);
    expect(countKnown(cards, {1: true, '3': true, '2': false})).toBe(2);
  });

  it('puts cards still to learn before known cards', () => {
    const ordered = orderForStudy(cards, {'2': true}, () => 0);
    expect(ordered).toHaveLength(3);
    expect(ordered[2].id).toBe('2');
    expect(
      ordered
        .slice(0, 2)
        .map(item => item.id)
        .sort(),
    ).toEqual(['1', '3']);
  });
});
