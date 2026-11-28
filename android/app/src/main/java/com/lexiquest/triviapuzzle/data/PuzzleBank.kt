package com.lexiquest.triviapuzzle.data

import com.lexiquest.triviapuzzle.model.TriviaCategory
import com.lexiquest.triviapuzzle.model.TriviaPuzzle
import java.util.Calendar
import java.util.Locale
import kotlin.random.Random

object PuzzleBank {

    val allPuzzles: List<TriviaPuzzle> = listOf(
        // Science & Nature (8)
        TriviaPuzzle(
            id = "sci_01",
            category = TriviaCategory.SCIENCE,
            clue = "Which ringed planet has the most confirmed moons in our solar system?",
            answer = "SATURN",
            fact = "Saturn boasts over 140 confirmed moons, including hazy Titan and icy Enceladus.",
            difficulty = 1
        ),
        TriviaPuzzle(
            id = "sci_02",
            category = TriviaCategory.SCIENCE,
            clue = "Which precious metal carries the chemical symbol Au on the periodic table?",
            answer = "GOLD",
            fact = "The symbol Au derives from the Latin word 'aurum', meaning shining dawn.",
            difficulty = 1
        ),
        TriviaPuzzle(
            id = "sci_03",
            category = TriviaCategory.SCIENCE,
            clue = "What transparent gas makes up roughly 78% of Earth's atmosphere?",
            answer = "NITROGEN",
            fact = "Nitrogen dilutes oxygen in the air, preventing rapid combustion at Earth's surface.",
            difficulty = 2
        ),
        TriviaPuzzle(
            id = "sci_04",
            category = TriviaCategory.SCIENCE,
            clue = "What is the hardest naturally occurring mineral on the Mohs scale?",
            answer = "DIAMOND",
            fact = "Carbon atoms arranged in a rigid cubic crystal lattice give diamond a Mohs rating of 10.",
            difficulty = 1
        ),
        TriviaPuzzle(
            id = "sci_05",
            category = TriviaCategory.SCIENCE,
            clue = "Which subatomic particle carries no electric charge inside an atomic nucleus?",
            answer = "NEUTRON",
            fact = "Discovered by James Chadwick in 1932, neutrons stabilize nuclei by spacing out protons.",
            difficulty = 2
        ),
        TriviaPuzzle(
            id = "sci_06",
            category = TriviaCategory.SCIENCE,
            clue = "What simple sugar do green plants synthesize using sunlight and carbon dioxide?",
            answer = "GLUCOSE",
            fact = "Chloroplasts build glucose molecules during photosynthesis to fuel plant growth.",
            difficulty = 2
        ),
        TriviaPuzzle(
            id = "sci_07",
            category = TriviaCategory.SCIENCE,
            clue = "What cosmic event occurs when the Moon passes directly between Earth and the Sun?",
            answer = "ECLIPSE",
            fact = "During totality, the Sun's pearly outer corona becomes visible to the naked eye.",
            difficulty = 1
        ),
        TriviaPuzzle(
            id = "sci_08",
            category = TriviaCategory.SCIENCE,
            clue = "What liquid metal is the only metallic element liquid at standard room temperature?",
            answer = "MERCURY",
            fact = "Also called quicksilver, mercury freezes at minus 38.8 degrees Celsius.",
            difficulty = 1
        ),

        // World Geography (8)
        TriviaPuzzle(
            id = "geo_01",
            category = TriviaCategory.GEOGRAPHY,
            clue = "What is the capital city of Iceland, the world's northernmost sovereign capital?",
            answer = "REYKJAVIK",
            fact = "Reykjavik means 'Smoky Bay', named after the steam rising from nearby geothermal springs.",
            difficulty = 2
        ),
        TriviaPuzzle(
            id = "geo_02",
            category = TriviaCategory.GEOGRAPHY,
            clue = "Which South American river discharges more water than any other river on Earth?",
            answer = "AMAZON",
            fact = "The Amazon accounts for roughly one-fifth of all river water entering the world's oceans.",
            difficulty = 1
        ),
        TriviaPuzzle(
            id = "geo_03",
            category = TriviaCategory.GEOGRAPHY,
            clue = "Which narrow strait separates Spain from Morocco at the Mediterranean entrance?",
            answer = "GIBRALTAR",
            fact = "At its narrowest point, the Strait of Gibraltar is only about 14 kilometers wide.",
            difficulty = 2
        ),
        TriviaPuzzle(
            id = "geo_04",
            category = TriviaCategory.GEOGRAPHY,
            clue = "In which Middle Eastern country is the ancient rock-cut city of Petra located?",
            answer = "JORDAN",
            fact = "Carved directly into rose sandstone cliffs by the Nabataeans, Petra dates to 300 BCE.",
            difficulty = 2
        ),
        TriviaPuzzle(
            id = "geo_05",
            category = TriviaCategory.GEOGRAPHY,
            clue = "Which Japanese island is home to Tokyo, Kyoto, and Mount Fuji?",
            answer = "HONSHU",
            fact = "Honshu is Japan's largest and most populous island, stretching over 1,300 kilometers.",
            difficulty = 2
        ),
        TriviaPuzzle(
            id = "geo_06",
            category = TriviaCategory.GEOGRAPHY,
            clue = "Which African desert is the largest hot desert on Earth?",
            answer = "SAHARA",
            fact = "Spanning 11 countries, the Sahara covers roughly 9.2 million square kilometers.",
            difficulty = 1
        ),
        TriviaPuzzle(
            id = "geo_07",
            category = TriviaCategory.GEOGRAPHY,
            clue = "What European capital is divided by the Danube River into Buda and Pest?",
            answer = "BUDAPEST",
            fact = "The historic cities of Buda, Obuda, and Pest united in 1873 to form Hungary's capital.",
            difficulty = 1
        ),
        TriviaPuzzle(
            id = "geo_08",
            category = TriviaCategory.GEOGRAPHY,
            clue = "What is the indigenous name of Australia's famous red sandstone monolith?",
            answer = "ULURU",
            fact = "Uluru rises 348 meters above the surrounding desert plain and shifts color at sunset.",
            difficulty = 2
        ),

        // History & Culture (8)
        TriviaPuzzle(
            id = "his_01",
            category = TriviaCategory.HISTORY,
            clue = "Which ancient stone slab unlocked the translation of Egyptian hieroglyphs?",
            answer = "ROSETTA",
            fact = "Inscribed in 196 BCE in three scripts, the Rosetta Stone enabled Champollion's breakthrough.",
            difficulty = 1
        ),
        TriviaPuzzle(
            id = "his_02",
            category = TriviaCategory.HISTORY,
            clue = "Who invented the movable-type printing press in Europe around 1440?",
            answer = "GUTENBERG",
            fact = "Johannes Gutenberg's press sparked the rapid spread of literacy across Renaissance Europe.",
            difficulty = 2
        ),
        TriviaPuzzle(
            id = "his_03",
            category = TriviaCategory.HISTORY,
            clue = "Which Roman amphitheater could hold over 50,000 spectators for public games?",
            answer = "COLOSSEUM",
            fact = "Completed in 80 CE under Emperor Titus, the Colosseum remains the largest ancient arena.",
            difficulty = 1
        ),
        TriviaPuzzle(
            id = "his_04",
            category = TriviaCategory.HISTORY,
            clue = "Which NASA program first landed astronauts Neil Armstrong and Buzz Aldrin on the Moon?",
            answer = "APOLLO",
            fact = "Apollo 11 touched down on the Sea of Tranquility on July 20, 1969.",
            difficulty = 1
        ),
        TriviaPuzzle(
            id = "his_05",
            category = TriviaCategory.HISTORY,
            clue = "Which ancient Greek philosopher tutored Alexander the Great?",
            answer = "ARISTOTLE",
            fact = "Aristotle founded the Lyceum in Athens and wrote foundational works on logic and biology.",
            difficulty = 2
        ),
        TriviaPuzzle(
            id = "his_06",
            category = TriviaCategory.HISTORY,
            clue = "Which maritime navigation instrument uses a magnetized needle to find north?",
            answer = "COMPASS",
            fact = "First developed in Han-dynasty China, the magnetic compass transformed oceanic trade.",
            difficulty = 1
        ),
        TriviaPuzzle(
            id = "his_07",
            category = TriviaCategory.HISTORY,
            clue = "Which city was buried under volcanic ash by Mount Vesuvius in 79 CE?",
            answer = "POMPEII",
            fact = "Pompeii's ash layer preserved frescoes, bakeries, and streets in remarkable detail.",
            difficulty = 1
        ),
        TriviaPuzzle(
            id = "his_08",
            category = TriviaCategory.HISTORY,
            clue = "What medieval fortified residence served as both royal palace and stronghold?",
            answer = "CASTLE",
            fact = "Stone curtain walls, moats, and concentric battlements evolved across Europe and the Levant.",
            difficulty = 1
        ),

        // Tech & Logic (8)
        TriviaPuzzle(
            id = "tec_01",
            category = TriviaCategory.TECH,
            clue = "Which base-2 numeral system represents all digital data using zeros and ones?",
            answer = "BINARY",
            fact = "Gottfried Leibniz formalized modern binary arithmetic in the 17th century.",
            difficulty = 1
        ),
        TriviaPuzzle(
            id = "tec_02",
            category = TriviaCategory.TECH,
            clue = "What modern JVM language became Google's preferred language for Android apps?",
            answer = "KOTLIN",
            fact = "Created by JetBrains and named after Kotlin Island near St. Petersburg, it launched in 2011.",
            difficulty = 1
        ),
        TriviaPuzzle(
            id = "tec_03",
            category = TriviaCategory.TECH,
            clue = "Which chemical element forms the crystalline wafers used to manufacture microchips?",
            answer = "SILICON",
            fact = "Ultrapure silicon crystals are sliced into wafers and etched with billions of transistors.",
            difficulty = 1
        ),
        TriviaPuzzle(
            id = "tec_04",
            category = TriviaCategory.TECH,
            clue = "What open-source operating system kernel was created by Linus Torvalds in 1991?",
            answer = "LINUX",
            fact = "Android itself runs atop a modified Linux kernel tailored for mobile power management.",
            difficulty = 1
        ),
        TriviaPuzzle(
            id = "tec_05",
            category = TriviaCategory.TECH,
            clue = "What smallest addressable picture element makes up a digital raster image?",
            answer = "PIXEL",
            fact = "Short for 'picture element', modern phone screens pack millions of RGB sub-pixels.",
            difficulty = 1
        ),
        TriviaPuzzle(
            id = "tec_06",
            category = TriviaCategory.TECH,
            clue = "What step-by-step mathematical procedure solves a computation or sorting problem?",
            answer = "ALGORITHM",
            fact = "The word derives from the 9th-century Persian mathematician Muhammad ibn Musa al-Khwarizmi.",
            difficulty = 2
        ),
        TriviaPuzzle(
            id = "tec_07",
            category = TriviaCategory.TECH,
            clue = "Which data structure operates strictly on a Last-In, First-Out principle?",
            answer = "STACK",
            fact = "Call stacks manage active function frames and local variables in nearly every CPU.",
            difficulty = 2
        ),
        TriviaPuzzle(
            id = "tec_08",
            category = TriviaCategory.TECH,
            clue = "What small file stored by a web browser remembers session preferences?",
            answer = "COOKIE",
            fact = "Lou Montulli coined the term 'magic cookie' for web state tokens in 1994.",
            difficulty = 1
        ),

        // Arts & Literature (8)
        TriviaPuzzle(
            id = "art_01",
            category = TriviaCategory.ARTS,
            clue = "Which 14-line poetic form traditionally follows a strict rhyme scheme?",
            answer = "SONNET",
            fact = "Shakespeare wrote 154 sonnets, typically structured in iambic pentameter.",
            difficulty = 2
        ),
        TriviaPuzzle(
            id = "art_02",
            category = TriviaCategory.ARTS,
            clue = "Which Dutch Post-Impressionist painter created 'The Starry Night' in 1889?",
            answer = "VANGOGH",
            fact = "Vincent van Gogh painted swirling nocturnal skies from Saint-Paul-de-Mausole asylum.",
            difficulty = 1
        ),
        TriviaPuzzle(
            id = "art_03",
            category = TriviaCategory.ARTS,
            clue = "Which stringed musical instrument is the smallest and highest-pitched in a string quartet?",
            answer = "VIOLIN",
            fact = "Modern four-string violins emerged in 16th-century northern Italy around Cremona.",
            difficulty = 1
        ),
        TriviaPuzzle(
            id = "art_04",
            category = TriviaCategory.ARTS,
            clue = "Which traditional Japanese poetic form consists of three lines of 5, 7, and 5 syllables?",
            answer = "HAIKU",
            fact = "Classical haiku often include a 'kigo', a seasonal word grounding the poem in nature.",
            difficulty = 1
        ),
        TriviaPuzzle(
            id = "art_05",
            category = TriviaCategory.ARTS,
            clue = "Which Parisian museum houses Leonardo da Vinci's 'Mona Lisa'?",
            answer = "LOUVRE",
            fact = "Originally a medieval fortress, the Louvre opened as a public art museum in 1793.",
            difficulty = 1
        ),
        TriviaPuzzle(
            id = "art_06",
            category = TriviaCategory.ARTS,
            clue = "Who wrote the dystopian classic '1984' and 'Animal Farm'?",
            answer = "ORWELL",
            fact = "George Orwell's real name was Eric Arthur Blair; he coined terms like 'thoughtcrime'.",
            difficulty = 1
        ),
        TriviaPuzzle(
            id = "art_07",
            category = TriviaCategory.ARTS,
            clue = "What technique paints water-based pigments directly onto freshly laid wet plaster?",
            answer = "FRESCO",
            fact = "Michelangelo painted the Sistine Chapel ceiling using the buon fresco method.",
            difficulty = 2
        ),
        TriviaPuzzle(
            id = "art_08",
            category = TriviaCategory.ARTS,
            clue = "Which woodwind instrument uses a double reed and tunes the symphony orchestra?",
            answer = "OBOE",
            fact = "The oboe plays a steady concert A before concerts because its pitch stays remarkably stable.",
            difficulty = 2
        )
    )

    fun getDeck(category: TriviaCategory, limit: Int? = null, random: Random = Random.Default): List<TriviaPuzzle> {
        val filtered = if (category == TriviaCategory.ALL) {
            allPuzzles
        } else {
            allPuzzles.filter { it.category == category }
        }
        val shuffled = filtered.shuffled(random)
        return if (limit != null) shuffled.take(limit) else shuffled
    }

    fun todayKey(calendar: Calendar = Calendar.getInstance()): String {
        val year = calendar.get(Calendar.YEAR)
        val month = calendar.get(Calendar.MONTH) + 1
        val day = calendar.get(Calendar.DAY_OF_MONTH)
        return String.format(Locale.US, "%04d-%02d-%02d", year, month, day)
    }

    fun getDailyPuzzle(calendar: Calendar = Calendar.getInstance()): TriviaPuzzle {
        val seed = calendar.get(Calendar.YEAR) * 1000 + calendar.get(Calendar.DAY_OF_YEAR)
        val index = ((seed % allPuzzles.size) + allPuzzles.size) % allPuzzles.size
        return allPuzzles[index]
    }
}
