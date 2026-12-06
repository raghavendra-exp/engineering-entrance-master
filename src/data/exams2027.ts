import type { Exam } from '../types';

export const EXAMS_2027: Exam[] = [
  // ==================== NATIONAL LEVEL (2027 CYCLE) ====================
  {
    examId: 'JEE-MAIN-2027',
    name: 'Joint Entrance Examination (Main)',
    hindiName: 'संयुक्त प्रवेश परीक्षा (मुख्य)',
    shortName: 'JEE Main',
    year: '2027',
    level: 'national',
    category: 'entrance-exam',
    status: 'APPLICATION CLOSED',
    conductingAuthority: 'National Testing Agency (NTA)',
    officialWebsite: 'https://jeemain.nta.nic.in',
    notification: {
      releaseDate: '2026-10-24',
      applicationStart: '2026-10-24',
      applicationEnd: '2026-11-22 (Extended with late fee till Nov 26, 2026)',
      correctionWindow: '2026-11-27 to 2026-11-29',
      admitCardDate: '2027-01-13 (City Intimation: Dec 30, 2026)',
      examDates: ['Session 1: Jan 20, 21, 22, 23, 24 & 28, 2027', 'Session 2: April 2027 (Expected)'],
      resultDate: 'Session 1: Feb 2027 | Session 2: April 2027',
      counsellingStart: 'June 2027 (via JoSAA / CSAB)',
      brochureUrl: 'https://jeemain.nta.nic.in'
    },
    eligibility: {
      qualifyingExam: '10+2 / Higher Secondary / Intermediate equivalent recognized by AIU',
      mandatorySubjects: ['Physics', 'Mathematics', 'Any one of (Chemistry, Biology, Biotechnology, Technical Vocational)'],
      minMarksGeneral: '75% aggregate in 10+2 OR top 20 percentile of qualifying board for NITs/IIITs/GFTIs admission',
      minMarksReserved: '65% aggregate for SC/ST/PwD candidates',
      ageLimit: 'No upper age limit for appearing in JEE Main',
      yearOfPassing: ['2025', '2026', 'Appearing in 2027'],
      attemptLimit: '3 consecutive years (maximum 6 sessions total: 2 sessions per year)'
    },
    pattern: {
      mode: 'Computer Based Test (CBT)',
      durationMinutes: 180,
      totalQuestions: 75,
      totalMarks: 300,
      sections: [
        { name: 'Physics Section A (MCQ)', questionsCount: 20, marksPerQuestion: 4, negativeMarking: 1, type: 'MCQ' },
        { name: 'Physics Section B (Numerical)', questionsCount: 5, questionsToAttempt: 5, marksPerQuestion: 4, negativeMarking: 1, type: 'Numerical (Mandatory 5)' },
        { name: 'Chemistry Section A (MCQ)', questionsCount: 20, marksPerQuestion: 4, negativeMarking: 1, type: 'MCQ' },
        { name: 'Chemistry Section B (Numerical)', questionsCount: 5, questionsToAttempt: 5, marksPerQuestion: 4, negativeMarking: 1, type: 'Numerical (Mandatory 5)' },
        { name: 'Mathematics Section A (MCQ)', questionsCount: 20, marksPerQuestion: 4, negativeMarking: 1, type: 'MCQ' },
        { name: 'Mathematics Section B (Numerical)', questionsCount: 5, questionsToAttempt: 5, marksPerQuestion: 4, negativeMarking: 1, type: 'Numerical (Mandatory 5)' }
      ],
      languages: ['English', 'Hindi', 'Assamese', 'Bengali', 'Gujarati', 'Kannada', 'Malayalam', 'Marathi', 'Odia', 'Punjabi', 'Tamil', 'Telugu', 'Urdu']
    },
    markingScheme: {
      correct: 4,
      incorrect: -1,
      unattempted: 0,
      rules: '+4 for each correct response, -1 for each incorrect response (applicable to both Section A MCQs and Section B mandatory 5 numericals), 0 for unattempted questions. DigiLocker / MeriPehchaan authentication and live photograph capture integrated in 2027 registration.'
    },
    syllabusSummary: 'Unchanged 54-unit rationalized NCERT 11th & 12th syllabus (20 Physics, 20 Chemistry, 14 Mathematics units) as prescribed by NTA.',
    counsellingAuthority: 'Joint Seat Allocation Authority (JoSAA) & Central Seat Allocation Board (CSAB)',
    participatingInstitutesCount: 120,
    officialSources: [
      { title: 'NTA JEE Main Official Portal', url: 'https://jeemain.nta.nic.in' },
      { title: 'JoSAA Official Counselling Portal', url: 'https://josaa.nic.in' },
      { title: 'CSAB Official Portal', url: 'https://csab.nic.in' }
    ],
    lastVerified: '2026-12-06',
    versions: ['JEE-MAIN-2027', 'JEE-MAIN-2026', 'JEE-MAIN-2025']
  },
  {
    examId: 'JEE-ADV-2027',
    name: 'Joint Entrance Examination (Advanced)',
    hindiName: 'संयुक्त प्रवेश परीक्षा (उन्नत)',
    shortName: 'JEE Advanced',
    year: '2027',
    level: 'national',
    category: 'entrance-exam',
    status: 'EXAMINATION SCHEDULED',
    conductingAuthority: 'IIT Delhi (Organizing Institute 2027)',
    officialWebsite: 'https://jeeadv.ac.in',
    notification: {
      releaseDate: '2026-11-20',
      applicationStart: '2027-04-26 (Expected)',
      applicationEnd: '2027-05-06 (Expected)',
      admitCardDate: '2027-05-16 (Expected)',
      examDates: ['Paper 1 & Paper 2: May 23, 2027 (09:00-12:00 & 14:30-17:30)'],
      resultDate: 'June 2027',
      counsellingStart: 'June 2027 via JoSAA',
      brochureUrl: 'https://jeeadv.ac.in'
    },
    eligibility: {
      qualifyingExam: 'Top 2,50,000 successful candidates (all categories) in JEE Main 2027 B.E./B.Tech Paper 1',
      mandatorySubjects: ['Physics', 'Chemistry', 'Mathematics'],
      minMarksGeneral: '75% in Class 12 board examination OR top 20 percentile of qualifying board',
      minMarksReserved: '65% for SC/ST/PwD',
      ageLimit: 'Born on or after October 1, 2002 (Born on or after Oct 1, 1997 for SC/ST/PwD)',
      yearOfPassing: ['2026', 'Appearing in 2027'],
      attemptLimit: 'Maximum 2 attempts in 2 consecutive years (2026 & 2027, or 2027 only)'
    },
    pattern: {
      mode: 'Computer Based Test (CBT)',
      durationMinutes: 360,
      totalQuestions: 108,
      totalMarks: 360,
      sections: [
        { name: 'Physics Paper 1 & 2', questionsCount: 36, marksPerQuestion: 4, negativeMarking: 1, type: 'Single Correct, Multi-Correct, Numerical/Integer, Match' },
        { name: 'Chemistry Paper 1 & 2', questionsCount: 36, marksPerQuestion: 4, negativeMarking: 1, type: 'Single Correct, Multi-Correct, Numerical/Integer, Match' },
        { name: 'Mathematics Paper 1 & 2', questionsCount: 36, marksPerQuestion: 4, negativeMarking: 1, type: 'Single Correct, Multi-Correct, Numerical/Integer, Match' }
      ],
      languages: ['English', 'Hindi']
    },
    markingScheme: {
      correct: 4,
      incorrect: -2,
      unattempted: 0,
      rules: 'Dynamic per-question marking across single choice, partial-marked multi-correct, and numerical sections. IIT Delhi has also introduced an on-screen basic/non-scientific calculator provision for JEE Advanced 2027.'
    },
    syllabusSummary: 'Rigorous JEE Advanced Physics, Chemistry, and Mathematics syllabus across 23 IIT admission standards.',
    counsellingAuthority: 'Joint Seat Allocation Authority (JoSAA) for all 23 IITs',
    participatingInstitutesCount: 23,
    officialSources: [
      { title: 'JEE Advanced Official Portal', url: 'https://jeeadv.ac.in' },
      { title: 'JoSAA Official Counselling Portal', url: 'https://josaa.nic.in' }
    ],
    lastVerified: '2026-12-06',
    versions: ['JEE-ADV-2027', 'JEE-ADV-2026']
  },
  {
    examId: 'IAT-2027',
    name: 'IISER Aptitude Test (IAT)',
    hindiName: 'आईआईएसईआर एप्टीट्यूड टेस्ट',
    shortName: 'IAT',
    year: '2027',
    level: 'science-institute',
    category: 'entrance-exam',
    status: 'UPCOMING',
    conductingAuthority: 'IISER Joint Admissions Committee (JAC)',
    officialWebsite: 'https://iiseradmission.in',
    notification: {
      releaseDate: '2027-02 (Expected)',
      applicationStart: '2027-03 (Expected)',
      applicationEnd: '2027-05 (Expected)',
      admitCardDate: '2027-05 (Expected)',
      examDates: ['First week of June 2027 (Expected)'],
      resultDate: 'June 2027 (Expected)',
      brochureUrl: 'https://iiseradmission.in'
    },
    eligibility: {
      qualifyingExam: '10+2 with Science stream (PCM / PCB / PCMB)',
      mandatorySubjects: ['Mathematics or Biology', 'Physics', 'Chemistry'],
      minMarksGeneral: '60% marks in aggregate or equivalent grade',
      minMarksReserved: '55% for SC/ST/PwD',
      ageLimit: 'As per qualifying board norms',
      yearOfPassing: ['2025', '2026', '2027'],
      attemptLimit: 'Within qualifying passing years'
    },
    pattern: {
      mode: 'Computer Based Test (CBT)',
      durationMinutes: 180,
      totalQuestions: 60,
      totalMarks: 240,
      sections: [
        { name: 'Physics (MCQ)', questionsCount: 15, marksPerQuestion: 4, negativeMarking: 1, type: 'MCQ' },
        { name: 'Chemistry (MCQ)', questionsCount: 15, marksPerQuestion: 4, negativeMarking: 1, type: 'MCQ' },
        { name: 'Mathematics (MCQ)', questionsCount: 15, marksPerQuestion: 4, negativeMarking: 1, type: 'MCQ' },
        { name: 'Biology (MCQ)', questionsCount: 15, marksPerQuestion: 4, negativeMarking: 1, type: 'MCQ' }
      ],
      languages: ['English', 'Hindi']
    },
    markingScheme: {
      correct: 4,
      incorrect: -1,
      unattempted: 0,
      rules: '+4 for correct response, -1 for incorrect response, 0 for unattempted.'
    },
    syllabusSummary: 'NCERT Class 11 and 12 science syllabus spanning Physics, Chemistry, Mathematics, and Biology.',
    counsellingAuthority: 'IISER Joint Admissions Committee (JAC)',
    participatingInstitutesCount: 9,
    officialSources: [
      { title: 'IISER Admissions Official', url: 'https://iiseradmission.in' }
    ],
    lastVerified: '2026-12-06',
    versions: ['IAT-2027', 'IAT-2026']
  },

  // ==================== STATE LEVEL EXAMS (2027 CYCLE) ====================
  {
    examId: 'MHT-CET-2027',
    name: 'Maharashtra Common Entrance Test (PCM Group)',
    hindiName: 'महाराष्ट्र कॉमन एंट्रेंस टेस्ट',
    shortName: 'MHT-CET',
    year: '2027',
    level: 'state',
    state: 'Maharashtra',
    category: 'entrance-exam',
    status: 'UPCOMING',
    conductingAuthority: 'State Common Entrance Test Cell, Maharashtra',
    officialWebsite: 'https://cetcell.mahacet.org',
    notification: {
      releaseDate: '2026-11 (Tentative Calendar Announced)',
      applicationStart: '2027-01 (Expected)',
      applicationEnd: '2027-02 (Expected)',
      admitCardDate: '2027-04 (Expected)',
      examDates: ['PCM Group Attempt 1: April 16 to April 26, 2027 (Tentative)', 'Attempt 2: May 2027 (Tentative)'],
      resultDate: 'June 2027',
      counsellingStart: 'June/July 2027 via Centralized Admission Process (CAP)',
      brochureUrl: 'https://cetcell.mahacet.org'
    },
    eligibility: {
      qualifyingExam: 'HSC / Class 12 with Physics and Mathematics along with Chemistry/Biotech/Biology/Technical/Computer Science',
      mandatorySubjects: ['Physics', 'Mathematics', 'Chemistry or equivalent technical'],
      minMarksGeneral: '45% marks in PCM aggregate',
      minMarksReserved: '40% marks for backward class categories, EWS and PwD belonging to Maharashtra State',
      ageLimit: 'No upper age limit',
      yearOfPassing: ['Any passed / appearing in 2027'],
      attemptLimit: 'No attempt limit',
      stateDomicileRequirement: '85% State Quota reserved for Maharashtra State Candidates; 15% All India Quota through JEE Main / MHT-CET'
    },
    pattern: {
      mode: 'Computer Based Test (CBT)',
      durationMinutes: 180,
      totalQuestions: 150,
      totalMarks: 200,
      sections: [
        { name: 'Mathematics (Paper 1)', questionsCount: 50, marksPerQuestion: 2, negativeMarking: 0, type: 'MCQ (2 marks each)' },
        { name: 'Physics (Paper 2 Part A)', questionsCount: 50, marksPerQuestion: 1, negativeMarking: 0, type: 'MCQ (1 mark each)' },
        { name: 'Chemistry (Paper 2 Part B)', questionsCount: 50, marksPerQuestion: 1, negativeMarking: 0, type: 'MCQ (1 mark each)' }
      ],
      languages: ['English', 'Marathi', 'Urdu']
    },
    markingScheme: {
      correct: 2,
      incorrect: 0,
      unattempted: 0,
      rules: 'No negative marking. 2 marks per question in Mathematics (100 M), 1 mark per question in Physics (50 M) & Chemistry (50 M). 20% Class 11 + 80% Class 12 Maharashtra State Board syllabus.'
    },
    syllabusSummary: 'Maharashtra State Board HSC syllabus (80% Class 12 + 20% Class 11 core topics).',
    counsellingAuthority: 'State CET Cell Centralized Admission Process (CAP)',
    participatingInstitutesCount: 350,
    officialSources: [
      { title: 'Maharashtra State CET Cell', url: 'https://cetcell.mahacet.org' }
    ],
    lastVerified: '2026-12-06',
    versions: ['MHT-CET-2027', 'MHT-CET-2026']
  },
  {
    examId: 'KCET-2027',
    name: 'Karnataka Common Entrance Test (UGCET)',
    hindiName: 'कर्नाटक कॉमन एंट्रेंस टेस्ट',
    shortName: 'KCET',
    year: '2027',
    level: 'state',
    state: 'Karnataka',
    category: 'entrance-exam',
    status: 'UPCOMING',
    conductingAuthority: 'Karnataka Examinations Authority (KEA)',
    officialWebsite: 'https://cetonline.karnataka.gov.in/kea',
    notification: {
      releaseDate: '2027-01 (Expected)',
      applicationStart: '2027-01 (Expected)',
      applicationEnd: '2027-02 (Expected)',
      admitCardDate: '2027-04 (Expected)',
      examDates: ['April 2027 (3rd/4th Week Expected)'],
      resultDate: 'May 2027 (Expected)',
      brochureUrl: 'https://cetonline.karnataka.gov.in/kea'
    },
    eligibility: {
      qualifyingExam: '2nd PUC / 12th Std with English and Physics, Mathematics along with Chemistry/Bio/Electronics/CS',
      mandatorySubjects: ['Physics', 'Mathematics', 'Chemistry/Electronics/Computer'],
      minMarksGeneral: '45% aggregate in optional subjects',
      minMarksReserved: '40% for SC, ST, Category-I and OBC (2A, 2B, 3A and 3B) of Karnataka',
      ageLimit: 'No age limit',
      yearOfPassing: ['Any passed / appearing in 2027'],
      attemptLimit: 'No attempt limit',
      stateDomicileRequirement: 'Must satisfy Government of Karnataka Domicile/Study clauses (Clause A to O)'
    },
    pattern: {
      mode: 'Pen and Paper (OMR)',
      durationMinutes: 240,
      totalQuestions: 180,
      totalMarks: 180,
      sections: [
        { name: 'Physics', questionsCount: 60, marksPerQuestion: 1, negativeMarking: 0, type: 'MCQ' },
        { name: 'Chemistry', questionsCount: 60, marksPerQuestion: 1, negativeMarking: 0, type: 'MCQ' },
        { name: 'Mathematics', questionsCount: 60, marksPerQuestion: 1, negativeMarking: 0, type: 'MCQ' }
      ],
      languages: ['English', 'Kannada']
    },
    markingScheme: {
      correct: 1,
      incorrect: 0,
      unattempted: 0,
      rules: '+1 for each correct answer. No negative marking. Engineering merit rank combines 50% KCET score and 50% Class 12 PCM board marks.'
    },
    syllabusSummary: 'Department of Pre-University Education of Karnataka 1st & 2nd PUC syllabus (2027 syllabus published by KEA).',
    counsellingAuthority: 'Karnataka Examinations Authority (KEA)',
    participatingInstitutesCount: 220,
    officialSources: [
      { title: 'KEA Official Website', url: 'https://cetonline.karnataka.gov.in/kea' }
    ],
    lastVerified: '2026-12-06',
    versions: ['KCET-2027', 'KCET-2026']
  },
  {
    examId: 'WBJEE-2027',
    name: 'West Bengal Joint Entrance Examination',
    hindiName: 'पश्चिम बंगाल संयुक्त प्रवेश परीक्षा',
    shortName: 'WBJEE',
    year: '2027',
    level: 'state',
    state: 'West Bengal',
    category: 'entrance-exam',
    status: 'UPCOMING',
    conductingAuthority: 'West Bengal Joint Entrance Examinations Board (WBJEEB)',
    officialWebsite: 'https://wbjeeb.nic.in',
    notification: {
      releaseDate: '2026-12 / 2027-01 (Expected)',
      applicationStart: 'Late Dec 2026 / Jan 2027 (Expected)',
      applicationEnd: '2027-02 (Expected)',
      admitCardDate: '2027-04 (Expected)',
      examDates: ['April 2027 (Expected)'],
      resultDate: 'June 2027 (Expected)',
      brochureUrl: 'https://wbjeeb.nic.in'
    },
    eligibility: {
      qualifyingExam: 'Class 12 / Higher Secondary Exam with Physics and Mathematics along with Chemistry/Bio/Tech/CS',
      mandatorySubjects: ['Physics', 'Mathematics', 'Chemistry'],
      minMarksGeneral: '45% in PCM aggregate (60% for Jadavpur University)',
      minMarksReserved: '40% for SC, ST, OBC-A, OBC-B, PwD candidates of West Bengal',
      ageLimit: 'Lower age limit 17 years as on Dec 31, 2027. No upper age limit except Marine Engineering (max 25 years)',
      yearOfPassing: ['Any passed / appearing in 2027'],
      attemptLimit: 'No attempt limit'
    },
    pattern: {
      mode: 'Pen and Paper (OMR)',
      durationMinutes: 240,
      totalQuestions: 155,
      totalMarks: 200,
      sections: [
        { name: 'Mathematics (Cat 1: 50Q, Cat 2: 15Q, Cat 3: 10Q)', questionsCount: 75, marksPerQuestion: 1, negativeMarking: 0.25, type: 'Multiple Categories' },
        { name: 'Physics (Cat 1: 30Q, Cat 2: 5Q, Cat 3: 5Q)', questionsCount: 40, marksPerQuestion: 1, negativeMarking: 0.25, type: 'Multiple Categories' },
        { name: 'Chemistry (Cat 1: 30Q, Cat 2: 5Q, Cat 3: 5Q)', questionsCount: 40, marksPerQuestion: 1, negativeMarking: 0.25, type: 'Multiple Categories' }
      ],
      languages: ['English', 'Bengali']
    },
    markingScheme: {
      correct: 1,
      incorrect: -0.25,
      unattempted: 0,
      rules: 'Category 1 (1 mark, -0.25); Category 2 (2 marks, -0.5); Category 3 (2 marks, multiple correct, NO negative marking with partial credit).'
    },
    syllabusSummary: 'Higher Secondary (10+2) syllabus of WBCHSE and equivalent central boards (CBSE/ICSE).',
    counsellingAuthority: 'WBJEEB Centralized e-Counselling',
    participatingInstitutesCount: 115,
    officialSources: [
      { title: 'WBJEEB Official Portal', url: 'https://wbjeeb.nic.in' }
    ],
    lastVerified: '2026-12-06',
    versions: ['WBJEE-2027', 'WBJEE-2026']
  },
  {
    examId: 'COMEDK-2027',
    name: 'COMEDK Undergraduate Entrance Test (UGET)',
    hindiName: 'कॉमेडके अंडरग्रेजुएट एंट्रेंस टेस्ट',
    shortName: 'COMEDK UGET',
    year: '2027',
    level: 'state',
    state: 'Karnataka (All India Open)',
    category: 'entrance-exam',
    status: 'UPCOMING',
    conductingAuthority: 'Consortium of Medical, Engineering and Dental Colleges of Karnataka',
    officialWebsite: 'https://www.comedk.org',
    notification: {
      releaseDate: '2027-01 (Expected)',
      applicationStart: '2027-02 (Expected)',
      applicationEnd: '2027-03 (Expected)',
      admitCardDate: '2027-05 (Expected)',
      examDates: ['May 9, 2027 (Expected)'],
      resultDate: 'May 2027 (Expected)',
      brochureUrl: 'https://www.comedk.org'
    },
    eligibility: {
      qualifyingExam: 'Second PUC or 10+2 Higher Secondary or equivalent recognized by State / Central Government',
      mandatorySubjects: ['Physics', 'Chemistry', 'Mathematics', 'English'],
      minMarksGeneral: '45% aggregate in Physics, Chemistry and Mathematics',
      minMarksReserved: '40% for SC, ST and OBC candidates of Karnataka State',
      ageLimit: '17 years on or before Dec 31 of admission year',
      yearOfPassing: ['Any passed / appearing in 2027'],
      attemptLimit: 'No attempt limit'
    },
    pattern: {
      mode: 'Computer Based Test (CBT)',
      durationMinutes: 180,
      totalQuestions: 180,
      totalMarks: 180,
      sections: [
        { name: 'Physics', questionsCount: 60, marksPerQuestion: 1, negativeMarking: 0, type: 'MCQ' },
        { name: 'Chemistry', questionsCount: 60, marksPerQuestion: 1, negativeMarking: 0, type: 'MCQ' },
        { name: 'Mathematics', questionsCount: 60, marksPerQuestion: 1, negativeMarking: 0, type: 'MCQ' }
      ],
      languages: ['English']
    },
    markingScheme: {
      correct: 1,
      incorrect: 0,
      unattempted: 0,
      rules: '+1 mark for each correct answer. No negative marking.'
    },
    syllabusSummary: 'NCERT / 1st & 2nd PUC Class 11 and 12 PCM syllabus.',
    counsellingAuthority: 'COMEDK Online Centralized Counselling',
    participatingInstitutesCount: 190,
    officialSources: [
      { title: 'COMEDK Official Website', url: 'https://www.comedk.org' }
    ],
    lastVerified: '2026-12-06',
    versions: ['COMEDK-2027', 'COMEDK-2026']
  },
  {
    examId: 'KEAM-2027',
    name: 'Kerala Engineering Architecture Medical Entrance Examination',
    hindiName: 'केरल इंजीनियरिंग प्रवेश परीक्षा',
    shortName: 'KEAM',
    year: '2027',
    level: 'state',
    state: 'Kerala',
    category: 'entrance-exam',
    status: 'EXAMINATION SCHEDULED',
    conductingAuthority: 'Commissioner for Entrance Examinations (CEE Kerala)',
    officialWebsite: 'https://cee.kerala.gov.in',
    notification: {
      releaseDate: '2026-11 (Preliminary Exam Calendar)',
      applicationStart: '2027-01 (Expected)',
      applicationEnd: '2027-02 (Expected)',
      admitCardDate: '2027-04 (Expected)',
      examDates: ['April 21 to April 26, 2027 (CBT Mode)'],
      resultDate: 'May / June 2027',
      brochureUrl: 'https://cee.kerala.gov.in'
    },
    eligibility: {
      qualifyingExam: 'Higher Secondary Examination, Kerala or equivalent with PCM',
      mandatorySubjects: ['Physics', 'Mathematics', 'Chemistry'],
      minMarksGeneral: '45% marks in PCM put together',
      minMarksReserved: '40% marks for SEBC and PwD candidates of Kerala',
      ageLimit: 'Must be 17 years of age on Dec 31, 2027. No upper age limit.',
      yearOfPassing: ['Any passed / appearing in 2027'],
      attemptLimit: 'No attempt limit'
    },
    pattern: {
      mode: 'Computer Based Test (CBT)',
      durationMinutes: 180,
      totalQuestions: 150,
      totalMarks: 600,
      sections: [
        { name: 'Mathematics', questionsCount: 75, marksPerQuestion: 4, negativeMarking: 1, type: 'MCQ' },
        { name: 'Physics', questionsCount: 45, marksPerQuestion: 4, negativeMarking: 1, type: 'MCQ' },
        { name: 'Chemistry', questionsCount: 30, marksPerQuestion: 4, negativeMarking: 1, type: 'MCQ' }
      ],
      languages: ['English']
    },
    markingScheme: {
      correct: 4,
      incorrect: -1,
      unattempted: 0,
      rules: '+4 marks for correct, -1 for wrong. Rank list assigns 50:50 weightage to KEAM normalized score and Class 12 PCM marks.'
    },
    syllabusSummary: 'Higher Secondary syllabus of Physics, Chemistry, and Mathematics prescribed by DHSE Kerala.',
    counsellingAuthority: 'Centralized Allotment Process (CAP) by CEE Kerala',
    participatingInstitutesCount: 160,
    officialSources: [
      { title: 'CEE Kerala Official Portal', url: 'https://cee.kerala.gov.in' }
    ],
    lastVerified: '2026-12-06',
    versions: ['KEAM-2027', 'KEAM-2026']
  },
  {
    examId: 'GUJCET-2027',
    name: 'Gujarat Common Entrance Test',
    hindiName: 'गुजरात कॉमन एंट्रेंस टेस्ट',
    shortName: 'GUJCET',
    year: '2027',
    level: 'state',
    state: 'Gujarat',
    category: 'entrance-exam',
    status: 'UPCOMING',
    conductingAuthority: 'Gujarat Secondary and Higher Secondary Education Board (GSEB)',
    officialWebsite: 'https://gujcet.gseb.org',
    notification: {
      releaseDate: '2026-12 / 2027-01 (Expected)',
      applicationStart: 'Dec 2026 / Jan 2027 (Expected)',
      applicationEnd: '2027-02 (Expected)',
      admitCardDate: '2027-03 (Expected)',
      examDates: ['Late March 2027 (Expected)'],
      resultDate: 'May 2027 (Expected)',
      brochureUrl: 'https://gujcet.gseb.org'
    },
    eligibility: {
      qualifyingExam: '10+2 (Science stream) from Gujarat Board or recognized Central Board',
      mandatorySubjects: ['Physics', 'Mathematics', 'Chemistry'],
      minMarksGeneral: '45% aggregate in PCM',
      minMarksReserved: '40% for SC/ST/SEBC/EWS candidates of Gujarat',
      ageLimit: 'No age limit',
      yearOfPassing: ['Any passed / appearing in 2027'],
      attemptLimit: 'No attempt limit'
    },
    pattern: {
      mode: 'Pen and Paper (OMR)',
      durationMinutes: 180,
      totalQuestions: 120,
      totalMarks: 120,
      sections: [
        { name: 'Physics', questionsCount: 40, marksPerQuestion: 1, negativeMarking: 0.25, type: 'MCQ' },
        { name: 'Chemistry', questionsCount: 40, marksPerQuestion: 1, negativeMarking: 0.25, type: 'MCQ' },
        { name: 'Mathematics', questionsCount: 40, marksPerQuestion: 1, negativeMarking: 0.25, type: 'MCQ' }
      ],
      languages: ['Gujarati', 'Hindi', 'English']
    },
    markingScheme: {
      correct: 1,
      incorrect: -0.25,
      unattempted: 0,
      rules: '+1 mark for correct, -0.25 negative marking for incorrect answer.'
    },
    syllabusSummary: 'GSEB Class 12 Physics, Chemistry, Mathematics syllabus (NCERT textbook based).',
    counsellingAuthority: 'Admission Committee for Professional Courses (ACPC Gujarat)',
    participatingInstitutesCount: 140,
    officialSources: [
      { title: 'GSEB Official Portal', url: 'https://gujcet.gseb.org' },
      { title: 'ACPC Gujarat Counselling', url: 'https://acpc.gujarat.gov.in' }
    ],
    lastVerified: '2026-12-06',
    versions: ['GUJCET-2027', 'GUJCET-2026']
  },
  {
    examId: 'AP-EAPCET-2027',
    name: 'Andhra Pradesh Engineering, Agriculture and Pharmacy Common Entrance Test',
    hindiName: 'आंध्र प्रदेश ईएपीसीईटी',
    shortName: 'AP EAPCET',
    year: '2027',
    level: 'state',
    state: 'Andhra Pradesh',
    category: 'entrance-exam',
    status: 'UPCOMING',
    conductingAuthority: 'JNTU / APSCHE',
    officialWebsite: 'https://cets.apsche.ap.gov.in/EAPCET',
    notification: {
      releaseDate: '2027-02 (Expected)',
      applicationStart: '2027-02 / 2027-03 (Expected)',
      applicationEnd: '2027-04 (Expected)',
      admitCardDate: '2027-05 (Expected)',
      examDates: ['May 2027 (Expected)'],
      resultDate: 'June 2027 (Expected)',
      brochureUrl: 'https://cets.apsche.ap.gov.in/EAPCET'
    },
    eligibility: {
      qualifyingExam: 'Intermediate (10+2) Examination of BIEAP or recognized equivalent',
      mandatorySubjects: ['Mathematics', 'Physics', 'Chemistry'],
      minMarksGeneral: '45% marks in subjects specified',
      minMarksReserved: '40% marks for reserved category candidates',
      ageLimit: 'Completed 16 years as on Dec 31, 2027',
      yearOfPassing: ['Any passed / appearing in 2027'],
      attemptLimit: 'No attempt limit'
    },
    pattern: {
      mode: 'Computer Based Test (CBT)',
      durationMinutes: 180,
      totalQuestions: 160,
      totalMarks: 160,
      sections: [
        { name: 'Mathematics', questionsCount: 80, marksPerQuestion: 1, negativeMarking: 0, type: 'MCQ' },
        { name: 'Physics', questionsCount: 40, marksPerQuestion: 1, negativeMarking: 0, type: 'MCQ' },
        { name: 'Chemistry', questionsCount: 40, marksPerQuestion: 1, negativeMarking: 0, type: 'MCQ' }
      ],
      languages: ['English', 'Telugu', 'Urdu']
    },
    markingScheme: {
      correct: 1,
      incorrect: 0,
      unattempted: 0,
      rules: '+1 mark for correct response. No negative marking.'
    },
    syllabusSummary: 'Board of Intermediate Education, Andhra Pradesh (BIEAP) 1st & 2nd Year syllabus.',
    counsellingAuthority: 'APSCHE Centralized Web Counselling',
    participatingInstitutesCount: 300,
    officialSources: [
      { title: 'APSCHE Official Portal', url: 'https://cets.apsche.ap.gov.in' }
    ],
    lastVerified: '2026-12-06',
    versions: ['AP-EAPCET-2027', 'AP-EAPCET-2026']
  },
  {
    examId: 'TG-EAPCET-2027',
    name: 'Telangana Engineering, Agriculture and Pharmacy Common Entrance Test',
    hindiName: 'तेलंगाना ईएपीसीईटी',
    shortName: 'TG EAPCET',
    year: '2027',
    level: 'state',
    state: 'Telangana',
    category: 'entrance-exam',
    status: 'UPCOMING',
    conductingAuthority: 'JNTU Hyderabad on behalf of Telangana Council of Higher Education (TGCHE)',
    officialWebsite: 'https://eapcet.tgche.ac.in',
    notification: {
      releaseDate: '2027-02 (Expected)',
      applicationStart: '2027-02 (Expected)',
      applicationEnd: '2027-04 (Expected)',
      admitCardDate: '2027-04 (Expected)',
      examDates: ['Late April to May 2027 (Expected)'],
      resultDate: 'May 2027 (Expected)',
      brochureUrl: 'https://eapcet.tgche.ac.in'
    },
    eligibility: {
      qualifyingExam: 'Intermediate (10+2) conducted by TSBIE or recognized equivalent',
      mandatorySubjects: ['Mathematics', 'Physics', 'Chemistry'],
      minMarksGeneral: '45% marks in group subjects',
      minMarksReserved: '40% marks for reserved category candidates',
      ageLimit: 'Completed 16 years as on Dec 31, 2027',
      yearOfPassing: ['Any passed / appearing in 2027'],
      attemptLimit: 'No attempt limit'
    },
    pattern: {
      mode: 'Computer Based Test (CBT)',
      durationMinutes: 180,
      totalQuestions: 160,
      totalMarks: 160,
      sections: [
        { name: 'Mathematics', questionsCount: 80, marksPerQuestion: 1, negativeMarking: 0, type: 'MCQ' },
        { name: 'Physics', questionsCount: 40, marksPerQuestion: 1, negativeMarking: 0, type: 'MCQ' },
        { name: 'Chemistry', questionsCount: 40, marksPerQuestion: 1, negativeMarking: 0, type: 'MCQ' }
      ],
      languages: ['English', 'Telugu', 'Urdu']
    },
    markingScheme: {
      correct: 1,
      incorrect: 0,
      unattempted: 0,
      rules: '+1 mark for each correct answer. No negative marking.'
    },
    syllabusSummary: 'Telangana State Board of Intermediate Education 1st and 2nd Year syllabus.',
    counsellingAuthority: 'TGCHE Centralized Web Counselling',
    participatingInstitutesCount: 220,
    officialSources: [
      { title: 'TGCHE EAPCET Official Portal', url: 'https://eapcet.tgche.ac.in' }
    ],
    lastVerified: '2026-12-06',
    versions: ['TG-EAPCET-2027', 'TS-EAPCET-2026']
  },
  {
    examId: 'OJEE-2027',
    name: 'Odisha Joint Entrance Examination (Lateral Entry / Special B.Tech)',
    hindiName: 'ओडिशा संयुक्त प्रवेश परीक्षा',
    shortName: 'OJEE',
    year: '2027',
    level: 'state',
    state: 'Odisha',
    category: 'entrance-exam',
    status: 'UPCOMING',
    conductingAuthority: 'Odisha Joint Entrance Examination Committee',
    officialWebsite: 'https://ojee.nic.in',
    notification: {
      releaseDate: '2027-01 (Expected)',
      applicationStart: '2027-01 / 2027-02 (Expected)',
      applicationEnd: '2027-03 (Expected)',
      admitCardDate: '2027-04 (Expected)',
      examDates: ['May 2027 (Expected)'],
      resultDate: 'June 2027 (Expected)',
      brochureUrl: 'https://ojee.nic.in'
    },
    eligibility: {
      qualifyingExam: '10+2 with PCM; Regular 1st Year B.Tech admissions in Odisha primarily use JEE Main CRL, while OJEE conducts entrance for Lateral Entry & Special B.Tech.',
      mandatorySubjects: ['Physics', 'Mathematics', 'Chemistry'],
      minMarksGeneral: '45% marks in PCM',
      minMarksReserved: '40% for SC/ST',
      ageLimit: 'No age limit',
      yearOfPassing: ['Any passed / appearing in 2027'],
      attemptLimit: 'No attempt limit'
    },
    pattern: {
      mode: 'Computer Based Test (CBT)',
      durationMinutes: 120,
      totalQuestions: 120,
      totalMarks: 480,
      sections: [
        { name: 'Physics', questionsCount: 40, marksPerQuestion: 4, negativeMarking: 1, type: 'MCQ' },
        { name: 'Chemistry', questionsCount: 40, marksPerQuestion: 4, negativeMarking: 1, type: 'MCQ' },
        { name: 'Mathematics', questionsCount: 40, marksPerQuestion: 4, negativeMarking: 1, type: 'MCQ' }
      ],
      languages: ['English']
    },
    markingScheme: {
      correct: 4,
      incorrect: -1,
      unattempted: 0,
      rules: '+4 marks for correct answer, -1 for incorrect answer.'
    },
    syllabusSummary: 'CHSE Odisha + CBSE Class 11 and 12 Physics, Chemistry, and Mathematics.',
    counsellingAuthority: 'OJEE Committee Counselling',
    participatingInstitutesCount: 95,
    officialSources: [
      { title: 'OJEE Official Portal', url: 'https://ojee.nic.in' }
    ],
    lastVerified: '2026-12-06',
    versions: ['OJEE-2027', 'OJEE-2026']
  },

  // ==================== STATE JEE-BASED ADMISSIONS (2027) ====================
  {
    examId: 'UPTAC-2027',
    name: 'Uttar Pradesh Technical Admission Counselling (AKTU / UPTAC)',
    hindiName: 'उत्तर प्रदेश तकनीकी प्रवेश काउंसलिंग',
    shortName: 'UPTAC',
    year: '2027',
    level: 'state',
    state: 'Uttar Pradesh',
    category: 'jee-based-admission',
    status: 'JEE-BASED ADMISSION',
    conductingAuthority: 'Dr. A.P.J. Abdul Kalam Technical University (AKTU), Lucknow',
    officialWebsite: 'https://uptac.admissions.nic.in',
    notification: {
      releaseDate: '2027-05 (Expected)',
      applicationStart: '2027-06 (Expected)',
      applicationEnd: '2027-07 (Expected)',
      admitCardDate: 'N/A (Admission purely based on JEE Main 2027 Score)',
      examDates: ['No separate exam conducted. Uses JEE Main 2027 Score.'],
      resultDate: 'Counselling seat allotment rounds commence July 2027',
      brochureUrl: 'https://uptac.admissions.nic.in'
    },
    eligibility: {
      qualifyingExam: '10+2 Intermediate with Physics & Mathematics + Valid JEE Main 2027 Score',
      mandatorySubjects: ['Physics', 'Mathematics', 'Chemistry/Tech/CS'],
      minMarksGeneral: '45% marks in PCM (40% for reserved UP Domicile)',
      minMarksReserved: '40% for SC/ST',
      ageLimit: 'No age limit',
      yearOfPassing: ['Any passed / appearing in 2027'],
      attemptLimit: 'As per JEE Main attempt limits',
      stateDomicileRequirement: '85% seats reserved for UP domicile candidates; 15% All India Open seats in private and autonomous institutions'
    },
    pattern: {
      mode: 'Computer Based Test (CBT)',
      durationMinutes: 0,
      totalQuestions: 0,
      totalMarks: 0,
      sections: [],
      languages: ['English', 'Hindi']
    },
    markingScheme: {
      correct: 0,
      incorrect: 0,
      unattempted: 0,
      rules: 'Admission is based purely on JEE Main 2027 All India Rank (CRL). No UPSEE exam is conducted.'
    },
    syllabusSummary: 'Conforms to NTA JEE Main examination syllabus.',
    counsellingAuthority: 'UPTAC (AKTU Lucknow)',
    participatingInstitutesCount: 750,
    officialSources: [
      { title: 'UPTAC Official Portal', url: 'https://uptac.admissions.nic.in' },
      { title: 'AKTU Portal', url: 'https://aktu.ac.in' }
    ],
    lastVerified: '2026-12-06',
    versions: ['UPTAC-2027', 'UPTAC-2026']
  },
  {
    examId: 'JAC-DELHI-2027',
    name: 'Joint Admission Counselling Delhi (DTU, NSUT, IGDTUW, IIITD, DSEU)',
    hindiName: 'संयुक्त प्रवेश काउंसलिंग दिल्ली',
    shortName: 'JAC Delhi',
    year: '2027',
    level: 'state',
    state: 'Delhi (NCT)',
    category: 'jee-based-admission',
    status: 'JEE-BASED ADMISSION',
    conductingAuthority: 'Joint Admission Counselling Committee Delhi',
    officialWebsite: 'https://jacdelhi.admissions.nic.in',
    notification: {
      releaseDate: '2027-05 (Expected)',
      applicationStart: '2027-05 (Expected)',
      applicationEnd: '2027-06 (Expected)',
      admitCardDate: 'N/A (Admissions via JEE Main 2027 Score)',
      examDates: ['No separate exam. All admissions based on JEE Main 2027 Paper 1 (CRL).'],
      resultDate: 'Allotment rounds commence June/July 2027',
      brochureUrl: 'https://jacdelhi.admissions.nic.in'
    },
    eligibility: {
      qualifyingExam: 'Class 12 with 60% aggregate in PCM (DTU, NSUT, DSEU); 70% aggregate + 70% Math (IIIT-Delhi)',
      mandatorySubjects: ['Physics', 'Chemistry', 'Mathematics', 'English'],
      minMarksGeneral: '60% aggregate in PCM (DTU/NSUT)',
      minMarksReserved: '50% - 55% for SC/ST/OBC/PwD',
      ageLimit: '17 to 25 years on or before Oct 1 of admission year',
      yearOfPassing: ['Qualifying year conforming to JEE Main eligibility'],
      attemptLimit: 'As per JEE Main',
      stateDomicileRequirement: '85% Delhi Region (12th from NCT of Delhi schools); 15% Outside Delhi Region'
    },
    pattern: {
      mode: 'Computer Based Test (CBT)',
      durationMinutes: 0,
      totalQuestions: 0,
      totalMarks: 0,
      sections: [],
      languages: ['English']
    },
    markingScheme: {
      correct: 0,
      incorrect: 0,
      unattempted: 0,
      rules: 'Seat allotment is based strictly on NTA JEE Main 2027 CRL (with IIIT-Delhi bonus points for Olympiads/Sports).'
    },
    syllabusSummary: 'Identical to NTA JEE Main syllabus.',
    counsellingAuthority: 'JAC Delhi Committee',
    participatingInstitutesCount: 5,
    officialSources: [
      { title: 'JAC Delhi Official Portal', url: 'https://jacdelhi.admissions.nic.in' }
    ],
    lastVerified: '2026-12-06',
    versions: ['JAC-DELHI-2027', 'JAC-DELHI-2026']
  },

  // ==================== UNIVERSITY / INSTITUTION LEVEL (2027 CYCLE) ====================
  {
    examId: 'BITSAT-2027',
    name: 'Birla Institute of Technology and Science Admission Test',
    hindiName: 'बिट्स पिलानी प्रवेश परीक्षा',
    shortName: 'BITSAT',
    year: '2027',
    level: 'university',
    category: 'entrance-exam',
    status: 'UPCOMING',
    conductingAuthority: 'Birla Institute of Technology and Science (BITS Pilani)',
    officialWebsite: 'https://www.bitsadmission.com',
    notification: {
      releaseDate: '2026-12 (Expected)',
      applicationStart: 'Dec 2026 / Jan 2027 (Expected)',
      applicationEnd: 'March 2027 (Expected)',
      admitCardDate: 'Session 1: May 2027 | Session 2: June 2027',
      examDates: ['Session 1: Last week of May 2027 (Tentative)', 'Session 2: Third week of June 2027 (Tentative)'],
      resultDate: 'Scores displayed immediately upon test completion; Iterations start July 2027',
      brochureUrl: 'https://www.bitsadmission.com'
    },
    eligibility: {
      qualifyingExam: 'Class 12 examination from recognized board with PCM and English',
      mandatorySubjects: ['Physics', 'Chemistry', 'Mathematics', 'English proficiency'],
      minMarksGeneral: 'Minimum 75% aggregate in PCM with at least 60% in each of Physics, Chemistry, and Mathematics',
      minMarksReserved: 'No relaxation (strictly merit-based admissions)',
      ageLimit: 'Candidates appearing in Class 12 in 2027 or passed Class 12 in 2026',
      yearOfPassing: ['2026', '2027'],
      attemptLimit: 'Maximum 2 attempts in consecutive passing years'
    },
    pattern: {
      mode: 'Computer Based Test (CBT)',
      durationMinutes: 180,
      totalQuestions: 130,
      totalMarks: 390,
      sections: [
        { name: 'Part I: Physics', questionsCount: 30, marksPerQuestion: 3, negativeMarking: 1, type: 'MCQ' },
        { name: 'Part II: Chemistry', questionsCount: 30, marksPerQuestion: 3, negativeMarking: 1, type: 'MCQ' },
        { name: 'Part III: (a) English Proficiency & (b) Logical Reasoning', questionsCount: 30, marksPerQuestion: 3, negativeMarking: 1, type: 'MCQ (10 English + 20 LR)' },
        { name: 'Part IV: Mathematics', questionsCount: 40, marksPerQuestion: 3, negativeMarking: 1, type: 'MCQ' }
      ],
      languages: ['English']
    },
    markingScheme: {
      correct: 3,
      incorrect: -1,
      unattempted: 0,
      rules: '+3 marks for correct, -1 for wrong. Attempting all 130 questions before 3 hours unlocks 12 extra bonus questions (3 each in Phy, Chem, Math, LR).'
    },
    syllabusSummary: 'NCERT Class 11 & 12 PCM + English grammar & vocabulary + Logical Reasoning.',
    counsellingAuthority: 'BITS Pilani Admission Division (Iterative Counselling)',
    participatingInstitutesCount: 4,
    officialSources: [
      { title: 'BITS Admission Division', url: 'https://www.bitsadmission.com' },
      { title: 'BITS Pilani Admissions', url: 'https://admissions.bits-pilani.ac.in' }
    ],
    lastVerified: '2026-12-06',
    versions: ['BITSAT-2027', 'BITSAT-2026']
  },
  {
    examId: 'VITEEE-2027',
    name: 'VIT Engineering Entrance Examination',
    hindiName: 'वीआईटी इंजीनियरिंग प्रवेश परीक्षा',
    shortName: 'VITEEE',
    year: '2027',
    level: 'university',
    category: 'entrance-exam',
    status: 'APPLICATION OPEN',
    conductingAuthority: 'Vellore Institute of Technology (VIT)',
    officialWebsite: 'https://viteee.vit.ac.in',
    notification: {
      releaseDate: '2026-10-20',
      applicationStart: '2026-10-20',
      applicationEnd: '2027-03-31',
      admitCardDate: '2027-04 (Slot Booking)',
      examDates: ['April 27 - May 02, 2027 (Tentative)'],
      resultDate: 'May 2027',
      brochureUrl: 'https://viteee.vit.ac.in'
    },
    eligibility: {
      qualifyingExam: '10+2 Higher Secondary examination conducted by State Board / CBSE / ISC',
      mandatorySubjects: ['Physics', 'Chemistry', 'Mathematics / Biology'],
      minMarksGeneral: 'Minimum aggregate of 60% in Physics, Chemistry, and Mathematics/Biology',
      minMarksReserved: 'Minimum aggregate of 50% for SC/ST and Jammu & Kashmir / North Eastern states candidates',
      ageLimit: 'Candidates born on or after 1st July 2005 are eligible',
      yearOfPassing: ['2025', '2026', '2027'],
      attemptLimit: 'No attempt limit'
    },
    pattern: {
      mode: 'Computer Based Test (CBT)',
      durationMinutes: 150,
      totalQuestions: 125,
      totalMarks: 125,
      sections: [
        { name: 'Mathematics', questionsCount: 40, marksPerQuestion: 1, negativeMarking: 0, type: 'MCQ' },
        { name: 'Physics', questionsCount: 35, marksPerQuestion: 1, negativeMarking: 0, type: 'MCQ' },
        { name: 'Chemistry', questionsCount: 35, marksPerQuestion: 1, negativeMarking: 0, type: 'MCQ' },
        { name: 'Aptitude', questionsCount: 10, marksPerQuestion: 1, negativeMarking: 0, type: 'MCQ' },
        { name: 'English', questionsCount: 5, marksPerQuestion: 1, negativeMarking: 0, type: 'MCQ' }
      ],
      languages: ['English']
    },
    markingScheme: {
      correct: 1,
      incorrect: 0,
      unattempted: 0,
      rules: '+1 for each correct answer. No negative marking.'
    },
    syllabusSummary: 'Class 11 and 12 curriculum spanning Physics, Chemistry, Mathematics, English, and Aptitude.',
    counsellingAuthority: 'VIT Centralized Web-based Counselling',
    participatingInstitutesCount: 4,
    officialSources: [
      { title: 'VIT Admissions Official Portal', url: 'https://viteee.vit.ac.in' }
    ],
    lastVerified: '2026-12-06',
    versions: ['VITEEE-2027', 'VITEEE-2026']
  },
  {
    examId: 'MET-2027',
    name: 'Manipal Entrance Test',
    hindiName: 'मणिपाल एंट्रेंस टेस्ट',
    shortName: 'MET',
    year: '2027',
    level: 'university',
    category: 'entrance-exam',
    status: 'APPLICATION OPEN',
    conductingAuthority: 'Manipal Academy of Higher Education (MAHE)',
    officialWebsite: 'https://www.manipal.edu/met',
    notification: {
      releaseDate: '2026-10-30',
      applicationStart: '2026-12-01 (Live)',
      applicationEnd: '2027-03-15 (Phase 1)',
      admitCardDate: '2027-04 (Slot booking)',
      examDates: ['Phase 1 & 2: April - May 2027'],
      resultDate: 'May / June 2027',
      brochureUrl: 'https://www.manipal.edu/met'
    },
    eligibility: {
      qualifyingExam: '10+2, A-Level, IB or equivalent examination with Physics, Mathematics & English as compulsory subjects',
      mandatorySubjects: ['Physics', 'Mathematics', 'English', 'Chemistry/CS/Biotech'],
      minMarksGeneral: 'Minimum 50% marks in aggregate in Physics, Mathematics and any one optional subject',
      minMarksReserved: '50% aggregate in PCM',
      ageLimit: 'No age limit',
      yearOfPassing: ['Any passed / appearing in 2027'],
      attemptLimit: 'Can appear in multiple phases (best score considered)'
    },
    pattern: {
      mode: 'Computer Based Test (CBT)',
      durationMinutes: 120,
      totalQuestions: 60,
      totalMarks: 240,
      sections: [
        { name: 'Mathematics (15 MCQ + 5 NAT)', questionsCount: 20, marksPerQuestion: 4, negativeMarking: 1, type: 'MCQ + Numerical' },
        { name: 'Physics (10 MCQ + 5 NAT)', questionsCount: 15, marksPerQuestion: 4, negativeMarking: 1, type: 'MCQ + Numerical' },
        { name: 'Chemistry (10 MCQ + 5 NAT)', questionsCount: 15, marksPerQuestion: 4, negativeMarking: 1, type: 'MCQ + Numerical' },
        { name: 'English (10 MCQ)', questionsCount: 10, marksPerQuestion: 4, negativeMarking: 1, type: 'MCQ' }
      ],
      languages: ['English']
    },
    markingScheme: {
      correct: 4,
      incorrect: -1,
      unattempted: 0,
      rules: '+4 marks for correct MCQ (-1 for wrong). NAT questions carry +4 and no negative marking. Rank combines 50% MET score + 50% Class 12 board score.'
    },
    syllabusSummary: 'CBSE / NCERT 11th & 12th standard Physics, Chemistry, and Mathematics curriculum.',
    counsellingAuthority: 'MAHE Online Centralized Counselling',
    participatingInstitutesCount: 4,
    officialSources: [
      { title: 'MAHE Admissions Official', url: 'https://www.manipal.edu' }
    ],
    lastVerified: '2026-12-06',
    versions: ['MET-2027', 'MET-2026']
  },
  {
    examId: 'SRMJEEE-2027',
    name: 'SRM Joint Engineering Entrance Examination',
    hindiName: 'एसआरएम संयुक्त इंजीनियरिंग प्रवेश परीक्षा',
    shortName: 'SRMJEEE',
    year: '2027',
    level: 'university',
    category: 'entrance-exam',
    status: 'APPLICATION OPEN',
    conductingAuthority: 'SRM Institute of Science and Technology',
    officialWebsite: 'https://www.srmist.edu.in',
    notification: {
      releaseDate: '2026-10-30',
      applicationStart: '2026-11-04',
      applicationEnd: 'Phase 1: April 02, 2027 | Phase 2: June 04, 2027',
      admitCardDate: 'Slot booking 3 days prior',
      examDates: ['Phase 1: April 17 - 18, 2027', 'Phase 2: June 19 - 20, 2027'],
      resultDate: 'May 2027 (Phase 1)',
      brochureUrl: 'https://applications.srmist.edu.in'
    },
    eligibility: {
      qualifyingExam: '10+2 from CBSE, State Board, ICSE or equivalent with PCM',
      mandatorySubjects: ['Physics', 'Mathematics', 'Chemistry'],
      minMarksGeneral: '60% aggregate in PCM (50% for select campuses)',
      minMarksReserved: '50% aggregate for reserved',
      ageLimit: '16 years and 6 months as on 31st July 2027',
      yearOfPassing: ['2025', '2026', '2027'],
      attemptLimit: 'No attempt limit'
    },
    pattern: {
      mode: 'Computer Based Test (CBT)',
      durationMinutes: 150,
      totalQuestions: 125,
      totalMarks: 125,
      sections: [
        { name: 'Physics', questionsCount: 35, marksPerQuestion: 1, negativeMarking: 0, type: 'MCQ' },
        { name: 'Chemistry', questionsCount: 35, marksPerQuestion: 1, negativeMarking: 0, type: 'MCQ' },
        { name: 'Mathematics', questionsCount: 40, marksPerQuestion: 1, negativeMarking: 0, type: 'MCQ' },
        { name: 'English', questionsCount: 5, marksPerQuestion: 1, negativeMarking: 0, type: 'MCQ' },
        { name: 'Aptitude', questionsCount: 10, marksPerQuestion: 1, negativeMarking: 0, type: 'MCQ' }
      ],
      languages: ['English']
    },
    markingScheme: {
      correct: 1,
      incorrect: 0,
      unattempted: 0,
      rules: '+1 mark for each correct answer. No negative marking for wrong answers.'
    },
    syllabusSummary: 'Class 11 and Class 12 Physics, Chemistry, and Mathematics curriculum.',
    counsellingAuthority: 'SRMIST Directorate of Admissions',
    participatingInstitutesCount: 5,
    officialSources: [
      { title: 'SRMIST Official Admission Portal', url: 'https://www.srmist.edu.in' }
    ],
    lastVerified: '2026-12-06',
    versions: ['SRMJEEE-2027', 'SRMJEEE-2026']
  },
  {
    examId: 'AEEE-2027',
    name: 'Amrita Engineering Entrance Examination',
    hindiName: 'अमृता इंजीनियरिंग प्रवेश परीक्षा',
    shortName: 'AEEE',
    year: '2027',
    level: 'university',
    category: 'entrance-exam',
    status: 'APPLICATION OPEN',
    conductingAuthority: 'Amrita Vishwa Vidyapeetham',
    officialWebsite: 'https://www.amrita.edu/admissions/btech',
    notification: {
      releaseDate: '2026-11-07',
      applicationStart: '2026-11-07',
      applicationEnd: '2027-04-15',
      admitCardDate: 'Slot booking prior to test',
      examDates: ['April 15 - May 07, 2027 (Multi-slot CBT)'],
      resultDate: 'May 2027',
      brochureUrl: 'https://aeee.amrita.edu'
    },
    eligibility: {
      qualifyingExam: '10+2 from recognized board with Physics, Chemistry and Mathematics',
      mandatorySubjects: ['Physics', 'Chemistry', 'Mathematics'],
      minMarksGeneral: 'Minimum 55% in each of P, C, M and 60% aggregate in PCM',
      minMarksReserved: '60% aggregate',
      ageLimit: 'Date of birth on or after July 1, 2006',
      yearOfPassing: ['2025', '2026', '2027'],
      attemptLimit: 'Seats filled via AEEE 2027 and JEE Main 2027 percentile'
    },
    pattern: {
      mode: 'Computer Based Test (CBT)',
      durationMinutes: 150,
      totalQuestions: 100,
      totalMarks: 300,
      sections: [
        { name: 'Mathematics', questionsCount: 40, marksPerQuestion: 3, negativeMarking: 1, type: 'MCQ' },
        { name: 'Physics', questionsCount: 30, marksPerQuestion: 3, negativeMarking: 1, type: 'MCQ' },
        { name: 'Chemistry', questionsCount: 25, marksPerQuestion: 3, negativeMarking: 1, type: 'MCQ' },
        { name: 'English', questionsCount: 5, marksPerQuestion: 3, negativeMarking: 1, type: 'MCQ' }
      ],
      languages: ['English']
    },
    markingScheme: {
      correct: 3,
      incorrect: -1,
      unattempted: 0,
      rules: '+3 marks for correct response, -1 mark for incorrect response, 0 for unattempted.'
    },
    syllabusSummary: 'Class 11 & 12 syllabus aligned with CBSE/State Boards.',
    counsellingAuthority: 'Amrita Centralized B.Tech Admissions Counselling (CSAP)',
    participatingInstitutesCount: 6,
    officialSources: [
      { title: 'Amrita Admissions Portal', url: 'https://www.amrita.edu/admissions' }
    ],
    lastVerified: '2026-12-06',
    versions: ['AEEE-2027', 'AEEE-2026']
  },
  {
    examId: 'KIITEE-2027',
    name: 'Kalinga Institute of Industrial Technology Entrance Examination',
    hindiName: 'केआईआईटी प्रवेश परीक्षा',
    shortName: 'KIITEE',
    year: '2027',
    level: 'university',
    category: 'entrance-exam',
    status: 'APPLICATION OPEN',
    conductingAuthority: 'KIIT Deemed to be University',
    officialWebsite: 'https://kiitee.kiit.ac.in',
    notification: {
      releaseDate: '2026-10-13',
      applicationStart: '2026-11-10',
      applicationEnd: 'March / April 2027 (Phase 1)',
      admitCardDate: 'Slot booking available',
      examDates: ['Phase 1: Mid-April 2027 (Tentative)', 'Subsequent phases through June 2027'],
      resultDate: 'April / May 2027',
      brochureUrl: 'https://kiitee.kiit.ac.in'
    },
    eligibility: {
      qualifyingExam: '10+2 with Physics, Chemistry and Mathematics',
      mandatorySubjects: ['Physics', 'Chemistry', 'Mathematics'],
      minMarksGeneral: 'At least 60% marks in aggregate in PCM',
      minMarksReserved: '60% marks',
      ageLimit: 'Born on or after July 1, 2006',
      yearOfPassing: ['2025', '2026', '2027'],
      attemptLimit: 'Zero application fee for KIITEE'
    },
    pattern: {
      mode: 'Computer Based Test (CBT)',
      durationMinutes: 180,
      totalQuestions: 120,
      totalMarks: 480,
      sections: [
        { name: 'Physics', questionsCount: 40, marksPerQuestion: 4, negativeMarking: 1, type: 'MCQ' },
        { name: 'Chemistry', questionsCount: 40, marksPerQuestion: 4, negativeMarking: 1, type: 'MCQ' },
        { name: 'Mathematics', questionsCount: 40, marksPerQuestion: 4, negativeMarking: 1, type: 'MCQ' }
      ],
      languages: ['English']
    },
    markingScheme: {
      correct: 4,
      incorrect: -1,
      unattempted: 0,
      rules: '+4 marks for each correct response, -1 mark for each incorrect response.'
    },
    syllabusSummary: 'Class 11 & 12 Physics, Chemistry, and Mathematics CBSE syllabus.',
    counsellingAuthority: 'KIIT Admissions Counselling',
    participatingInstitutesCount: 1,
    officialSources: [
      { title: 'KIITEE Official Portal', url: 'https://kiitee.kiit.ac.in' }
    ],
    lastVerified: '2026-12-06',
    versions: ['KIITEE-2027', 'KIITEE-2026']
  },
  {
    examId: 'UGEE-2027',
    name: 'IIIT Hyderabad Undergraduate Entrance Examination (Dual Degree)',
    hindiName: 'आईआईआईटी हैदराबाद यूजीईई',
    shortName: 'IIIT-H UGEE',
    year: '2027',
    level: 'university',
    category: 'entrance-exam',
    status: 'UPCOMING',
    conductingAuthority: 'International Institute of Information Technology (IIIT Hyderabad)',
    officialWebsite: 'https://ugadmissions.iiit.ac.in',
    notification: {
      releaseDate: '2027-02 (Expected)',
      applicationStart: '2027-02 (Expected)',
      applicationEnd: 'Late March / Early April 2027 (Expected)',
      admitCardDate: '2027-04 (Expected)',
      examDates: ['First half of May 2027 (Expected)'],
      resultDate: 'May / June 2027 (Followed by Interviews)',
      brochureUrl: 'https://ugadmissions.iiit.ac.in'
    },
    eligibility: {
      qualifyingExam: '10+2 or equivalent with Mathematics, Physics and Chemistry',
      mandatorySubjects: ['Mathematics', 'Physics', 'Chemistry'],
      minMarksGeneral: 'Class 12 passed by July 2027',
      minMarksReserved: 'Merit-based without category reservation (separate Diversity/SPEC channels exist)',
      ageLimit: 'No specific upper age limit',
      yearOfPassing: ['2026', '2027'],
      attemptLimit: 'No restriction on attempts'
    },
    pattern: {
      mode: 'Computer Based Test (CBT)',
      durationMinutes: 180,
      totalQuestions: 100,
      totalMarks: 100,
      sections: [
        { name: 'SUPR (Subject Proficiency Test)', questionsCount: 50, marksPerQuestion: 1, negativeMarking: 0.25, type: 'MCQ (60 mins)' },
        { name: 'REAP (Research Aptitude Test)', questionsCount: 50, marksPerQuestion: 1, negativeMarking: 0.25, type: 'MCQ (120 mins)' }
      ],
      languages: ['English']
    },
    markingScheme: {
      correct: 1,
      incorrect: -0.25,
      unattempted: 0,
      rules: 'SUPR acts as a screening test; REAP score shortlists candidates for mandatory online/in-person interview rounds for 5-year Dual Degree (B.Tech + MS by Research) programs.'
    },
    syllabusSummary: 'NCERT Class 11-12 PCM for SUPR; analytical, linguistics, logical, and research reasoning for REAP.',
    counsellingAuthority: 'IIIT Hyderabad Independent Admissions Division',
    participatingInstitutesCount: 1,
    officialSources: [
      { title: 'IIIT-H UG Admissions Portal', url: 'https://ugadmissions.iiit.ac.in' }
    ],
    lastVerified: '2026-12-06',
    versions: ['UGEE-2027']
  }
];
