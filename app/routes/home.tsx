import type { Route } from "./+types/home";
import { json } from "@remix-run/node";

/* =========================================================
   META
========================================================= */
export function meta({}: Route.MetaArgs) {
  const title = "I Love Vocabulary | Word Lists, Quizzes, Games & Study Tips";
  const description =
    "I Love Vocabulary helps students and word enthusiasts build stronger language skills with curated vocabulary lists, themed word banks, interactive quizzes, word games, study guides, and daily word challenges.";
  const url = "https://ilovevocabulary.com/";

  return [
    { title },
    { name: "description", content: description },
    {
      name: "keywords",
      content: [
        "vocabulary builder",
        "word lists for exams",
        "interactive word games",
        "English vocabulary quizzes",
        "SAT GRE word prep",
        "ESL vocabulary practice",
        "daily word challenges",
        "spelling bee practice",
        "word meaning and synonyms",
        "I Love Vocabulary",
      ].join(", "),
    },
    { name: "robots", content: "index,follow,max-image-preview:large" },
    { property: "og:title", content: title },
    { property: "og:description", content: description },
    { property: "og:type", content: "website" },
    { property: "og:url", content: url },
    { property: "og:image", content: `${url}og-image.jpg` },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: title },
    { name: "twitter:description", content: description },
    { rel: "canonical", href: url },
    { name: "theme-color", content: "#0ea5e9" }, // sky blue accent
  ];
}

/* =========================================================
   LOADER
========================================================= */
export function loader() {
  return json({ nowISO: new Date().toISOString() });
}

/* =========================================================
   UTILS
========================================================= */
const Card = ({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) => (
  <div
    className={`rounded-xl border border-sky-200 bg-white p-6 shadow-sm ${className}`}
  >
    {children}
  </div>
);

/* =========================================================
   PAGE
========================================================= */
export default function Home({ loaderData: { nowISO } }: Route.ComponentProps) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        name: "I Love Vocabulary",
        url: "https://ilovevocabulary.com/",
        description:
          "I Love Vocabulary offers themed word lists, spelling bee practice, daily challenges, quizzes, and study guides to improve language skills.",
      },
      {
        "@type": "FAQPage",
        mainEntity: [
          {
            "@type": "Question",
            name: "Is I Love Vocabulary free?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes. All basic word lists, quizzes, and games are free to use. Premium study packs may be added later.",
            },
          },
          {
            "@type": "Question",
            name: "Who is this site for?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "It’s designed for students preparing for SAT, GRE, TOEFL, ESL learners, spelling bee contestants, and anyone who loves discovering new words.",
            },
          },
          {
            "@type": "Question",
            name: "Does it have word games?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes. You’ll find crossword challenges, word scrambles, flashcards, and daily word quests to make learning fun.",
            },
          },
          {
            "@type": "Question",
            name: "Can I track my progress?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Registered users can save quiz scores, bookmark word lists, and unlock badges as they improve.",
            },
          },
          {
            "@type": "Question",
            name: "Are there printable resources?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes. You can download PDF word banks, themed vocabulary sheets, and printable flashcards for offline practice.",
            },
          },
        ],
      },
    ],
  };

  return (
    <main className="bg-sky-50 text-slate-900">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* TOP BAR */}
      <div className="w-full border-b border-sky-200 bg-sky-50/70">
        <div className="mx-auto max-w-7xl px-4 py-2 text-sm text-sky-700">
          Vocabulary builder hub • Last updated{" "}
          {new Date(nowISO).toLocaleDateString()}
        </div>
      </div>

      {/* HERO */}
      <section className="mx-auto max-w-7xl px-4 py-12">
        <div className="grid gap-8 md:grid-cols-2 md:items-center">
          <div className="space-y-6">
            <h1 className="text-4xl font-extrabold tracking-tight text-sky-900">
              Master Words, Expand Your Vocabulary
            </h1>
            <p className="text-lg text-slate-800 leading-relaxed">
              <strong>I Love Vocabulary</strong> is your go-to resource for
              <strong> curated word lists</strong>,
              <strong> themed quizzes</strong>,<strong> word games</strong>, and{" "}
              <strong> study tips</strong> to boost test prep and everyday
              communication.
            </p>
            <div className="flex flex-wrap gap-3">
              <a
                href="#lists"
                className="rounded-lg border border-sky-300 bg-white px-4 py-2 text-sky-800 shadow-sm hover:bg-sky-100"
              >
                Explore Word Lists
              </a>
              <a
                href="#games"
                className="rounded-lg border border-sky-300 bg-white px-4 py-2 text-sky-800 shadow-sm hover:bg-sky-100"
              >
                Play Games
              </a>
            </div>
          </div>

          <Card>
            <h2 className="text-base font-semibold text-sky-900">Highlights</h2>
            <ul className="mt-3 grid gap-2 text-sm text-slate-800 sm:grid-cols-2">
              <li>📚 SAT & GRE word banks</li>
              <li>🎮 Interactive word games</li>
              <li>📝 Printable flashcards</li>
              <li>🏆 Daily word challenge</li>
            </ul>
          </Card>
        </div>
      </section>

      {/* WORD LISTS */}
      <section
        id="lists"
        className="mx-auto max-w-7xl px-4 py-10 space-y-8 leading-relaxed text-slate-800"
      >
        <h2 className="text-2xl font-bold text-sky-900">Curated Word Lists</h2>
        <p>
          Browse organized <strong>vocabulary lists</strong> by theme: academic
          terms, science words, literature classics, test-prep high frequency
          words, and everyday communication phrases.
        </p>
      </section>

      {/* GAMES */}
      <section
        id="games"
        className="mx-auto max-w-7xl px-4 py-10 space-y-8 leading-relaxed text-slate-800"
      >
        <h2 className="text-2xl font-bold text-sky-900">
          Vocabulary Games & Challenges
        </h2>
        <p>
          Make studying engaging with <strong>word scrambles</strong>,{" "}
          <strong>crosswords</strong>,<strong> flashcards</strong>, and{" "}
          <strong> timed quizzes</strong> that build retention and recall speed.
        </p>
      </section>

      {/* GUIDES */}
      <section
        id="guides"
        className="mx-auto max-w-7xl px-4 py-10 space-y-8 leading-relaxed text-slate-800"
      >
        <h2 className="text-2xl font-bold text-sky-900">
          Study Guides & Exam Prep
        </h2>
        <p>
          Explore effective <strong>vocabulary learning strategies</strong>,
          memory techniques like spaced repetition, mnemonic devices, and tips
          for <strong>spelling bee</strong> and{" "}
          <strong>English proficiency tests</strong>.
        </p>
      </section>

      {/* DAILY HABITS FOR VOCABULARY GROWTH */}
      <section
        id="daily-habits"
        className="mx-auto max-w-7xl px-4 py-10 space-y-8 leading-relaxed text-slate-800"
      >
        <h2 className="text-2xl font-bold text-sky-900">
          Daily Habits to Grow a Powerful Vocabulary
        </h2>
        <p>
          Consistency matters more than cramming when it comes to learning new
          words. Our <strong>daily word challenge</strong> and{" "}
          <strong>spaced-repetition flashcards</strong> help you absorb terms
          gradually and retain them long-term. Spending just 10-15 minutes every
          day on
          <strong>word-of-the-day reviews</strong>,{" "}
          <strong>context-based sentence practice</strong>, and quick quizzes
          can expand your active vocabulary by hundreds of words each month.
        </p>
        <ul className="list-disc list-inside space-y-1">
          <li>
            📅 Schedule a consistent study slot-mornings or commute time works
            best
          </li>
          <li>
            📓 Maintain a personal <strong>vocabulary journal</strong> for daily
            notes
          </li>
          <li>
            🔁 Use our <strong>spaced repetition flashcards</strong> to optimize
            memory retention
          </li>
          <li>✍️ Write one original sentence for every new word you learn</li>
          <li>
            🎧 Listen to podcasts and highlight unfamiliar words to add to your
            list
          </li>
        </ul>
        <p>
          Making vocabulary study a micro-habit removes the stress of
          last-minute exam preparation and keeps learning enjoyable.
        </p>
      </section>

      {/* MNEMONIC DEVICES & MEMORY HACKS */}
      <section
        id="mnemonics"
        className="mx-auto max-w-7xl px-4 py-10 space-y-8 leading-relaxed text-slate-800"
      >
        <h2 className="text-2xl font-bold text-sky-900">
          Mnemonic Devices & Memory Hacks
        </h2>
        <p>
          Mnemonics are proven <strong>memory aids</strong> that connect new
          words to familiar images or stories. Our study guides show how to use:
        </p>
        <ul className="list-disc list-inside space-y-1">
          <li>
            🔑 <strong>Acronyms</strong> to recall groups of related words
          </li>
          <li>
            🎭 <strong>Story-link mnemonics</strong>-build a short narrative
            that uses all your target words
          </li>
          <li>
            🖼️ <strong>Visualization</strong>-picture a vivid scene that
            represents the meaning
          </li>
          <li>
            🎶 <strong>Rhyme-based cues</strong> for spelling tricky terms
          </li>
          <li>
            🧩 <strong>Keyword technique</strong>-link an unfamiliar word to a
            similar-sounding familiar word
          </li>
        </ul>
        <p>
          When you actively create these mental associations, you tap into the
          brain’s natural pattern-recognition, which strengthens long-term
          recall for exams and professional communication.
        </p>
      </section>

      {/* EXAM PREP WORD LISTS */}
      <section
        id="exam-prep"
        className="mx-auto max-w-7xl px-4 py-10 space-y-8 leading-relaxed text-slate-800"
      >
        <h2 className="text-2xl font-bold text-sky-900">
          High-Frequency Exam Vocabulary Lists
        </h2>
        <p>
          Preparing for standardized tests like <strong>SAT</strong>,{" "}
          <strong>GRE</strong>,<strong> TOEFL</strong>, or{" "}
          <strong>IELTS</strong> requires targeted practice. Our{" "}
          <strong>curated exam word banks</strong> prioritize high-frequency
          academic terms, idiomatic phrases, and transition words that commonly
          appear in reading passages and essays.
        </p>
        <ul className="list-disc list-inside space-y-1">
          <li>
            📘 1,000-word <strong>SAT high-frequency list</strong> with
            definitions and sample sentences
          </li>
          <li>
            📗 800-word <strong>GRE advanced vocabulary set</strong> covering
            analytical writing prompts
          </li>
          <li>
            📙 <strong>TOEFL/IELTS academic phrases</strong> for essays and
            speaking responses
          </li>
          <li>
            🎯 <strong>Test-specific flashcards</strong> with synonyms,
            antonyms, and common collocations
          </li>
          <li>
            📝 Printable <strong>word-bank worksheets</strong> for quick offline
            study sessions
          </li>
        </ul>
        <p>
          Mastering these high-yield word families can raise your reading
          comprehension and essay scores significantly.
        </p>
      </section>

      {/* SPELLING BEE & PRONUNCIATION TRAINING */}
      <section
        id="spelling-bee"
        className="mx-auto max-w-7xl px-4 py-10 space-y-8 leading-relaxed text-slate-800"
      >
        <h2 className="text-2xl font-bold text-sky-900">
          Spelling Bee Practice & Pronunciation Drills
        </h2>
        <p>
          Whether you’re training for <strong>school spelling bees</strong> or
          simply want better
          <strong>pronunciation skills</strong>, our tools help you master word
          origins, tricky vowel sounds, and accent-neutral articulation.
        </p>
        <ul className="list-disc list-inside space-y-1">
          <li>
            🔤 Themed <strong>spelling bee word lists</strong> with etymology
            notes
          </li>
          <li>
            🔊 <strong>Audio pronunciation guides</strong> by native speakers
          </li>
          <li>
            🗂️ <strong>IPA (International Phonetic Alphabet)</strong> symbols
            explained for learners
          </li>
          <li>
            🎙️ <strong>Shadow-reading exercises</strong> to match pacing and
            stress patterns
          </li>
          <li>
            🏅 Weekly <strong>mock bee quizzes</strong> with scoring and
            leaderboards
          </li>
        </ul>
        <p>
          Focusing on roots, prefixes, and suffixes also helps learners decode
          unfamiliar words more confidently in future reading.
        </p>
      </section>

      {/* ESL LEARNER SUPPORT */}
      <section
        id="esl-support"
        className="mx-auto max-w-7xl px-4 py-10 space-y-8 leading-relaxed text-slate-800"
      >
        <h2 className="text-2xl font-bold text-sky-900">
          ESL Vocabulary & Everyday Conversation
        </h2>
        <p>
          <strong>English-as-a-Second-Language (ESL)</strong> learners often
          need practical
          <strong>everyday vocabulary</strong> for workplace communication,
          travel, and academic success. Our{" "}
          <strong>graded vocabulary lists</strong> follow CEFR levels (A1-C2)
          and focus on
          <strong>real-life context sentences</strong>.
        </p>
        <ul className="list-disc list-inside space-y-1">
          <li>
            💬 <strong>Essential phrases</strong> for greetings, directions, and
            emergencies
          </li>
          <li>
            📑 <strong>Topic-based word banks</strong> for shopping, healthcare,
            and dining
          </li>
          <li>
            📚 <strong>Academic English lists</strong> for college readiness
          </li>
          <li>
            📝 <strong>Collocation drills</strong> to sound natural in
            conversation
          </li>
          <li>
            🎧 <strong>Audio-visual flashcards</strong> for pronunciation and
            spelling
          </li>
        </ul>
        <p>
          ESL learners can pair these with our quizzes and games to reinforce
          understanding and speak more fluently in daily scenarios.
        </p>
      </section>

      {/* CONTEXTUAL LEARNING & READING */}
      <section
        id="context-learning"
        className="mx-auto max-w-7xl px-4 py-10 space-y-8 leading-relaxed text-slate-800"
      >
        <h2 className="text-2xl font-bold text-sky-900">
          Learn Vocabulary in Context
        </h2>
        <p>
          Research shows that <strong>context-based learning</strong> improves
          retention because the brain remembers meaningful situations better
          than isolated word definitions.
        </p>
        <p>
          Our <strong>context sentence builder</strong> and{" "}
          <strong>short reading passages</strong> show how target words appear
          naturally in news articles, literature excerpts, and dialogues.
        </p>
        <ul className="list-disc list-inside space-y-1">
          <li>
            📖 Weekly <strong>reading comprehension sets</strong> with
            highlighted key words
          </li>
          <li>
            🖊️ <strong>Cloze-test quizzes</strong> to fill blanks using context
            clues
          </li>
          <li>
            🎭 <strong>Role-play scripts</strong> to apply new vocabulary in
            speaking exercises
          </li>
          <li>
            📚 <strong>Literature-based word packs</strong> from Shakespeare to
            modern novels
          </li>
          <li>
            📰 <strong>News-driven vocabulary updates</strong> for current
            affairs language
          </li>
        </ul>
      </section>

      {/* TEACHER & CLASSROOM RESOURCES */}
      <section
        id="teacher-resources"
        className="mx-auto max-w-7xl px-4 py-10 space-y-8 leading-relaxed text-slate-800"
      >
        <h2 className="text-2xl font-bold text-sky-900">
          Teacher Resources & Printable Worksheets
        </h2>
        <p>
          Educators can save prep time with{" "}
          <strong>ready-made vocabulary lesson plans</strong>,
          <strong>printable flashcards</strong>, and{" "}
          <strong>interactive classroom games</strong>. These resources fit
          perfectly into ESL classes, SAT/GRE prep sessions, and after-school
          clubs.
        </p>
        <ul className="list-disc list-inside space-y-1">
          <li>
            📝 <strong>PDF flashcards</strong> for themed word sets
          </li>
          <li>
            📂 <strong>Lesson plan templates</strong> aligned with CEFR and
            Common Core
          </li>
          <li>
            🏫 <strong>Classroom word bingo</strong> and spelling competitions
          </li>
          <li>
            🖥️ <strong>Projector-friendly slides</strong> for group quizzes
          </li>
          <li>
            📊 <strong>Progress charts</strong> for student vocabulary tracking
          </li>
        </ul>
        <p>
          Teachers can also create custom online quizzes to engage students in
          blended learning environments.
        </p>
      </section>

      {/* ADVANCED VOCABULARY STRATEGIES */}
      <section
        id="advanced-strategies"
        className="mx-auto max-w-7xl px-4 py-10 space-y-8 leading-relaxed text-slate-800"
      >
        <h2 className="text-2xl font-bold text-sky-900">
          Advanced Strategies for Building an Elite Vocabulary
        </h2>
        <p>
          Once you’ve mastered the basics, elevate your skills with{" "}
          <strong>morphological analysis</strong>,
          <strong>etymology tracing</strong>, and{" "}
          <strong>active recall drills</strong>. These approaches help you
          decode unfamiliar academic and technical words faster by recognizing
          roots, prefixes, and suffixes.
        </p>
        <ul className="list-disc list-inside space-y-1">
          <li>
            🧬 Break words into <strong>Latin and Greek roots</strong> to
            uncover hidden meanings
          </li>
          <li>
            🔎 Study <strong>prefixes/suffixes</strong> such as “anti-”,
            “bene-”, “-ology”, “-phile”
          </li>
          <li>
            🗂️ Create a <strong>root-based flashcard deck</strong> for
            scientific and medical terms
          </li>
          <li>
            🧠 Apply <strong>active recall</strong>-cover definitions and quiz
            yourself daily
          </li>
          <li>📈 Track progress weekly to identify weaker root families</li>
        </ul>
      </section>

      {/* WORD-OF-THE-DAY & GAMIFICATION */}
      <section
        id="word-of-day"
        className="mx-auto max-w-7xl px-4 py-10 space-y-8 leading-relaxed text-slate-800"
      >
        <h2 className="text-2xl font-bold text-sky-900">
          Word-of-the-Day Challenges & Gamified Learning
        </h2>
        <p>
          Our <strong>Word-of-the-Day widget</strong> introduces fresh terms
          daily with examples and synonyms. Pair it with{" "}
          <strong>gamified streak tracking</strong> to keep motivation high.
          Unlock badges for consecutive days of practice and climb our global
          leaderboard for fun competition.
        </p>
        <ul className="list-disc list-inside space-y-1">
          <li>
            🔥 Maintain <strong>7-day and 30-day learning streaks</strong>
          </li>
          <li>
            🏆 Earn <strong>badge milestones</strong> for every 100 new words
            mastered
          </li>
          <li>
            📊 Join <strong>weekly leaderboard challenges</strong> to compare
            progress
          </li>
          <li>📱 Sync with mobile PWA for on-the-go micro-lessons</li>
          <li>
            🎯 Receive <strong>personalized review quizzes</strong> on recently
            learned words
          </li>
        </ul>
      </section>

      {/* SYNONYMS, ANTONYMS & CONTEXT DRILLS */}
      <section
        id="synonyms-antonyms"
        className="mx-auto max-w-7xl px-4 py-10 space-y-8 leading-relaxed text-slate-800"
      >
        <h2 className="text-2xl font-bold text-sky-900">
          Master Synonyms, Antonyms & Context Usage
        </h2>
        <p>
          Knowing a definition is just the first step-real fluency comes from
          understanding a word’s
          <strong> synonyms</strong>, <strong>antonyms</strong>, and{" "}
          <strong>register (formal vs. informal)</strong>. Our interactive
          drills teach you to choose the right word for essays, reports, and
          everyday conversations.
        </p>
        <ul className="list-disc list-inside space-y-1">
          <li>
            🔄 <strong>Synonym swap exercises</strong> to expand expressive
            range
          </li>
          <li>
            ⚖️ <strong>Antonym match quizzes</strong> to test comprehension
            quickly
          </li>
          <li>
            📝 <strong>Sentence-rewrite tasks</strong> for tone and nuance
            practice
          </li>
          <li>
            💬 <strong>Register comparison</strong> (e.g., “assist” vs. “help”
            vs. “aid”)
          </li>
          <li>
            📚 <strong>Collocation builder</strong> to avoid awkward phrasing
          </li>
        </ul>
      </section>

      {/* IDIOMS & PHRASAL VERBS */}
      <section
        id="idioms-phrasals"
        className="mx-auto max-w-7xl px-4 py-10 space-y-8 leading-relaxed text-slate-800"
      >
        <h2 className="text-2xl font-bold text-sky-900">
          Idioms, Phrasal Verbs & Figurative Expressions
        </h2>
        <p>
          Advanced English learners and test-takers often struggle with{" "}
          <strong>idiomatic phrases</strong> and
          <strong>phrasal verbs</strong>. Our resources group them by
          theme-business English, academic writing, casual conversation-making
          them easier to memorize.
        </p>
        <ul className="list-disc list-inside space-y-1">
          <li>
            💡 <strong>100+ essential idioms</strong> for everyday speech
          </li>
          <li>
            📑 <strong>Phrasal-verb cheat sheets</strong> with meanings and
            usage
          </li>
          <li>
            🗣️ <strong>Dialog-based lessons</strong> to learn expressions in
            context
          </li>
          <li>
            📝 <strong>Fill-in-the-blank exercises</strong> for exam-style
            practice
          </li>
          <li>
            🎧 <strong>Audio dialogues</strong> for pronunciation and rhythm
          </li>
        </ul>
      </section>

      {/* WRITING & ACADEMIC STYLE */}
      <section
        id="writing-style"
        className="mx-auto max-w-7xl px-4 py-10 space-y-8 leading-relaxed text-slate-800"
      >
        <h2 className="text-2xl font-bold text-sky-900">
          Improve Writing & Academic Style
        </h2>
        <p>
          A strong vocabulary improves <strong>essay writing</strong>,{" "}
          <strong>research papers</strong>, and{" "}
          <strong>professional emails</strong>. Our writing-focused modules
          teach you how to use precise, topic-specific words while avoiding
          redundancy and clichés.
        </p>
        <ul className="list-disc list-inside space-y-1">
          <li>
            ✍️ <strong>Transition word banks</strong> for smoother essay flow
          </li>
          <li>
            🔬 <strong>Academic word lists</strong> for research and reports
          </li>
          <li>
            📖 <strong>Paraphrasing practice</strong> to avoid plagiarism
          </li>
          <li>
            📝 <strong>Formal vs. informal tone</strong> drills with example
            sentences
          </li>
          <li>
            📈 <strong>Data-commentary vocabulary</strong> for charts and graphs
          </li>
        </ul>
      </section>

      {/* CAREER-SPECIFIC WORD BANKS */}
      <section
        id="career-vocab"
        className="mx-auto max-w-7xl px-4 py-10 space-y-8 leading-relaxed text-slate-800"
      >
        <h2 className="text-2xl font-bold text-sky-900">
          Career-Focused Vocabulary Banks
        </h2>
        <p>
          Different industries use specialized terminology. Our{" "}
          <strong>career word packs</strong> supply curated terms for job
          interviews, presentations, and workplace communication.
        </p>
        <ul className="list-disc list-inside space-y-1">
          <li>
            💼 <strong>Business & finance vocabulary</strong> for meetings and
            negotiations
          </li>
          <li>
            💻 <strong>Tech & software terms</strong> for resumes and interviews
          </li>
          <li>
            ⚕️ <strong>Medical & healthcare jargon</strong> simplified for ESL
            professionals
          </li>
          <li>
            🧪 <strong>STEM academic words</strong> for lab reports and research
            abstracts
          </li>
          <li>
            🎨 <strong>Creative-arts vocabulary</strong> for portfolios and
            critiques
          </li>
        </ul>
      </section>

      {/* ETYMOLOGY & WORD ORIGINS */}
      <section
        id="etymology"
        className="mx-auto max-w-7xl px-4 py-10 space-y-8 leading-relaxed text-slate-800"
      >
        <h2 className="text-2xl font-bold text-sky-900">
          Explore Word Origins & Etymology
        </h2>
        <p>
          Learning <strong>etymology</strong> uncovers fascinating stories
          behind words and strengthens your understanding of related terms.
          Discover how ancient Greek, Latin, French, and Sanskrit influences
          shaped modern English vocabulary.
        </p>
        <ul className="list-disc list-inside space-y-1">
          <li>📜 Historical timelines of borrowed words</li>
          <li>
            🧩 <strong>Root-family clusters</strong> showing links between
            disciplines
          </li>
          <li>
            🌍 Maps of <strong>word-origin regions</strong> for cultural context
          </li>
          <li>
            🔎 Weekly <strong>etymology spotlight articles</strong>
          </li>
          <li>
            🗂️ Build your own <strong>root-prefix-suffix notebook</strong>
          </li>
        </ul>
      </section>

      {/* QUIZZES & LEADERBOARDS */}
      <section
        id="quizzes-leaderboards"
        className="mx-auto max-w-7xl px-4 py-10 space-y-8 leading-relaxed text-slate-800"
      >
        <h2 className="text-2xl font-bold text-sky-900">
          Interactive Quizzes & Leaderboards
        </h2>
        <p>
          Test your knowledge with <strong>adaptive quizzes</strong> that adjust
          difficulty as you improve. Track progress on a personal dashboard and
          challenge friends on weekly <strong>leaderboards</strong> to keep
          learning exciting.
        </p>
        <ul className="list-disc list-inside space-y-1">
          <li>🎯 Adaptive difficulty modes for all proficiency levels</li>
          <li>🏅 Achievement badges for accuracy milestones</li>
          <li>📈 Performance graphs to visualize improvement</li>
          <li>🤝 Invite-a-friend duels for healthy competition</li>
          <li>📊 End-of-month score reports to review trends</li>
        </ul>
      </section>

      {/* FAQ */}
      <section
        id="faq"
        className="mx-auto max-w-7xl px-4 py-10 leading-relaxed text-slate-800"
      >
        <h2 className="text-2xl font-bold text-sky-900">
          Frequently Asked Questions
        </h2>
        <dl className="mt-6 space-y-6">
          {(jsonLd["@graph"][1].mainEntity as any[]).map((q, i) => (
            <div key={i}>
              <dt className="font-semibold text-sky-900">{q.name}</dt>
              <dd className="mt-1">{q.acceptedAnswer.text}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-sky-200 bg-sky-50/70 py-8 text-center text-sm text-sky-800">
        © {new Date().getFullYear()} I Love Vocabulary • Build a Stronger Word
        Bank Every Day
      </footer>
    </main>
  );
}
