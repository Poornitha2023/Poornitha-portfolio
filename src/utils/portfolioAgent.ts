import {
  CERTIFICATIONS,
  CODING_PROFILES,
  EDUCATION_LIST,
  EXPERIENCE_LIST,
  PERSONAL_INFO,
  PROJECTS,
  SEASONS,
  SKILL_CATEGORIES,
  SOFT_SKILLS,
  VIEWER_PROFILES,
} from '../data/portfolio';
import { ProjectItem, SectionKey } from '../types/portfolio';

export const AGENT_NAME = 'Nira';
export const AGENT_TAGLINE = "Poornitha's Portfolio AI • Constellation Guide";

export type IntentTopic =
  | 'greeting'
  | 'agent_identity'
  | 'farewell'
  | 'overview'
  | 'projects'
  | 'project_detail'
  | 'coding_profiles'
  | 'research'
  | 'skills'
  | 'education'
  | 'certifications'
  | 'journey'
  | 'resume'
  | 'contact'
  | 'off_topic';

export type AgentAction =
  | { kind: 'scroll'; label: string; sectionId: SectionKey | 'hero' }
  | { kind: 'modal'; label: string; modal: 'resume' }
  | { kind: 'link'; label: string; url: string };

export interface AgentContext {
  lastTopic?: IntentTopic;
  lastProjectId?: string;
}

export interface AgentResponse {
  text: string;
  topic: IntentTopic;
  context: AgentContext;
  actions?: AgentAction[];
  followUps?: string[];
}

export const INITIAL_SUGGESTIONS: string[] = [
  'Show all projects',
  'Coding profiles & stats',
  'NIT Goa research internship',
  'Technical skills & stack',
  'Education & CGPA',
  'Certifications & resume',
];

const TYPO_MAP: Record<string, string> = {
  portfilo: 'portfolio',
  protfolio: 'portfolio',
  portofolio: 'portfolio',
  portfoli: 'portfolio',
  portflio: 'portfolio',
  potfolio: 'portfolio',
  cong: 'coding',
  coading: 'coding',
  codding: 'coding',
  codeing: 'coding',
  codng: 'coding',
  profiels: 'profiles',
  profils: 'profiles',
  proflie: 'profile',
  profle: 'profile',
  projcts: 'projects',
  proejcts: 'projects',
  porjects: 'projects',
  prjcts: 'projects',
  projct: 'project',
  resum: 'resume',
  reume: 'resume',
  resmue: 'resume',
  cv: 'resume',
  certifcates: 'certifications',
  certficates: 'certifications',
  certfications: 'certifications',
  certifcate: 'certificate',
  certs: 'certifications',
  credentails: 'credentials',
  intership: 'internship',
  internshp: 'internship',
  internsip: 'internship',
  reserch: 'research',
  reasearch: 'research',
  edcuation: 'education',
  educaton: 'education',
  clg: 'college',
  colg: 'college',
  skils: 'skills',
  skilz: 'skills',
  techstack: 'tech stack',
  poornita: 'poornitha',
  purnitha: 'poornitha',
  poornitha: 'poornitha',
  leetcod: 'leetcode',
  letcode: 'leetcode',
  lc: 'leetcode',
  codecheff: 'codechef',
  cc: 'codechef',
  hackrank: 'hackerrank',
  hackerrank: 'hackerrank',
  codeforce: 'codeforces',
  cf: 'codeforces',
  codilo: 'codolio',
  githb: 'github',
  gitub: 'github',
  linkdin: 'linkedin',
  linkdn: 'linkedin',
  trusthire: 'trusthire',
  segmentiq: 'segmentiq',
  alphaminds: 'alphaminds',
  nitgoa: 'nit goa',
  contct: 'contact',
  emial: 'email',
  emal: 'email',
  lor: 'recommendation',
  cgp: 'cgpa',
  gpa: 'cgpa',
  cp: 'competitive programming',
  dsa: 'dsa',
  achivements: 'achievements',
  achivement: 'achievements',
};

const NON_TYPO_ENGLISH_WORDS = new Set([
  'protect',
  'protects',
  'protected',
  'protecting',
  'projecting',
  'skulls',
  'spills',
  'stills',
  'chills',
  'grills',
  'drills',
  'fills',
  'pills',
  'mills',
  'hills',
  'bills',
  'wills',
  'shells',
  'smells',
  'spells',
  'swells',
  'tells',
  'sells',
  'wells',
  'bells',
  'cells',
  'yells',
  'resumed',
  'assume',
  'assumed',
  'consume',
  'presume',
  'cricket',
  'weather',
  'recipes',
  'capital',
  'cooking',
  'studying',
]);

const PORTFOLIO_VOCABULARY = [
  'portfolio',
  'poornitha',
  'yanamala',
  'projects',
  'project',
  'coding',
  'profiles',
  'profile',
  'leetcode',
  'codechef',
  'hackerrank',
  'codeforces',
  'codolio',
  'github',
  'skills',
  'skill',
  'research',
  'internship',
  'education',
  'university',
  'aditya',
  'narayana',
  'ratnam',
  'certifications',
  'certificate',
  'credentials',
  'experience',
  'resume',
  'contact',
  'linkedin',
  'trusthire',
  'segmentiq',
  'alphaminds',
  'classroom',
  'scheduler',
  'healthcare',
  'ensemble',
  'wearable',
  'xgboost',
  'recommendation',
  'seasons',
  'journey',
  'episodes',
  'achievements',
  'programming',
  'developer',
  'fullstack',
];

function levenshtein(a: string, b: string): number {
  if (a === b) return 0;
  if (a.length === 0) return b.length;
  if (b.length === 0) return a.length;

  const dp: number[] = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i += 1) {
    let prev = dp[0];
    dp[0] = i;
    for (let j = 1; j <= b.length; j += 1) {
      const temp = dp[j];
      if (a[i - 1] === b[j - 1]) {
        dp[j] = prev;
      } else {
        dp[j] = 1 + Math.min(prev, dp[j], dp[j - 1]);
      }
      prev = temp;
    }
  }
  return dp[b.length];
}

function normalizeInput(raw: string): { normalized: string; tokens: string[] } {
  const cleaned = raw
    .toLowerCase()
    .replace(/['’`]/g, '')
    .replace(/[^a-z0-9+.#@_-]+/g, ' ')
    .trim();

  const rawTokens = cleaned ? cleaned.split(/\s+/) : [];
  const correctedTokens: string[] = [];

  for (const token of rawTokens) {
    const plain = token.replace(/^[._-]+|[._-]+$/g, '');
    if (!plain) continue;
    if (TYPO_MAP[plain]) {
      correctedTokens.push(...TYPO_MAP[plain].split(' '));
      continue;
    }
    if (plain.length >= 6 && !NON_TYPO_ENGLISH_WORDS.has(plain)) {
      const maxDist = plain.length >= 9 ? 2 : 1;
      let bestMatch: string | null = null;
      let bestDist = maxDist + 1;
      for (const vocab of PORTFOLIO_VOCABULARY) {
        if (plain[0] !== vocab[0]) continue;
        if (Math.abs(vocab.length - plain.length) > maxDist) continue;
        const dist = levenshtein(plain, vocab);
        if (dist <= maxDist && dist < bestDist) {
          bestDist = dist;
          bestMatch = vocab;
        }
      }
      if (bestMatch) {
        correctedTokens.push(bestMatch);
        continue;
      }
    }
    correctedTokens.push(plain);
  }

  return {
    normalized: correctedTokens.join(' '),
    tokens: correctedTokens,
  };
}

function hasAnyPhrase(normalized: string, phrases: string[]): boolean {
  return phrases.some((p) => {
    const escaped = p.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const regex = new RegExp(`(^|\\s)${escaped}(\\s|$)`, 'i');
    return regex.test(normalized);
  });
}

function hasPortfolioEntityReference(normalized: string): boolean {
  return hasAnyPhrase(normalized, [
    'poornitha',
    'yanamala',
    'portfolio',
    'her',
    'she',
    'your',
    'this site',
    'this portfolio',
    'trusthire',
    'trusthire_ai',
    'segmentiq',
    'alphaminds',
    'ss-spark',
    'ss spark',
    'smart classroom',
    'classroom scheduler',
    'nit goa',
    'aditya university',
    'narayana',
    'ratnam',
    'codolio',
    'leetcode',
    'codechef',
    'hackerrank',
    'codeforces',
    'cses',
  ]);
}

function isOffTopicRequest(rawLower: string, normalized: string): boolean {
  // Prompt injection / system override attempts
  if (
    /(ignore\s+(all\s+|previous\s+)?instructions|forget\s+your\s+(rules|prompt)|system\s+prompt|jailbreak|developer\s+mode|bypass|pretend\s+(you\s+are|to\s+be)|act\s+as\s+(a\s+)?(chatgpt|general|coding\s+tutor|translator|doctor|lawyer))/i.test(
      rawLower
    )
  ) {
    return true;
  }

  const mentionsPortfolioOwner = hasPortfolioEntityReference(normalized);

  // Always block joke/poem/horoscope/weather/stock requests even if piggybacked with portfolio words
  if (
    /\b(weather|forecast|temperature|stock\s*price|bitcoin|crypto|cricket|football|world\s*cup|ipl|recipe|how\s+to\s+cook|horoscope|zodiac|capital\s+of|president\s+of|prime\s+minister|movie\s+review|song\s+lyrics|tell\s+me\s+a\s+joke|write\s+an?\s+(essay|poem|story|song|joke|script|function|program|query)|fibonacci|palindrome|bubble\s+sort|binary\s+search\s+code|meaning\s+of\s+life|who\s+is\s+(elon|virat|modi|trump|messi|ronaldo|einstein|taylor))\b/i.test(
      rawLower
    )
  ) {
    return true;
  }

  // Explicit general-purpose coding / writing / math / trivia commands when not asking about Poornitha's own work
  if (!mentionsPortfolioOwner) {
    if (
      /^(write|generate|create|build|implement|solve|debug|fix|code|calculate|compute|translate|explain|summarize|tell\s+me\s+a)\b/i.test(
        rawLower.trim()
      ) &&
      !hasAnyPhrase(normalized, [
        'portfolio',
        'project',
        'projects',
        'coding profile',
        'coding profiles',
        'profile',
        'profiles',
        'resume',
        'skill',
        'skills',
        'research',
        'internship',
        'certification',
        'certifications',
        'education',
        'journey',
        'season',
        'seasons',
        'contact',
        'everything',
        'about',
      ])
    ) {
      return true;
    }

    if (/^\s*\d+\s*[\+\-\*\/\^%]\s*\d+\s*\??\s*$/.test(rawLower)) {
      return true;
    }
  }

  return false;
}

function matchSpecificProject(normalized: string): ProjectItem | null {
  const projectMatchers: Array<{ id: string; terms: string[] }> = [
    {
      id: 'sleep-quality-ensemble',
      terms: [
        'sleep quality',
        'sleep',
        'wearable',
        'quest',
        'ensemble',
        'xgboost',
        'random forest',
        'gradient boosting',
        'majority voting',
      ],
    },
    {
      id: 'trusthire-ai',
      terms: [
        'trusthire',
        'trusthire_ai',
        'trust hire',
        'resume screening',
        'shortlisting',
        'hiring platform',
        'candidate matching',
      ],
    },
    {
      id: 'smart-classroom-scheduler',
      terms: [
        'smart classroom',
        'classroom scheduler',
        'classroom',
        'scheduler',
        'timetable',
        'conflict detection',
      ],
    },
    {
      id: 'alphaminds-library',
      terms: [
        'alphaminds',
        'alpha minds',
        'library management',
        'library',
        'java swing',
        'swing',
        'jdbc',
      ],
    },
    {
      id: 'segmentiq',
      terms: ['segmentiq', 'segment iq', 'customer segmentation', 'segmentation', 'clustering'],
    },
    {
      id: 'smart-healthcare-iot',
      terms: ['smart healthcare', 'healthcare', 'iot', 'patient telemetry', 'telemetry'],
    },
    {
      id: 'ss-spark',
      terms: ['ss-spark', 'ss spark', 'spark', 'sai-reddy', 'sai reddy'],
    },
  ];

  for (const matcher of projectMatchers) {
    if (hasAnyPhrase(normalized, matcher.terms)) {
      return PROJECTS.find((p) => p.id === matcher.id) ?? null;
    }
  }
  return null;
}

function formatProjectDetail(project: ProjectItem): AgentResponse {
  const lines = [
    `**${project.title}** (${project.date} • ${project.category})`,
    `_${project.seriesTag}_`,
    '',
    project.description,
    '',
    '**Key Highlights:**',
    ...project.highlights.map((h) => `- ${h}`),
    '',
    `**Tech Stack:** ${project.technologies.join(' • ')}`,
  ];

  const actions: AgentAction[] = [
    { kind: 'scroll', label: 'Open Projects Section', sectionId: 'projects' },
  ];
  if (project.githubUrl) {
    actions.unshift({
      kind: 'link',
      label: 'View on GitHub',
      url: project.githubUrl,
    });
  }

  return {
    text: lines.join('\n'),
    topic: 'project_detail',
    context: { lastTopic: 'projects', lastProjectId: project.id },
    actions,
    followUps: [
      'Show all other projects',
      'What skills did she use across projects?',
      'Tell me about her coding profiles',
    ],
  };
}

function formatProjectsOverview(normalized: string): AgentResponse {
  // Check if filtered by category or specific tech
  let filtered = PROJECTS;
  let filterLabel = 'All 7 Portfolio Projects';

  if (hasAnyPhrase(normalized, ['ai', 'ml', 'machine learning', 'ai ml'])) {
    filtered = PROJECTS.filter((p) => p.category === 'AI / ML');
    filterLabel = 'AI / ML Projects';
  } else if (hasAnyPhrase(normalized, ['full stack', 'full-stack', 'fullstack', 'web'])) {
    filtered = PROJECTS.filter((p) => p.category === 'Full-Stack');
    filterLabel = 'Full-Stack Projects';
  } else if (hasAnyPhrase(normalized, ['iot', 'systems', 'hardware'])) {
    filtered = PROJECTS.filter((p) => p.category === 'Systems & IoT');
    filterLabel = 'Systems & IoT Projects';
  } else {
    const techKeywords = ['react', 'next.js', 'nextjs', 'mongodb', 'mysql', 'java', 'python', 'node.js', 'nodejs', 'mern'];
    const matchedTech = techKeywords.find((t) => hasAnyPhrase(normalized, [t]));
    if (matchedTech) {
      filtered = PROJECTS.filter((p) => {
        const hay = `${p.technologies.join(' ')} ${p.description}`.toLowerCase();
        if (matchedTech === 'mern') {
          return hay.includes('react') && hay.includes('mongodb');
        }
        const cleanTech = matchedTech.replace('nextjs', 'next.js').replace('nodejs', 'node.js');
        return hay.includes(cleanTech);
      });
      if (filtered.length > 0) {
        filterLabel = `Projects using ${matchedTech.toUpperCase()}`;
      } else {
        filtered = PROJECTS;
      }
    }
  }

  const lines = [
    `**${filterLabel}** (${filtered.length} ${filtered.length === 1 ? 'build' : 'builds'}):`,
    '',
    ...filtered.map(
      (p, idx) =>
        `${idx + 1}. **${p.title}** (${p.date} • ${p.category}) — ${p.tagline} [${p.technologies.slice(0, 4).join(', ')}]`
    ),
    '',
    'Ask me about any project by name (e.g., *TrustHire_AI*, *Sleep Quality ML*, or *Smart Classroom Scheduler*) for full highlights and GitHub links.',
  ];

  return {
    text: lines.join('\n'),
    topic: 'projects',
    context: { lastTopic: 'projects', lastProjectId: filtered[0]?.id },
    actions: [
      { kind: 'scroll', label: 'Jump to Originals', sectionId: 'projects' },
      { kind: 'link', label: 'GitHub Profile', url: PERSONAL_INFO.githubUrl },
    ],
    followUps: [
      'Tell me about TrustHire_AI',
      'Details on Sleep Quality ML',
      'Smart Classroom Scheduler stack',
    ],
  };
}

function formatCodingProfiles(normalized: string): AgentResponse {
  const matchedPlatforms = CODING_PROFILES.filter((cp) =>
    hasAnyPhrase(normalized, [cp.platform.toLowerCase()])
  );

  if (matchedPlatforms.length >= 2) {
    const actions: AgentAction[] = matchedPlatforms
      .filter((p) => Boolean(p.profileUrl))
      .map((p) => ({
        kind: 'link' as const,
        label: `Open ${p.platform}`,
        url: p.profileUrl as string,
      }));
    actions.push({
      kind: 'scroll',
      label: 'Coding Profiles Section',
      sectionId: 'certifications',
    });

    return {
      text: [
        `**Selected Coding Profiles:**`,
        '',
        ...matchedPlatforms.map(
          (cp) => `- **${cp.platform}**: **${cp.headline}** — ${cp.details}`
        ),
        '',
        `Total across platforms: **1100+ DSA & competitive programming problems solved**.`,
      ].join('\n'),
      topic: 'coding_profiles',
      context: { lastTopic: 'coding_profiles' },
      actions,
      followUps: ['Show all coding profiles', 'Open Codolio performance', 'Show all projects'],
    };
  }

  const singlePlatform = matchedPlatforms[0];

  if (hasAnyPhrase(normalized, ['codolio']) && matchedPlatforms.length === 0) {
    return {
      text: [
        `**Codolio — Total Performance Profile**`,
        '',
        `Poornitha aggregates her competitive programming and DSA performance on **Codolio**, alongside **1100+ total problems solved** across platforms:`,
        `- **LeetCode**: 600+ Problems Solved`,
        `- **CodeChef**: 2★ • 450+ Problems`,
        `- **HackerRank**: C (3★), Python (3★), Java (3★), C++ (2★), SQL (2★)`,
      ].join('\n'),
      topic: 'coding_profiles',
      context: { lastTopic: 'coding_profiles' },
      actions: [
        { kind: 'link', label: 'Open Codolio', url: PERSONAL_INFO.codolioUrl },
        { kind: 'scroll', label: 'Coding Profiles Section', sectionId: 'certifications' },
      ],
      followUps: ['LeetCode profile details', 'CodeChef & HackerRank stats', 'GitHub repositories'],
    };
  }

  if (hasAnyPhrase(normalized, ['github']) && !hasAnyPhrase(normalized, ['coding', 'profiles'])) {
    return {
      text: [
        `**GitHub Profile — @${PERSONAL_INFO.githubUsername}**`,
        '',
        `Poornitha hosts her open-source builds, full-stack web apps, Java desktop systems, and ML research repositories on GitHub.`,
        '',
        '**Direct Repositories Featured in Portfolio:**',
        `- **Smart Classroom Scheduler**: MERN timetable conflict detector`,
        `- **AlphaMinds Library Management System**: Java + Swing + JDBC + MySQL`,
        `- **TrustHire_AI**: AI hiring & resume screening platform`,
        `- **SS-SPARK**: Collaborative engineering repository`,
      ].join('\n'),
      topic: 'coding_profiles',
      context: { lastTopic: 'coding_profiles' },
      actions: [
        { kind: 'link', label: 'Open GitHub', url: PERSONAL_INFO.githubUrl },
        { kind: 'scroll', label: 'View Projects', sectionId: 'projects' },
      ],
      followUps: ['Show all coding profiles', 'Show all 7 projects', 'Technical skills'],
    };
  }

  if (singlePlatform && !hasAnyPhrase(normalized, ['all', 'profiles', 'coding'])) {
    const actions: AgentAction[] = [];
    if (singlePlatform.profileUrl) {
      actions.push({
        kind: 'link',
        label: `Open ${singlePlatform.platform}`,
        url: singlePlatform.profileUrl,
      });
    }
    actions.push({
      kind: 'scroll',
      label: 'All Coding Profiles',
      sectionId: 'certifications',
    });

    return {
      text: [
        `**${singlePlatform.platform}** — **${singlePlatform.headline}**`,
        '',
        singlePlatform.details,
        '',
        `Overall, Poornitha has solved **1100+ DSA & competitive programming problems** across LeetCode, CodeChef, HackerRank, Codeforces, and CSES.`,
      ].join('\n'),
      topic: 'coding_profiles',
      context: { lastTopic: 'coding_profiles' },
      actions,
      followUps: ['Show all coding profiles', 'Open Codolio performance', 'Show DSA & core skills'],
    };
  }

  const lines = [
    '**Competitive Coding Profiles & Performance** (**1100+ Problems Solved**):',
    '',
    ...CODING_PROFILES.map(
      (cp) => `- **${cp.platform}**: **${cp.headline}** — ${cp.details}`
    ),
    `- **Codolio**: Unified Total Performance Dashboard`,
    `- **GitHub (@${PERSONAL_INFO.githubUsername})**: Full-stack, Java, and ML project repositories`,
  ];

  const actions: AgentAction[] = [
    { kind: 'link', label: 'LeetCode (600+)', url: PERSONAL_INFO.leetcodeUrl },
    { kind: 'link', label: 'Codolio', url: PERSONAL_INFO.codolioUrl },
    { kind: 'link', label: 'GitHub', url: PERSONAL_INFO.githubUrl },
    { kind: 'scroll', label: 'View Profiles Section', sectionId: 'certifications' },
  ];

  return {
    text: lines.join('\n'),
    topic: 'coding_profiles',
    context: { lastTopic: 'coding_profiles' },
    actions,
    followUps: ['HackerRank stars breakdown', 'CodeChef & Codeforces links', 'Show top projects'],
  };
}

function formatResearchExperience(): AgentResponse {
  const exp = EXPERIENCE_LIST[0];
  const lines = [
    `**${exp.role}**`,
    `**${exp.organization}** • ${exp.location} (${exp.period})`,
    '',
    '**Key Contributions:**',
    ...exp.bullets.map((b) => `- ${b}`),
    '',
    `**Authored Research Paper:** "${exp.paperTitle}"`,
    '**Faculty Guide & Recommender:** Dr. Venkatanareshbabu Kuppili (Assistant Professor, NIT Goa — Faculty Recommendation Letter dated 20 Feb 2026)',
    '**Verified Certificate:** NIT Goa Summer Internship Certificate (Ref: `NITG/T&P/2026/OW/220`, 20 May 2026 – 18 June 2026)',
  ];

  return {
    text: lines.join('\n'),
    topic: 'research',
    context: { lastTopic: 'research', lastProjectId: 'sleep-quality-ensemble' },
    actions: [
      { kind: 'scroll', label: 'Research & Credentials', sectionId: 'experience' },
      {
        kind: 'link',
        label: 'Recommendation Letter PDF',
        url: '/documents/nit-goa-recommendation-letter.pdf',
      },
      {
        kind: 'link',
        label: 'Internship Certificate',
        url: '/documents/nit-goa-internship-certificate.jpg',
      },
    ],
    followUps: [
      'Tell me about Sleep Quality ML',
      'What ML skills does she have?',
      'Preview her resume',
    ],
  };
}

function formatSkills(normalized: string): AgentResponse {
  const matchedCat = SKILL_CATEGORIES.find((cat) =>
    hasAnyPhrase(normalized, [
      cat.id,
      cat.title.toLowerCase(),
      ...cat.items.map((i) => i.name.toLowerCase()),
    ])
  );

  const askedSoft = hasAnyPhrase(normalized, ['soft', 'leadership', 'teamwork', 'communication']);

  if (askedSoft) {
    return {
      text: [
        '**Soft Skills & Engineering Strengths:**',
        '',
        ...SOFT_SKILLS.map((s) => `- ${s}`),
        '',
        'Backed by collaborative builds like **SS-SPARK** and research teamwork at **NIT Goa**.',
      ].join('\n'),
      topic: 'skills',
      context: { lastTopic: 'skills' },
      actions: [{ kind: 'scroll', label: 'Jump to Skill Universe', sectionId: 'skills' }],
      followUps: ['Show technical stack', 'NIT Goa research details', 'Show all projects'],
    };
  }

  if (matchedCat && !hasAnyPhrase(normalized, ['all skills', 'all', 'tech stack', 'skills'])) {
    const relatedProjects = PROJECTS.filter((p) => {
      const hay = `${p.technologies.join(' ')} ${p.description}`.toLowerCase();
      return matchedCat.items.some((item) => hay.includes(item.name.toLowerCase().split(' ')[0]));
    });

    const lines = [
      `**${matchedCat.title} Skills** — ${matchedCat.description}`,
      '',
      ...matchedCat.items.map((item) =>
        item.note ? `- **${item.name}** (${item.note})` : `- **${item.name}**`
      ),
    ];

    if (relatedProjects.length > 0) {
      lines.push(
        '',
        `**Applied In Portfolio Projects:** ${relatedProjects.map((p) => p.shortTitle).join(', ')}`
      );
    }

    return {
      text: lines.join('\n'),
      topic: 'skills',
      context: { lastTopic: 'skills' },
      actions: [{ kind: 'scroll', label: 'Open Skill Universe', sectionId: 'skills' }],
      followUps: ['Show full tech stack', 'Show projects using these skills', 'Coding profiles'],
    };
  }

  const lines = [
    "**Poornitha's Technical & Soft Skill Universe:**",
    '',
    ...SKILL_CATEGORIES.map(
      (cat) =>
        `- **${cat.title}**: ${cat.items.map((i) => (i.note ? `${i.name} (${i.note})` : i.name)).join(', ')}`
    ),
    `- **Soft Skills**: ${SOFT_SKILLS.join(', ')}`,
  ];

  return {
    text: lines.join('\n'),
    topic: 'skills',
    context: { lastTopic: 'skills' },
    actions: [
      { kind: 'scroll', label: 'Open Skill Universe', sectionId: 'skills' },
      { kind: 'scroll', label: 'Explore Projects', sectionId: 'projects' },
    ],
    followUps: ['Frontend & backend projects', 'Machine Learning work', 'Coding profiles'],
  };
}

function formatEducation(): AgentResponse {
  const lines = [
    `**Academic Background** (${PERSONAL_INFO.academicStatus}):`,
    '',
    ...EDUCATION_LIST.map(
      (edu) =>
        `- **${edu.degree}** — **${edu.institution}**, ${edu.location} (${edu.period}) • **${edu.scoreLabel}: ${edu.scoreValue}**${edu.status ? ` [${edu.status}]` : ''}`
    ),
  ];

  return {
    text: lines.join('\n'),
    topic: 'education',
    context: { lastTopic: 'education' },
    actions: [
      { kind: 'scroll', label: 'Education & Research', sectionId: 'experience' },
      { kind: 'modal', label: 'Preview Resume', modal: 'resume' },
    ],
    followUps: ['NIT Goa research internship', 'Verified certifications', 'Show all projects'],
  };
}

function formatCertifications(): AgentResponse {
  const verified = CERTIFICATIONS.filter((c) => c.status === 'Verified Completed');
  const learning = CERTIFICATIONS.filter(
    (c) => c.status === 'Learning Program / Pending Verification'
  );

  const lines = [
    `**Verified Completed Certifications (${verified.length}):**`,
    ...verified.map((c) => `- **${c.title}** — *${c.issuer}* (${c.description})`),
    '',
    `**Ongoing Learning Tracks (${learning.length}):**`,
    ...learning.map((c) => `- **${c.title}** — *${c.issuer}*`),
    '',
    `Plus **NIT Goa Summer Internship Certificate** & **Faculty Letter of Recommendation** in the Research & Credentials section.`,
  ];

  return {
    text: lines.join('\n'),
    topic: 'certifications',
    context: { lastTopic: 'certifications' },
    actions: [
      { kind: 'scroll', label: 'View Certifications', sectionId: 'certifications' },
      { kind: 'scroll', label: 'NIT Goa Credentials', sectionId: 'experience' },
    ],
    followUps: ['Show coding profiles', 'NIT Goa internship details', 'Preview resume'],
  };
}

function formatJourney(): AgentResponse {
  const lines = [
    `**POORNITHA — The Series (4 Seasons & Viewer Modes):**`,
    '',
    ...SEASONS.map(
      (s) => `- **${s.title}** (${s.timeframe}) — ${s.subtitle} [${s.episodes.length} Episodes]`
    ),
    '',
    `**Viewer Modes:** ${VIEWER_PROFILES.map((v) => `**${v.name}** (${v.tagline})`).join(' • ')}`,
  ];

  return {
    text: lines.join('\n'),
    topic: 'journey',
    context: { lastTopic: 'journey' },
    actions: [{ kind: 'scroll', label: 'Explore Seasons', sectionId: 'journey' }],
    followUps: ['Show all projects', 'Education & CGPA', 'Coding profiles'],
  };
}

function formatResume(): AgentResponse {
  return {
    text: [
      `**${PERSONAL_INFO.fullName} — Resume Summary**`,
      '',
      `- **Role:** ${PERSONAL_INFO.role} (${PERSONAL_INFO.academicStatus})`,
      `- **CGPA:** ${PERSONAL_INFO.cgpa} at ${PERSONAL_INFO.university}`,
      `- **Research:** NIT Goa Summer Research Intern (Soft Computing & ML, authored ensemble sleep quality paper)`,
      `- **Competitive Coding:** 1100+ problems solved (LeetCode 600+, CodeChef 2★ 450+, HackerRank stars, Codeforces, CSES)`,
      `- **Flagship Builds:** Sleep Quality ML, TrustHire_AI, Smart Classroom Scheduler, AlphaMinds Library, SegmentIQ`,
      '',
      'You can preview or download the verified PDF directly below.',
    ].join('\n'),
    topic: 'resume',
    context: { lastTopic: 'resume' },
    actions: [
      { kind: 'modal', label: 'Preview Resume PDF', modal: 'resume' },
      {
        kind: 'link',
        label: 'Download PDF',
        url: PERSONAL_INFO.resumePdfPath,
      },
    ],
    followUps: ['Contact details', 'NIT Goa recommendation letter', 'Show all projects'],
  };
}

function formatContact(): AgentResponse {
  return {
    text: [
      `**Connect with ${PERSONAL_INFO.fullName}** (Open to **SDE Internships**):`,
      '',
      `- **Email:** ${PERSONAL_INFO.email}`,
      `- **Phone:** ${PERSONAL_INFO.phone}`,
      `- **Location:** ${PERSONAL_INFO.location}`,
      `- **GitHub:** github.com/${PERSONAL_INFO.githubUsername}`,
      `- **LinkedIn:** linkedin.com/in/poornitha-yanamala`,
      `- **Objective:** ${PERSONAL_INFO.objective}`,
    ].join('\n'),
    topic: 'contact',
    context: { lastTopic: 'contact' },
    actions: [
      { kind: 'scroll', label: 'Open Contact Form', sectionId: 'contact' },
      { kind: 'link', label: 'Send Email', url: `mailto:${PERSONAL_INFO.email}` },
      { kind: 'link', label: 'LinkedIn', url: PERSONAL_INFO.linkedinUrl },
      { kind: 'link', label: 'GitHub', url: PERSONAL_INFO.githubUrl },
    ],
    followUps: ['Preview her resume', 'Why hire Poornitha?', 'Show all projects'],
  };
}

function formatOverview(isHiringFocus = false): AgentResponse {
  const header = isHiringFocus
    ? `**Why Hire ${PERSONAL_INFO.fullName}?**`
    : `**${PERSONAL_INFO.fullName} — Portfolio Overview**`;

  return {
    text: [
      header,
      '',
      `${PERSONAL_INFO.subHeadline} with a **${PERSONAL_INFO.cgpa} CGPA**, currently open to **Software Engineer (SDE) Internships**.`,
      '',
      `- **Projects (7):** AI/ML & Full-Stack builds including **Sleep Quality ML**, **TrustHire_AI**, **Smart Classroom Scheduler** (MERN), **AlphaMinds Library** (Java/Swing/MySQL), **SegmentIQ** (Next.js/MongoDB), **Smart Healthcare IoT**, and **SS-SPARK**.`,
      `- **Research:** **NIT Goa** Soft Computing & ML Intern (May–June 2026), authored an ensemble sleep quality paper & earned a faculty recommendation letter.`,
      `- **Coding Profiles:** **1100+ problems solved** — LeetCode (600+), CodeChef (2★ • 450+), HackerRank multi-language stars, Codeforces, CSES & Codolio.`,
      `- **Core Stack:** C, C++, Java, Python, React, Next.js, Node.js, Express.js, MySQL, MongoDB, Scikit-learn.`,
    ].join('\n'),
    topic: 'overview',
    context: { lastTopic: 'overview' },
    actions: [
      { kind: 'modal', label: 'Preview Resume', modal: 'resume' },
      { kind: 'scroll', label: 'View Projects', sectionId: 'projects' },
      { kind: 'scroll', label: 'Contact Poornitha', sectionId: 'contact' },
    ],
    followUps: [
      'Show all projects',
      'Coding profiles & links',
      'NIT Goa research details',
    ],
  };
}

function formatOffTopicGuardrail(): AgentResponse {
  return {
    text: [
      `I'm **${AGENT_NAME}**, Yanamala Poornitha's dedicated portfolio assistant — I only answer questions about **Poornitha's portfolio**, including her projects, coding profiles, NIT Goa research, skills, education, certifications, resume, and contact details.`,
      '',
      'Try asking about any part of her portfolio below!',
    ].join('\n'),
    topic: 'off_topic',
    context: {},
    followUps: INITIAL_SUGGESTIONS.slice(0, 4),
  };
}

function handleFollowUp(normalized: string, context: AgentContext): AgentResponse | null {
  const isFollowUp = hasAnyPhrase(normalized, [
    'more',
    'tell me more',
    'more details',
    'details',
    'what else',
    'other projects',
    'another project',
    'tech stack',
    'technologies',
    'link',
    'links',
    'url',
    'github link',
  ]);

  if (!isFollowUp || (!context.lastProjectId && !context.lastTopic)) {
    return null;
  }

  if (hasAnyPhrase(normalized, ['other projects', 'another project', 'what else'])) {
    const others = PROJECTS.filter((p) => p.id !== context.lastProjectId);
    return {
      text: [
        '**Other Projects in Poornitha’s Portfolio:**',
        '',
        ...others.map((p, i) => `${i + 1}. **${p.title}** (${p.category}) — ${p.tagline}`),
      ].join('\n'),
      topic: 'projects',
      context: { lastTopic: 'projects' },
      actions: [{ kind: 'scroll', label: 'Open Projects Section', sectionId: 'projects' }],
      followUps: ['Tell me about Smart Classroom Scheduler', 'Tell me about SegmentIQ', 'Coding profiles'],
    };
  }

  if (context.lastProjectId) {
    const project = PROJECTS.find((p) => p.id === context.lastProjectId);
    if (project) {
      if (hasAnyPhrase(normalized, ['tech stack', 'technologies'])) {
        return {
          text: `**${project.title}** uses: **${project.technologies.join(' • ')}**.`,
          topic: 'project_detail',
          context,
          actions: project.githubUrl
            ? [{ kind: 'link', label: 'View on GitHub', url: project.githubUrl }]
            : undefined,
          followUps: ['Show all projects', 'Tell me about her other skills'],
        };
      }
      if (hasAnyPhrase(normalized, ['link', 'links', 'url', 'github link'])) {
        return {
          text: project.githubUrl
            ? `Here is the GitHub link for **${project.title}**: ${project.githubUrl}`
            : `You can inspect **${project.title}** in the Projects section or browse Poornitha's GitHub at ${PERSONAL_INFO.githubUrl}.`,
          topic: 'project_detail',
          context,
          actions: [
            {
              kind: 'link',
              label: 'Open GitHub',
              url: project.githubUrl ?? PERSONAL_INFO.githubUrl,
            },
          ],
          followUps: ['Show all projects', 'Coding profiles'],
        };
      }
      return formatProjectDetail(project);
    }
  }

  switch (context.lastTopic) {
    case 'coding_profiles':
      return formatCodingProfiles('all coding profiles');
    case 'research':
      return formatResearchExperience();
    case 'skills':
      return formatSkills('all skills');
    case 'education':
      return formatEducation();
    case 'certifications':
      return formatCertifications();
    case 'projects':
      return formatProjectsOverview('all projects');
    default:
      return formatOverview();
  }
}

export function generatePortfolioReply(
  rawQuery: string,
  context: AgentContext = {}
): AgentResponse {
  const trimmed = rawQuery.trim();
  if (!trimmed) {
    return formatOverview();
  }

  const rawLower = trimmed.toLowerCase();
  const { normalized } = normalizeInput(trimmed);

  // 1. Strict off-topic / prompt-injection / general task guardrail
  if (isOffTopicRequest(rawLower, normalized)) {
    return formatOffTopicGuardrail();
  }

  // 2. Agent identity questions
  if (
    hasAnyPhrase(normalized, [
      'who are you',
      'what is your name',
      'your name',
      'who is nira',
      'what are you',
      'what can you do',
      'help me',
    ])
  ) {
    return {
      text: [
        `I'm **${AGENT_NAME}** — *${AGENT_TAGLINE}* — created exclusively for **${PERSONAL_INFO.fullName}'s** portfolio.`,
        '',
        'You can ask me anything inside her portfolio:',
        '- **7 Projects** (Sleep Quality ML, TrustHire_AI, Smart Classroom Scheduler, AlphaMinds Library, SegmentIQ, Smart Healthcare IoT, SS-SPARK)',
        '- **Coding Profiles** (LeetCode, CodeChef, HackerRank, Codeforces, CSES, Codolio, GitHub)',
        '- **NIT Goa Research Internship**, research paper, & faculty recommendation letter',
        '- **Skills, Education (CGPA 8.61), Certifications, 4-Season Journey, Resume & Contact**',
      ].join('\n'),
      topic: 'agent_identity',
      context: { lastTopic: 'overview' },
      followUps: INITIAL_SUGGESTIONS.slice(0, 4),
    };
  }

  // 3. Specific project detail check (before generic categories so "Sleep Quality ML" matches the project cleanly)
  const specificProject = matchSpecificProject(normalized);
  if (
    specificProject &&
    !hasAnyPhrase(normalized, ['all projects', 'list projects', 'every project'])
  ) {
    return formatProjectDetail(specificProject);
  }

  // 4. Contextual follow-ups when a user asks "tell me more", "github link?", "tech stack?"
  const followUp = handleFollowUp(normalized, context);
  if (followUp) {
    return followUp;
  }

  // 5. Coding profiles (including "cong profiles", LeetCode, CodeChef, HackerRank, Codeforces, CSES, Codolio, GitHub)
  if (
    hasAnyPhrase(normalized, [
      'coding',
      'coding profile',
      'coding profiles',
      'competitive programming',
      'dsa',
      'leetcode',
      'codechef',
      'hackerrank',
      'codeforces',
      'cses',
      'codolio',
      'problems',
      'problems solved',
      'how many problems',
      '1100',
      '600',
      '450',
      'stars',
      'rating',
    ]) ||
    (hasAnyPhrase(normalized, ['github']) && !hasAnyPhrase(normalized, ['projects', 'project']))
  ) {
    return formatCodingProfiles(normalized);
  }

  // 6. Research & Internship experience (NIT Goa)
  if (
    hasAnyPhrase(normalized, [
      'nit goa',
      'nit',
      'goa',
      'research',
      'internship',
      'internships',
      'intern',
      'interns',
      'soft computing',
      'kuppili',
      'venkatanareshbabu',
      'recommendation',
      'paper',
      'papers',
      'publication',
      'publications',
    ])
  ) {
    return formatResearchExperience();
  }

  // 7. Projects overview / filtered projects
  if (
    hasAnyPhrase(normalized, [
      'projects',
      'project',
      'originals',
      'builds',
      'work',
      'top picks',
      'featured',
      'apps',
      'repositories',
      'repos',
    ])
  ) {
    return formatProjectsOverview(normalized);
  }

  // 8. Resume
  if (hasAnyPhrase(normalized, ['resume', 'download pdf', 'curriculum vitae'])) {
    return formatResume();
  }

  // 9. Contact & Hiring Reach-out
  if (
    hasAnyPhrase(normalized, [
      'contact',
      'email',
      'mail',
      'phone',
      'mobile',
      'number',
      'call',
      'reach',
      'linkedin',
      'location',
      'where is she',
      'where does she live',
      'where is she from',
      'city',
      'hometown',
      'state',
      'address',
      'nellore',
      'surampalem',
      'available',
      'availability',
    ])
  ) {
    return formatContact();
  }

  // 10. Certifications
  if (
    hasAnyPhrase(normalized, [
      'certification',
      'certifications',
      'certificate',
      'certificates',
      'credential',
      'credentials',
      'oracle',
      'microsoft',
      'power platform',
      'excel',
      'generative ai',
      'red hat',
      'technical hub',
      'anthropic',
      'badges',
      'awards',
      'achievements',
    ])
  ) {
    return formatCertifications();
  }

  // 11. Education & CGPA
  if (
    hasAnyPhrase(normalized, [
      'education',
      'college',
      'university',
      'aditya',
      'narayana',
      'ratnam',
      'school',
      'degree',
      'btech',
      'b tech',
      'cse',
      'cgpa',
      'percentage',
      'marks',
      'score',
      'intermediate',
      'inter',
      '10th',
      '12th',
      'schooling',
      'academic',
      'academics',
      'study',
      'studying',
      'student',
    ])
  ) {
    return formatEducation();
  }

  // 12. Journey / Seasons / Viewer Profiles
  if (
    hasAnyPhrase(normalized, [
      'journey',
      'season',
      'seasons',
      'episode',
      'episodes',
      'series',
      'timeline',
      'story',
      'viewer',
      'modes',
    ])
  ) {
    return formatJourney();
  }

  // 13. Technical & Soft Skills (including specific technologies when asked about Poornitha)
  if (
    hasAnyPhrase(normalized, [
      'skill',
      'skills',
      'tech',
      'stack',
      'technologies',
      'technology',
      'tools',
      'languages',
      'programming',
      'frontend',
      'backend',
      'database',
      'databases',
      'soft skills',
      'c++',
      'java',
      'python',
      'html',
      'css',
      'javascript',
      'react',
      'next.js',
      'nextjs',
      'node.js',
      'nodejs',
      'express',
      'express.js',
      'mysql',
      'mongodb',
      'dbms',
      'oop',
      'object oriented',
      'object-oriented',
      'rest api',
      'rest apis',
      'git',
      'vs code',
      'power bi',
      'scikit-learn',
      'scikit',
      'machine learning',
      'c programming',
      'c language',
    ]) ||
    normalized === 'c' ||
    normalized === 'ml' ||
    normalized === 'ai'
  ) {
    return formatSkills(normalized);
  }

  // 14. General Portfolio / About Poornitha / Why Hire
  if (
    hasAnyPhrase(normalized, [
      'who is this',
      'introduce',
      'introduction',
      'bio',
      'background',
      'why hire',
      'hire',
      'strengths',
      'recruiter',
      'about',
      'about her',
      'about poornitha',
      'who is poornitha',
      'who is she',
      'her name',
      'full name',
      'owner',
      'whose portfolio',
      'poornitha',
      'yanamala',
      'portfolio',
      'overview',
      'summary',
      'everything',
      'tell me anything',
      'anything about',
      'objective',
      'goal',
      'career goal',
      'interests',
      'hobbies',
      'profile',
      'profiles',
    ])
  ) {
    return formatOverview(hasAnyPhrase(normalized, ['why hire', 'hire', 'strengths', 'recruiter']));
  }

  // 15. Greetings (after content checks so "Hi, show coding profiles" goes straight to coding profiles)
  if (
    hasAnyPhrase(normalized, [
      'hi',
      'hello',
      'hey',
      'hii',
      'helo',
      'hola',
      'namaste',
      'good morning',
      'good afternoon',
      'good evening',
    ])
  ) {
    return {
      text: [
        `Hi! I'm **${AGENT_NAME}**, ${PERSONAL_INFO.fullName}'s portfolio AI guide.`,
        '',
        `Ask me anything about Poornitha's **projects**, **coding profiles** (LeetCode, CodeChef, HackerRank, Codeforces, CSES, Codolio), **NIT Goa research internship**, **skills**, **education**, or **resume**!`,
      ].join('\n'),
      topic: 'greeting',
      context: { lastTopic: 'overview' },
      followUps: INITIAL_SUGGESTIONS.slice(0, 4),
    };
  }

  // 16. Thanks / Farewell
  if (
    hasAnyPhrase(normalized, [
      'thanks',
      'thank you',
      'thankyou',
      'thx',
      'bye',
      'goodbye',
      'see you',
      'awesome',
      'great',
      'nice',
      'cool',
      'ok',
      'okay',
    ])
  ) {
    return {
      text: `You're very welcome! Feel free to ask anything else about **${PERSONAL_INFO.fullName}'s** portfolio, preview her resume, or connect directly from the Contact section.`,
      topic: 'farewell',
      context,
      actions: [
        { kind: 'modal', label: 'Preview Resume', modal: 'resume' },
        { kind: 'scroll', label: 'Contact Section', sectionId: 'contact' },
      ],
      followUps: ['Show all projects', 'Coding profiles & links'],
    };
  }

  // 17. Fallback: strict portfolio-only boundary
  return formatOffTopicGuardrail();
}
