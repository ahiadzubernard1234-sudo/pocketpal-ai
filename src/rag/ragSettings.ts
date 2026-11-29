import {makeAutoObservable, runInAction} from 'mobx';
import {makePersistable} from 'mobx-persist-store';
import AsyncStorage from '@react-native-async-storage/async-storage';

/**
 * User setting: should StudyMate look up curriculum notes before answering?
 *
 * On (default): the app searches the bundled curriculum and adds the best
 * matching passages to the prompt (see ragPrompt.ts).
 * Off: the model answers on its own, with no notes added.
 *
 * Kept in its own tiny store so the retrieval code stays independent of the
 * rest of the app. The value is saved on the device between launches.
 */
export class RagSettings {
  useCurriculumNotes = true;

  constructor() {
    makeAutoObservable(this);
    makePersistable(this, {
      name: 'RagSettings',
      properties: ['useCurriculumNotes'],
      storage: AsyncStorage,
    });
  }

  setUseCurriculumNotes(value: boolean) {
    runInAction(() => {
      this.useCurriculumNotes = value;
    });
  }
}

export const ragSettings = new RagSettings();
