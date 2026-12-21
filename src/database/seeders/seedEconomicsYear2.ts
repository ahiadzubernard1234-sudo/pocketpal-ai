/**
 * Seeds the StudyMate / EduCore curriculum tables with
 * SHS Economics Year 2 hierarchy.
 *
 * Safe to run multiple times – it checks whether the subject
 * already exists before inserting.
 *
 * Usage (from app or a one-off script):
 *   import { seedEconomicsYear2 } from './seeders/seedEconomicsYear2';
 *   await seedEconomicsYear2();
 */

import {database} from '../index';
import {
  Subject,
  Strand,
  SubStrand,
  Topic,
} from '../models';
import {ECONOMICS_YEAR_2} from './economicsYear2Hierarchy';

export async function seedEconomicsYear2(): Promise<{
  subjects: number;
  strands: number;
  subStrands: number;
  topics: number;
}> {
  const counts = {
    subjects: 0,
    strands: 0,
    subStrands: 0,
    topics: 0,
  };

  // Check if already seeded
  const existing = await database
    .get<Subject>('subjects')
    .query()
    .fetch();

  const alreadyExists = existing.some(
    s => s.code === ECONOMICS_YEAR_2.code || s.name === ECONOMICS_YEAR_2.name,
  );

  if (alreadyExists) {
    console.log('[seedEconomicsYear2] Economics subject already exists – skipping.');
    return counts;
  }

  await database.write(async () => {
    const now = Date.now();

    // 1. Subject
    const subject = await database.get<Subject>('subjects').create(s => {
      s.name = ECONOMICS_YEAR_2.name;
      s.code = ECONOMICS_YEAR_2.code;
      s.description = ECONOMICS_YEAR_2.description;
      s.icon = ECONOMICS_YEAR_2.icon ?? undefined;
      s.sortOrder = ECONOMICS_YEAR_2.sortOrder;
      s.createdAt = now;
      s.updatedAt = now;
    });
    counts.subjects = 1;

    // 2. Strands → Sub-strands → Topics
    for (const strandData of ECONOMICS_YEAR_2.strands) {
      const strand = await database.get<Strand>('strands').create(st => {
        st.subjectId = subject.id;
        st.name = strandData.name;
        st.yearGroup = strandData.yearGroup;
        st.description = strandData.description ?? undefined;
        st.sortOrder = strandData.sortOrder;
        st.createdAt = now;
        st.updatedAt = now;
      });
      counts.strands += 1;

      for (const subData of strandData.subStrands) {
        const subStrand = await database
          .get<SubStrand>('sub_strands')
          .create(ss => {
            ss.strandId = strand.id;
            ss.name = subData.name;
            ss.description = subData.description ?? undefined;
            ss.sortOrder = subData.sortOrder;
            ss.createdAt = now;
            ss.updatedAt = now;
          });
        counts.subStrands += 1;

        for (const topicData of subData.topics) {
          await database.get<Topic>('topics').create(t => {
            t.subStrandId = subStrand.id;
            t.subjectId = subject.id;
            t.name = topicData.name;
            t.yearGroup = strandData.yearGroup;
            t.description = topicData.description ?? undefined;
            t.content = undefined; // keep empty – no copyrighted text
            t.sortOrder = topicData.sortOrder;
            t.createdAt = now;
            t.updatedAt = now;
          });
          counts.topics += 1;
        }
      }
    }
  });

  console.log(
    `[seedEconomicsYear2] Done → subjects: ${counts.subjects}, strands: ${counts.strands}, subStrands: ${counts.subStrands}, topics: ${counts.topics}`,
  );

  return counts;
}
