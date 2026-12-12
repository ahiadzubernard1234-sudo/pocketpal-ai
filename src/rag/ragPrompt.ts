import {retrieve} from './curriculumIndex';
import {ragSettings} from './ragSettings';

// Keep the notes short: StudyMate targets small models on 4 GB phones, where
// every extra token costs speed and leaves less room for the conversation.
// 2,400 characters is roughly 600 tokens, enough for about three passages
// (chunks are built at around 800 characters).
const MAX_PASSAGES = 3;
const MAX_TOTAL_CHARS = 2400;

// Small models tend to reply with one short line unless told what a good
// answer looks like, so the instruction spells out the shape and length.
const INSTRUCTION =
  "Curriculum notes for the student's latest question are below. " +
  'Use them to give a clear, helpful explanation in simple English: say what the idea means, explain it step by step, and give a short example the student can relate to. ' +
  'Aim for a full answer of about 5 to 8 sentences, not a single line. ' +
  'When you use a note, say where it came from in plain words, for example "According to the Integrated Science notes, page 12". ' +
  'Only mention sources that appear in the notes below, and never invent page numbers. ' +
  'If the notes do not cover the question, say so briefly, then answer carefully from general knowledge.';

/**
 * Builds the extra system-prompt text for a question, or null when nothing
 * relevant was found (so the chat prompt is left untouched). Also returns null
 * when the student has switched curriculum notes off in Settings.
 */
export function buildRagFragment(question: string): string | null {
  if (!ragSettings.useCurriculumNotes) {
    return null;
  }

  const trimmed = question?.trim();
  if (!trimmed) {
    return null;
  }

  const hits = retrieve(trimmed, MAX_PASSAGES);
  if (hits.length === 0) {
    return null;
  }

  let remaining = MAX_TOTAL_CHARS;
  const passages: string[] = [];

  hits.forEach(({chunk}, i) => {
    if (remaining <= 0) {
      return;
    }
    // Written the way the model should quote it, e.g.
    // "Integrated Science notes, page 12".
    const label = [
      chunk.subject ? `${chunk.subject} notes` : chunk.source,
      chunk.page != null ? `page ${chunk.page}` : undefined,
    ]
      .filter(Boolean)
      .join(', ');

    let text = chunk.text.trim();
    if (text.length > remaining) {
      text = text.slice(0, remaining).trimEnd() + '…';
    }
    remaining -= text.length;
    passages.push(`[${i + 1}] ${label ? `(${label}) ` : ''}${text}`);
  });

  return `${INSTRUCTION}\n\n${passages.join('\n\n')}`;
}
