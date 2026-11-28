export type TriviaCategory =
  | 'ALL'
  | 'SCIENCE'
  | 'GEOGRAPHY'
  | 'HISTORY'
  | 'TECH'
  | 'ARTS';

export const CATEGORY_LABELS: Record<TriviaCategory, string> = {
  ALL: 'All Topics',
  SCIENCE: 'Science & Nature',
  GEOGRAPHY: 'World Geography',
  HISTORY: 'History & Culture',
  TECH: 'Tech & Logic',
  ARTS: 'Arts & Literature',
};

export type GameMode = 'CLASSIC' | 'SURVIVAL' | 'DAILY';

export interface TriviaPuzzle {
  id: string;
  category: Exclude<TriviaCategory, 'ALL'>;
  clue: string;
  answer: string;
  fact: string;
  difficulty: 1 | 2 | 3;
}

export interface LetterTile {
  id: number;
  letter: string;
  isEliminated: boolean;
}

export interface AnswerSlot {
  index: number;
  tile: LetterTile | null;
  isLockedHint: boolean;
}

export interface PlayerStats {
  highScore: number;
  bestStreak: number;
  totalSolved: number;
  gamesPlayed: number;
  lastDailyDate: string;
  dailySolvedCount: number;
  soundEnabled: boolean;
}

export const PUZZLE_BANK: TriviaPuzzle[] = [
  // Science & Nature
  {
    id: 'sci_01',
    category: 'SCIENCE',
    clue: 'Which ringed planet has the most confirmed moons in our solar system?',
    answer: 'SATURN',
    fact: 'Saturn boasts over 140 confirmed moons, including hazy Titan and icy Enceladus.',
    difficulty: 1,
  },
  {
    id: 'sci_02',
    category: 'SCIENCE',
    clue: 'Which precious metal carries the chemical symbol Au on the periodic table?',
    answer: 'GOLD',
    fact: "The symbol Au derives from the Latin word 'aurum', meaning shining dawn.",
    difficulty: 1,
  },
  {
    id: 'sci_03',
    category: 'SCIENCE',
    clue: "What transparent gas makes up roughly 78% of Earth's atmosphere?",
    answer: 'NITROGEN',
    fact: "Nitrogen dilutes oxygen in the air, preventing rapid combustion at Earth's surface.",
    difficulty: 2,
  },
  {
    id: 'sci_04',
    category: 'SCIENCE',
    clue: 'What is the hardest naturally occurring mineral on the Mohs scale?',
    answer: 'DIAMOND',
    fact: 'Carbon atoms arranged in a rigid cubic crystal lattice give diamond a Mohs rating of 10.',
    difficulty: 1,
  },
  {
    id: 'sci_05',
    category: 'SCIENCE',
    clue: 'Which subatomic particle carries no electric charge inside an atomic nucleus?',
    answer: 'NEUTRON',
    fact: 'Discovered by James Chadwick in 1932, neutrons stabilize nuclei by spacing out protons.',
    difficulty: 2,
  },
  {
    id: 'sci_06',
    category: 'SCIENCE',
    clue: 'What simple sugar do green plants synthesize using sunlight and carbon dioxide?',
    answer: 'GLUCOSE',
    fact: 'Chloroplasts build glucose molecules during photosynthesis to fuel plant growth.',
    difficulty: 2,
  },
  {
    id: 'sci_07',
    category: 'SCIENCE',
    clue: 'What cosmic event occurs when the Moon passes directly between Earth and the Sun?',
    answer: 'ECLIPSE',
    fact: "During totality, the Sun's pearly outer corona becomes visible to the naked eye.",
    difficulty: 1,
  },
  {
    id: 'sci_08',
    category: 'SCIENCE',
    clue: 'What liquid metal is the only metallic element liquid at standard room temperature?',
    answer: 'MERCURY',
    fact: 'Also called quicksilver, mercury freezes at minus 38.8 degrees Celsius.',
    difficulty: 1,
  },

  // World Geography
  {
    id: 'geo_01',
    category: 'GEOGRAPHY',
    clue: "What is the capital city of Iceland, the world's northernmost sovereign capital?",
    answer: 'REYKJAVIK',
    fact: "Reykjavik means 'Smoky Bay', named after the steam rising from nearby geothermal springs.",
    difficulty: 2,
  },
  {
    id: 'geo_02',
    category: 'GEOGRAPHY',
    clue: 'Which South American river discharges more water than any other river on Earth?',
    answer: 'AMAZON',
    fact: "The Amazon accounts for roughly one-fifth of all river water entering the world's oceans.",
    difficulty: 1,
  },
  {
    id: 'geo_03',
    category: 'GEOGRAPHY',
    clue: 'Which narrow strait separates Spain from Morocco at the Mediterranean entrance?',
    answer: 'GIBRALTAR',
    fact: 'At its narrowest point, the Strait of Gibraltar is only about 14 kilometers wide.',
    difficulty: 2,
  },
  {
    id: 'geo_04',
    category: 'GEOGRAPHY',
    clue: 'In which Middle Eastern country is the ancient rock-cut city of Petra located?',
    answer: 'JORDAN',
    fact: 'Carved directly into rose sandstone cliffs by the Nabataeans, Petra dates to 300 BCE.',
    difficulty: 2,
  },
  {
    id: 'geo_05',
    category: 'GEOGRAPHY',
    clue: 'Which Japanese island is home to Tokyo, Kyoto, and Mount Fuji?',
    answer: 'HONSHU',
    fact: "Honshu is Japan's largest and most populous island, stretching over 1,300 kilometers.",
    difficulty: 2,
  },
  {
    id: 'geo_06',
    category: 'GEOGRAPHY',
    clue: 'Which African desert is the largest hot desert on Earth?',
    answer: 'SAHARA',
    fact: 'Spanning 11 countries, the Sahara covers roughly 9.2 million square kilometers.',
    difficulty: 1,
  },
  {
    id: 'geo_07',
    category: 'GEOGRAPHY',
    clue: 'What European capital is divided by the Danube River into Buda and Pest?',
    answer: 'BUDAPEST',
    fact: "The historic cities of Buda, Obuda, and Pest united in 1873 to form Hungary's capital.",
    difficulty: 1,
  },
  {
    id: 'geo_08',
    category: 'GEOGRAPHY',
    clue: "What is the indigenous name of Australia's famous red sandstone monolith?",
    answer: 'ULURU',
    fact: 'Uluru rises 348 meters above the surrounding desert plain and shifts color at sunset.',
    difficulty: 2,
  },

  // History & Culture
  {
    id: 'his_01',
    category: 'HISTORY',
    clue: 'Which ancient stone slab unlocked the translation of Egyptian hieroglyphs?',
    answer: 'ROSETTA',
    fact: "Inscribed in 196 BCE in three scripts, the Rosetta Stone enabled Champollion's breakthrough.",
    difficulty: 1,
  },
  {
    id: 'his_02',
    category: 'HISTORY',
    clue: 'Who invented the movable-type printing press in Europe around 1440?',
    answer: 'GUTENBERG',
    fact: "Johannes Gutenberg's press sparked the rapid spread of literacy across Renaissance Europe.",
    difficulty: 2,
  },
  {
    id: 'his_03',
    category: 'HISTORY',
    clue: 'Which Roman amphitheater could hold over 50,000 spectators for public games?',
    answer: 'COLOSSEUM',
    fact: 'Completed in 80 CE under Emperor Titus, the Colosseum remains the largest ancient arena.',
    difficulty: 1,
  },
  {
    id: 'his_04',
    category: 'HISTORY',
    clue: 'Which NASA program first landed astronauts Neil Armstrong and Buzz Aldrin on the Moon?',
    answer: 'APOLLO',
    fact: 'Apollo 11 touched down on the Sea of Tranquility on July 20, 1969.',
    difficulty: 1,
  },
  {
    id: 'his_05',
    category: 'HISTORY',
    clue: 'Which ancient Greek philosopher tutored Alexander the Great?',
    answer: 'ARISTOTLE',
    fact: 'Aristotle founded the Lyceum in Athens and wrote foundational works on logic and biology.',
    difficulty: 2,
  },
  {
    id: 'his_06',
    category: 'HISTORY',
    clue: 'Which maritime navigation instrument uses a magnetized needle to find north?',
    answer: 'COMPASS',
    fact: 'First developed in Han-dynasty China, the magnetic compass transformed oceanic trade.',
    difficulty: 1,
  },
  {
    id: 'his_07',
    category: 'HISTORY',
    clue: 'Which city was buried under volcanic ash by Mount Vesuvius in 79 CE?',
    answer: 'POMPEII',
    fact: "Pompeii's ash layer preserved frescoes, bakeries, and streets in remarkable detail.",
    difficulty: 1,
  },
  {
    id: 'his_08',
    category: 'HISTORY',
    clue: 'What medieval fortified residence served as both royal palace and stronghold?',
    answer: 'CASTLE',
    fact: 'Stone curtain walls, moats, and concentric battlements evolved across Europe and the Levant.',
    difficulty: 1,
  },

  // Tech & Logic
  {
    id: 'tec_01',
    category: 'TECH',
    clue: 'Which base-2 numeral system represents all digital data using zeros and ones?',
    answer: 'BINARY',
    fact: 'Gottfried Leibniz formalized modern binary arithmetic in the 17th century.',
    difficulty: 1,
  },
  {
    id: 'tec_02',
    category: 'TECH',
    clue: "What modern JVM language became Google's preferred language for Android apps?",
    answer: 'KOTLIN',
    fact: 'Created by JetBrains and named after Kotlin Island near St. Petersburg, it launched in 2011.',
    difficulty: 1,
  },
  {
    id: 'tec_03',
    category: 'TECH',
    clue: 'Which chemical element forms the crystalline wafers used to manufacture microchips?',
    answer: 'SILICON',
    fact: 'Ultrapure silicon crystals are sliced into wafers and etched with billions of transistors.',
    difficulty: 1,
  },
  {
    id: 'tec_04',
    category: 'TECH',
    clue: 'What open-source operating system kernel was created by Linus Torvalds in 1991?',
    answer: 'LINUX',
    fact: 'Android itself runs atop a modified Linux kernel tailored for mobile power management.',
    difficulty: 1,
  },
  {
    id: 'tec_05',
    category: 'TECH',
    clue: 'What smallest addressable picture element makes up a digital raster image?',
    answer: 'PIXEL',
    fact: "Short for 'picture element', modern phone screens pack millions of RGB sub-pixels.",
    difficulty: 1,
  },
  {
    id: 'tec_06',
    category: 'TECH',
    clue: 'What step-by-step mathematical procedure solves a computation or sorting problem?',
    answer: 'ALGORITHM',
    fact: 'The word derives from the 9th-century Persian mathematician Muhammad ibn Musa al-Khwarizmi.',
    difficulty: 2,
  },
  {
    id: 'tec_07',
    category: 'TECH',
    clue: 'Which data structure operates strictly on a Last-In, First-Out principle?',
    answer: 'STACK',
    fact: 'Call stacks manage active function frames and local variables in nearly every CPU.',
    difficulty: 2,
  },
  {
    id: 'tec_08',
    category: 'TECH',
    clue: 'What small file stored by a web browser remembers session preferences?',
    answer: 'COOKIE',
    fact: "Lou Montulli coined the term 'magic cookie' for web state tokens in 1994.",
    difficulty: 1,
  },

  // Arts & Literature
  {
    id: 'art_01',
    category: 'ARTS',
    clue: 'Which 14-line poetic form traditionally follows a strict rhyme scheme?',
    answer: 'SONNET',
    fact: 'Shakespeare wrote 154 sonnets, typically structured in iambic pentameter.',
    difficulty: 2,
  },
  {
    id: 'art_02',
    category: 'ARTS',
    clue: "Which Dutch Post-Impressionist painter created 'The Starry Night' in 1889?",
    answer: 'VANGOGH',
    fact: 'Vincent van Gogh painted swirling nocturnal skies from Saint-Paul-de-Mausole asylum.',
    difficulty: 1,
  },
  {
    id: 'art_03',
    category: 'ARTS',
    clue: 'Which stringed musical instrument is the smallest and highest-pitched in a string quartet?',
    answer: 'VIOLIN',
    fact: 'Modern four-string violins emerged in 16th-century northern Italy around Cremona.',
    difficulty: 1,
  },
  {
    id: 'art_04',
    category: 'ARTS',
    clue: 'Which traditional Japanese poetic form consists of three lines of 5, 7, and 5 syllables?',
    answer: 'HAIKU',
    fact: "Classical haiku often include a 'kigo', a seasonal word grounding the poem in nature.",
    difficulty: 1,
  },
  {
    id: 'art_05',
    category: 'ARTS',
    clue: "Which Parisian museum houses Leonardo da Vinci's 'Mona Lisa'?",
    answer: 'LOUVRE',
    fact: 'Originally a medieval fortress, the Louvre opened as a public art museum in 1793.',
    difficulty: 1,
  },
  {
    id: 'art_06',
    category: 'ARTS',
    clue: "Who wrote the dystopian classic '1984' and 'Animal Farm'?",
    answer: 'ORWELL',
    fact: "George Orwell's real name was Eric Arthur Blair; he coined terms like 'thoughtcrime'.",
    difficulty: 1,
  },
  {
    id: 'art_07',
    category: 'ARTS',
    clue: 'What technique paints water-based pigments directly onto freshly laid wet plaster?',
    answer: 'FRESCO',
    fact: 'Michelangelo painted the Sistine Chapel ceiling using the buon fresco method.',
    difficulty: 2,
  },
  {
    id: 'art_08',
    category: 'ARTS',
    clue: 'Which woodwind instrument uses a double reed and tunes the symphony orchestra?',
    answer: 'OBOE',
    fact: 'The oboe plays a steady concert A before concerts because its pitch stays remarkably stable.',
    difficulty: 2,
  },
];

export function getTodayKey(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function getDailyPuzzle(): TriviaPuzzle {
  const now = new Date();
  const start = new Date(now.getFullYear(), 0, 0);
  const diff = now.getTime() - start.getTime();
  const dayOfYear = Math.floor(diff / 86400000);
  const seed = now.getFullYear() * 1000 + dayOfYear;
  const idx = ((seed % PUZZLE_BANK.length) + PUZZLE_BANK.length) % PUZZLE_BANK.length;
  return PUZZLE_BANK[idx];
}

export function shuffleArray<T>(items: T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function getDeck(category: TriviaCategory, limit?: number): TriviaPuzzle[] {
  const filtered =
    category === 'ALL'
      ? PUZZLE_BANK
      : PUZZLE_BANK.filter((p) => p.category === category);
  const shuffled = shuffleArray(filtered);
  return limit ? shuffled.slice(0, limit) : shuffled;
}

export function buildBoardForPuzzle(puzzle: TriviaPuzzle): {
  tiles: LetterTile[];
  slots: AnswerSlot[];
} {
  const chars = puzzle.answer.split('');
  const decoyCount = chars.length <= 5 ? 4 : chars.length <= 7 ? 4 : 3;
  const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  const decoys = Array.from({ length: decoyCount }, () => {
    return alphabet[Math.floor(Math.random() * alphabet.length)];
  });
  const combined = shuffleArray([...chars, ...decoys]);
  const tiles: LetterTile[] = combined.map((letter, id) => ({
    id,
    letter,
    isEliminated: false,
  }));
  const slots: AnswerSlot[] = chars.map((_, index) => ({
    index,
    tile: null,
    isLockedHint: false,
  }));
  return { tiles, slots };
}

let audioCtx: AudioContext | null = null;

export function playFeedbackTone(kind: 'tap' | 'correct' | 'wrong', enabled: boolean): void {
  if (!enabled || typeof window === 'undefined') return;
  try {
    const AudioContextCtor =
      window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioContextCtor) return;
    if (!audioCtx) {
      audioCtx = new AudioContextCtor();
    }
    if (audioCtx.state === 'suspended') {
      audioCtx.resume().catch(() => {});
    }
    const now = audioCtx.currentTime;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.connect(gain);
    gain.connect(audioCtx.destination);

    if (kind === 'tap') {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(520, now);
      gain.gain.setValueAtTime(0.05, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.055);
      osc.start(now);
      osc.stop(now + 0.06);
    } else if (kind === 'correct') {
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(523.25, now);
      osc.frequency.setValueAtTime(659.25, now + 0.08);
      osc.frequency.setValueAtTime(783.99, now + 0.16);
      gain.gain.setValueAtTime(0.08, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.32);
      osc.start(now);
      osc.stop(now + 0.34);
    } else {
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(220, now);
      osc.frequency.setValueAtTime(175, now + 0.1);
      gain.gain.setValueAtTime(0.05, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.22);
      osc.start(now);
      osc.stop(now + 0.24);
    }
  } catch {
    // Ignore audio errors on restricted devices
  }
}
