import {makeAutoObservable, runInAction} from 'mobx';
import {makePersistable} from 'mobx-persist-store';
import AsyncStorage from '@react-native-async-storage/async-storage';

import {countKnown, type Flashcard} from './cards';

/**
 * Which flashcards the student can already explain.
 *
 * Kept on the device between launches, so progress is not lost when the app
 * closes. Keyed by card id: the same id also appears in the bundled notes
 * file, so progress stays valid when the notes are rebuilt.
 */
export class FlashcardsProgress {
  known: Record<string, boolean> = {};

  constructor() {
    makeAutoObservable(this);
    makePersistable(this, {
      name: 'FlashcardsProgress',
      properties: ['known'],
      storage: AsyncStorage,
    });
  }

  isKnown(cardId: string): boolean {
    return this.known[cardId] === true;
  }

  markKnown(cardId: string) {
    runInAction(() => {
      this.known[cardId] = true;
    });
  }

  markLearning(cardId: string) {
    runInAction(() => {
      delete this.known[cardId];
    });
  }

  knownCount(cards: readonly Flashcard[]): number {
    return countKnown(cards, this.known);
  }

  resetCards(cards: readonly Flashcard[]) {
    runInAction(() => {
      cards.forEach(card => {
        delete this.known[card.id];
      });
    });
  }
}

export const flashcardsProgress = new FlashcardsProgress();
