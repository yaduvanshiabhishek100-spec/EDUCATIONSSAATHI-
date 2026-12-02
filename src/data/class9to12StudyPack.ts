import type { BoardName, ChapterNote, McqQuestion, PyqPaper, QaItem } from '../types.ts';
import {
  buildBoardPyqCompendium,
  compileChapterPack,
  type ChapterPackSeed,
  type CompiledChapterPack,
} from './packs/studyPackTypes.ts';
import { CLASS_9_SEEDS } from './packs/class9Seeds.ts';
import { CLASS_10_SEEDS } from './packs/class10Seeds.ts';
import { CLASS_10_EXTRA_SEEDS } from './packs/class10ExtraSeeds.ts';
import { CLASS_11_SCI_COMM_SEEDS } from './packs/class11SciCommSeeds.ts';
import { CLASS_11_ARTS_LANG_SEEDS } from './packs/class11ArtsLangSeeds.ts';
import { CLASS_11_EXTRA_SEEDS } from './packs/class11ExtraSeeds.ts';
import { CLASS_11_MORE_SEEDS } from './packs/class11MoreSeeds.ts';
import { CLASS_11_LANG_EXTRA_SEEDS } from './packs/class11LangExtraSeeds.ts';
import { CLASS_12_SCI_SEEDS } from './packs/class12SciSeeds.ts';
import { CLASS_12_SCI_BIO_CS_SEEDS } from './packs/class12SciBioCsSeeds.ts';
import { CLASS_12_COMM_SEEDS } from './packs/class12CommSeeds.ts';
import { CLASS_12_COMM_EXTRA_SEEDS } from './packs/class12CommExtraSeeds.ts';
import { CLASS_12_ARTS_SEEDS } from './packs/class12ArtsSeeds.ts';
import { CLASS_12_ARTS_MORE_SEEDS } from './packs/class12ArtsMoreSeeds.ts';
import { CLASS_12_LANG_SEEDS } from './packs/class12LangSeeds.ts';

export type { CompiledChapterPack };

const ALL_STUDY_SEEDS: ChapterPackSeed[] = [
  ...CLASS_9_SEEDS,
  ...CLASS_10_SEEDS,
  ...CLASS_10_EXTRA_SEEDS,
  ...CLASS_11_SCI_COMM_SEEDS,
  ...CLASS_11_ARTS_LANG_SEEDS,
  ...CLASS_11_EXTRA_SEEDS,
  ...CLASS_11_MORE_SEEDS,
  ...CLASS_11_LANG_EXTRA_SEEDS,
  ...CLASS_12_SCI_SEEDS,
  ...CLASS_12_SCI_BIO_CS_SEEDS,
  ...CLASS_12_COMM_SEEDS,
  ...CLASS_12_COMM_EXTRA_SEEDS,
  ...CLASS_12_ARTS_SEEDS,
  ...CLASS_12_ARTS_MORE_SEEDS,
  ...CLASS_12_LANG_SEEDS,
];

export const CLASS_9_TO_12_PACKS: CompiledChapterPack[] = ALL_STUDY_SEEDS.map(compileChapterPack);

export const STUDY_PACK_BY_ID = new Map<string, CompiledChapterPack>(
  CLASS_9_TO_12_PACKS.map((pack) => [pack.id, pack])
);

export const GENERATED_NOTES_9_TO_12: ChapterNote[] = CLASS_9_TO_12_PACKS.map((pack) => pack.note);

export const GENERATED_MCQS_9_TO_12: McqQuestion[] = CLASS_9_TO_12_PACKS.flatMap((pack) => pack.mcqs);

export const GENERATED_QUIZ_9_TO_12: McqQuestion[] = CLASS_9_TO_12_PACKS.flatMap(
  (pack) => pack.quizQuestions
);

export const GENERATED_QAS_9_TO_12: QaItem[] = CLASS_9_TO_12_PACKS.map((pack) => pack.qaItem);

export const GENERATED_PYQS_9_TO_12: PyqPaper[] = buildBoardPyqCompendium(CLASS_9_TO_12_PACKS);

export function getStudyPacksForBatch(
  targetClasses: number[],
  _board?: BoardName | 'All Boards',
  subjects?: string[]
): CompiledChapterPack[] {
  const allowedClasses =
    Array.isArray(targetClasses) && targetClasses.length > 0
      ? targetClasses
      : [9, 10, 11, 12];

  const matched = CLASS_9_TO_12_PACKS.filter((pack) => {
    if (!allowedClasses.includes(pack.classNum)) return false;
    if (subjects && subjects.length > 0) {
      const normalized = subjects.map((s) => s.toLowerCase());
      const includesAllStreams = normalized.some((s) => s.includes('all') || s.includes('stream'));
      if (!includesAllStreams) {
        return normalized.some(
          (s) =>
            pack.subject.toLowerCase().includes(s) ||
            s.includes(pack.subject.toLowerCase()) ||
            (s.includes('science') && pack.stream === 'Science') ||
            (s.includes('commerce') && pack.stream === 'Commerce') ||
            (s.includes('arts') && pack.stream === 'Arts')
        );
      }
    }
    return true;
  });

  const streamOrder: Record<string, number> = {
    General: 0,
    Science: 1,
    Commerce: 2,
    Arts: 3,
  };

  return matched.sort((a, b) => {
    if (a.classNum !== b.classNum) return a.classNum - b.classNum;
    const sa = streamOrder[a.stream] ?? 9;
    const sb = streamOrder[b.stream] ?? 9;
    if (sa !== sb) return sa - sb;
    return a.subject.localeCompare(b.subject);
  });
}

export function getPyqsForBatch(
  targetClasses: number[],
  board?: BoardName | 'All Boards'
): PyqPaper[] {
  const allowedClasses =
    Array.isArray(targetClasses) && targetClasses.length > 0
      ? targetClasses
      : [9, 10, 11, 12];
  return GENERATED_PYQS_9_TO_12.filter((p) => {
    if (!allowedClasses.includes(p.classNum)) return false;
    if (board && board !== 'All Boards') {
      // Also include papers that contain questions tagged with this board across all boards
      return p.board === board || p.questions.some((q) => q.q.includes(board));
    }
    return true;
  });
}
