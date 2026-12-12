import {makeAutoObservable, runInAction} from 'mobx';
import {makePersistable} from 'mobx-persist-store';
import AsyncStorage from '@react-native-async-storage/async-storage';

import {extractStudentName} from './studentName';

/**
 * The student's name, saved on the phone so StudyMate remembers it in every
 * chat, even a brand-new one. It is learned from what the student types
 * ("my name is Kofi") and never leaves the device.
 */
export class StudentProfile {
  name = '';

  constructor() {
    makeAutoObservable(this);
    makePersistable(this, {
      name: 'StudentProfile',
      properties: ['name'],
      storage: AsyncStorage,
    });
  }

  setName(value: string) {
    runInAction(() => {
      this.name = value;
    });
  }

  clearName() {
    runInAction(() => {
      this.name = '';
    });
  }
}

export const studentProfile = new StudentProfile();

/**
 * Looks at what the student just typed and saves or forgets their name.
 * Called once per question, from the notes prompt builder.
 */
export function rememberStudentName(text: string): void {
  const result = extractStudentName(text);
  if (!result) {
    return;
  }
  if (result.action === 'set') {
    studentProfile.setName(result.name);
  } else {
    studentProfile.clearName();
  }
}
