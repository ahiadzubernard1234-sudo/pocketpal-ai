import {
  cleanStudentName,
  extractStudentName,
  studentNameInstruction,
} from '../studentName';

describe('extractStudentName', () => {
  it('learns a name from "my name is"', () => {
    expect(extractStudentName('Hi, my name is Kofi')).toEqual({
      action: 'set',
      name: 'Kofi',
    });
    expect(extractStudentName("my name's ama and I need help")).toEqual({
      action: 'set',
      name: 'Ama',
    });
  });

  it('learns a name from "call me" only when it is capitalised', () => {
    expect(extractStudentName('Please call me Yaw')).toEqual({
      action: 'set',
      name: 'Yaw',
    });
    expect(extractStudentName('call me later')).toBeNull();
  });

  it('ignores words that are not names', () => {
    expect(extractStudentName('my name is not important')).toBeNull();
  });

  it('forgets the name on request', () => {
    expect(extractStudentName('please forget my name')).toEqual({
      action: 'clear',
    });
  });

  it('returns null when there is no name', () => {
    expect(extractStudentName('What is inflation?')).toBeNull();
    expect(extractStudentName('')).toBeNull();
  });
});

describe('cleanStudentName', () => {
  it('tidies capitals and strips odd characters', () => {
    expect(cleanStudentName('kofi')).toBe('Kofi');
    expect(cleanStudentName('AMA')).toBe('Ama');
    expect(cleanStudentName('Ko<fi>')).toBe('Kofi');
  });
});

describe('studentNameInstruction', () => {
  it('mentions the name', () => {
    expect(studentNameInstruction('Kofi')).toContain('Kofi');
  });
});
