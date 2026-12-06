import type { Exam } from '../types';
import { EXAMS_2027 } from './exams2027';
import { EXAMS_ARCHIVE } from './examsArchive';

export { EXAMS_2027, EXAMS_ARCHIVE };

export const EXAMS_DATA: Exam[] = [...EXAMS_2027, ...EXAMS_ARCHIVE];
