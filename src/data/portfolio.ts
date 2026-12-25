/**
 * ---------------------------------------------------------------------------
 * PORTFOLIO CONTENT — single source of truth.
 * ---------------------------------------------------------------------------
 *
 * Every piece of copy, every link and every asset path on the site lives in
 * this file. Components never hard-code portfolio information.
 *
 * Placeholder conventions (search the repo for `TODO(PORTFOLIO)`):
 *
 *   - Links that have not been provided use `PENDING` ("#").
 *     They render as dashed TODO markers in draft mode and are hidden in
 *     production (see `src/lib/site.ts`).
 *   - Values that are unknown are `null`, or an empty array.
 *   - Entries that are not real yet are flagged with `placeholder: true`.
 *   - Media paths point at files that may not exist yet. `<ProjectMedia />`
 *     checks the file at build time and renders a placeholder panel when it
 *     is missing — drop the file into /public and it appears automatically.
 *
 * NEVER replace a TODO with a guessed value. Only add verified information.
 */

/** Marker for a link that has not been provided yet. */
export const PENDING = "#";

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

export interface LinkItem {
  label: string;
  href: string;
  /** Opens in a new tab and shows an outbound arrow. */
  external?: boolean;
  /** Reason shown in draft mode when `href` is still PENDING. */
  todo?: string;
}

export interface Personal {
  name: string;
  title: string;
  affiliation: string;
  intro: string;
  /** Short status line shown in the intro. `null` hides it. */
  availability: string | null;
  location: string | null;
  /** IANA time zone for the live "Local time" clock. `null` hides it. */
  timezone: string | null;
  /** Short label shown after the clock, e.g. "ET". */
  timezoneLabel: string;
  email: string | null;
  /** Path under /public. Missing file → link hidden in production. */
  resumePath: string;
  /** Path under /public. Hero never shows a photo unless this file exists. */
  headshotPath: string | null;
}

export interface Education {
  field: string;
  institution: string;
  start: string;
  end: string;
  /** Qualifier for the end date, e.g. "Expected". */
  endNote?: string;
  /** Optional small supporting lines (coursework, honors…). Verified only. */
  details: string[];
  /** Institution website. */
  href?: string;
  /** Small icon shown before the institution name (path under /public). */
  logo?: string;
}

export interface Experience {
  organization: string;
  position: string;
  date: string;
  location: string | null;
  description: string;
  /** Path under /public, e.g. "/logos/company.svg". Optional. */
  logo?: string;
  href?: string;
  /** Placeholder entries render only in draft mode. */
  placeholder?: boolean;
}

export type MediaFrame = "wide" | "desktop" | "phone" | "photo" | "tall";

export interface MediaAsset {
  /** Path under /public. Images (.png/.jpg/.webp/.avif) or video (.mp4/.webm). */
  src: string;
  /** Heading shown on the placeholder panel. */
  label: string;
  /** Alt text used once the real asset exists. Describe what is shown. */
  alt: string;
  frame: MediaFrame;
  /** Optional poster image for videos (path under /public). */
  poster?: string;
}

export interface Metric {
  value: string;
  label: string;
}

/** One measured approach in a timing comparison. */
export interface ComparisonRow {
  label: string;
  /** Short description of how it works. */
  detail: string;
  /** Seconds; the median of `trials`. */
  median: number;
  /** Every measured run, in seconds. */
  trials: number[];
  /** The project's own approach — drawn in the accent color. */
  highlight?: boolean;
  /** Reference row other rows are compared against in the tooltip. */
  baseline?: boolean;
}

/** A measured timing comparison (real runs only — never estimates). */
export interface Comparison {
  title: string;
  /** How it was measured: data, machine, settings. */
  setup: string;
  rows: ComparisonRow[];
  note?: string;
}

/** A source repository shown on a project's detail page. */
export interface Repository {
  label: string;
  href: string;
  /** One line on what this repo contributes to the project. */
  note?: string;
}

/** One step in a project's evolution (e.g. v1 → experiment → optimized). */
export interface EvolutionStage {
  /** Small label, e.g. "Version 1", "Experiment". */
  stage: string;
  name: string;
  href?: string;
  points: string[];
}

/**
 * - `published`       verified, complete enough to show as-is.
 * - `in-development`  real work in progress. Public label: "In Development".
 * - `placeholder`     structure only, not started or not verified.
 *                     Public label: "In Development".
 */
export type ProjectStatus = "published" | "in-development" | "placeholder";

export interface CaseStudySection {
  /** Verified paragraphs. `[label](https://…)` renders as an inline link. */
  body: string[];
  /** Prompts shown only in draft mode, telling you what to write. */
  todo?: string[];
}

/** A real screenshot or screen recording inside an article chapter. */
export interface ArticleFigure {
  src: string;
  alt: string;
  caption: string;
  /** Intrinsic pixel size, so the frame keeps the capture's shape. */
  width: number;
  height: number;
  /** For videos. */
  poster?: string;
}

export interface ArticleChapter {
  /** Small label above the heading. */
  kicker: string;
  heading: string;
  /** Paragraphs. `**bold**` and `[label](https://…)` render inline. */
  body: string[];
  figures?: ArticleFigure[];
  /** "side" puts a single figure beside the text instead of below it. */
  layout?: "stack" | "side";
  quote?: string;
}

/** The case study told as a feature article. Replaces the overview when present. */
export interface Article {
  lede: string;
  chapters: ArticleChapter[];
}

/** Every section except the overview is optional; omitted ones don't render. */
export interface CaseStudy {
  overview: CaseStudySection;
  article?: Article;
  problem?: CaseStudySection;
  architecture?: CaseStudySection & {
    sources: string[];
    pipeline: string[];
    /** Diagram caption. Defaults to "Conceptual data flow"; null hides it. */
    caption?: string | null;
    /** Real output of each stage, in order. Consecutive steps with the same frame share a row. */
    steps?: (MediaAsset & { caption: string })[];
  };
  /** Physical build: paragraphs plus a row of photos. */
  hardware?: CaseStudySection & { photos: MediaAsset[] };
  evolution?: CaseStudySection & { stages: EvolutionStage[] };
  performance?: CaseStudySection & { metrics: Metric[]; comparison?: Comparison };
  challenges?: CaseStudySection & { items: { title: string; body: string }[] };
  learned?: CaseStudySection;
}

export interface Project {
  slug: string;
  number: string;
  name: string;
  category: string;
  role: string | null;
  /** Leave `null` until a verified year is provided. */
  year: string | null;
  description: string;
  status: ProjectStatus;
  /** Shows a "verify before publishing" banner in draft mode. */
  needsVerification: boolean;
  /** Set to true to remove the project from the site entirely. */
  hidden?: boolean;
  /** Featured projects get the large hero treatment. */
  featured?: boolean;
  /** Confirmed technologies only. */
  technologies: string[];
  /** Concepts the project works with — shown as tags on the detail page. */
  focus?: string[];
  features?: string[];
  /** Verified metrics only. Leave empty until you have real numbers. */
  metrics: Metric[];
  /** Each project gets a detail page at /projects/<slug>. */
  links: {
    /** Primary repository (the GitHub link in the project header). */
    github: string | null;
    demo: string | null;
  };
  /** All related repositories, listed on the detail page. */
  repositories?: Repository[];
  media: {
    hero: MediaAsset;
    gallery?: MediaAsset[];
  };
  caseStudy?: CaseStudy;
}

// ---------------------------------------------------------------------------
// Personal
// ---------------------------------------------------------------------------

export const personal: Personal = {
  name: "Adam Saleh",
  title: "Software Engineer",
  affiliation: "University of Florida",
  intro:
    "Computer engineering student at UF. I build fast, data-driven software and I'm really into systems, performance, and how computers actually work.",
  availability: "Probably studying",
  // TODO(PORTFOLIO): Add location (optional), e.g. city you want to show.
  location: null,
  // TODO(PORTFOLIO): Confirm time zone (set to null to hide the clock).
  timezone: "America/New_York",
  timezoneLabel: "ET",
  email: "adamsalehdev@gmail.com",
  // TODO(PORTFOLIO): Add resume PDF at /public/resume.pdf
  resumePath: "/resume.pdf",
  // TODO(PORTFOLIO): Add headshot at /public/headshot.jpg (square crop works best).
  headshotPath: "/headshot.jpg",
};

// ---------------------------------------------------------------------------
// Social links
// ---------------------------------------------------------------------------

export const socials = {
  github: {
    label: "GitHub",
    href: "https://github.com/adamsaldev",
    external: true,
  },
  linkedin: {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/adamsaleh08",
    external: true,
  },
} satisfies Record<string, LinkItem>;

// ---------------------------------------------------------------------------
// Navigation (in-page anchors; Resume + GitHub are appended automatically)
// ---------------------------------------------------------------------------

export const navigation = {
  sections: [
    { label: "Projects", href: "/#work" },
  ],
} as const;

// ---------------------------------------------------------------------------
// Education — rendered under NOW in the intro
// ---------------------------------------------------------------------------

export const education: Education[] = [
  {
    field: "Computer Engineering",
    institution: "University of Florida",
    href: "https://www.ufl.edu/",
    // Official favicon from ufl.edu.
    logo: "/logos/ufl.png",
    // TODO(PORTFOLIO): Confirm start year.
    start: "2026",
    end: "2030",
    endNote: "Expected",
    // TODO(PORTFOLIO): Optional verified details (relevant coursework, honors). Do not add GPA unless you want it shown.
    details: [],
  },
];

// ---------------------------------------------------------------------------
// Experience — rendered under PREVIOUSLY in the intro
// ---------------------------------------------------------------------------

export const experience: Experience[] = [
  {
    organization: "@adamflicks",
    position: "Sports Videographer & Photographer",
    date: "2023 — Present",
    location: null,
    description: "Sports video and photo work",
    href: "https://www.instagram.com/adamflicks",
    logo: "/logos/instagram.png",
  },
];

// ---------------------------------------------------------------------------
// Projects
// ---------------------------------------------------------------------------

export const projects: Project[] = [
  // -------------------------------------------------------------------------
  // 01 — DAISROOM
  // Web app for chairing Model UN committees. Copy is grounded in the repo
  // (private) and the live site.
  // -------------------------------------------------------------------------
  {
    slug: "daisroom",
    number: "01",
    name: "Daisroom",
    category: "Model UN Chairing App",
    role: "Founder / Developer",
    year: "2026",
    description:
      "A doc, a timer, and a sheet for chairing a Model UN committee, all in one tab.",
    status: "published",
    needsVerification: false,
    technologies: ["Next.js", "React", "TypeScript", "Convex", "Zustand"],
    focus: [
      "Real-time collaboration",
      "Offline-first",
      "Local persistence",
      "Product design",
    ],
    features: [
      "Speakers' lists, motions, roll call, and votes as blocks in one doc",
      "Committee timer",
      "Delegate list with country flags",
      "Sheet that counts each delegate's speeches and motions straight from the doc",
      "Configurable motion voting order",
      "Projector view that follows the chair's window live",
      "Works offline as an installable app",
      "Backups, restore, and automatic snapshots",
      "CSV and print / PDF exports",
      "Optional Google sign-in, sync across devices, and share links",
      "Live co-editing with cursors and who's-here avatars",
      "iPad layout and touch controls",
    ],
    metrics: [],
    links: {
      // Private repo.
      github: null,
      demo: "https://daisroom.com",
    },
    media: {
      hero: {
        src: "/projects/daisroom/hero-v5.jpg",
        label: "Daisroom — Hero",
        alt: "The white Daisroom logo on royal blue, above the chair’s doc with a roll call and the projector screen the room sees, its timer running",
        frame: "wide",
      },
    },
    caseStudy: {
      article: {
        "lede": "Chairing a Model UN committee is like running a small parliament from a laptop. You track who's here, who's speaking, which motions are on the floor and whether a vote just passed, all at once, usually on bad conference Wi-Fi. Daisroom puts all of it in one tab. It's finished, it's live at [daisroom.com](https://daisroom.com), and everything below is a real capture from the app.",
        "chapters": [
          {
            "kicker": "Shorthand",
            "heading": "Type like a chair, not like a form",
            "body": [
              "Chairs write fast and in code. In Daisroom you type the motion the way you'd scribble it on a notepad. **mod 10/1 France climate finance** becomes a moderated caucus proposed by France, 10 minutes total, 1 minute per speaker, on climate finance. A preview of how it was read shows under the line before you press Return.",
              "The parser takes what chairs actually say: \"unmod 15 min uk\", \"Brazil moderated 12 1:30 on debt\", times like \"1:30\", \"90s\" or \"45 sec\". Points work the same way. Type **po Frnace speaker went over time** and it's logged as a point of order from France, with the typo fixed."
            ],
            "figures": [
              {
                "src": "/projects/daisroom/article/shorthand-v2.mp4",
                "width": 1440,
                "height": 900,
                "alt": "Screen recording of Daisroom: typing a motion and a point of order in shorthand, each previewed and then added to its table",
                "caption": "A real recording from the sample committee: a motion and a point typed in shorthand, read live, then added with Return.",
                "poster": "/projects/daisroom/article/shorthand-poster-v2.jpg"
              }
            ]
          },
          {
            "kicker": "Motions",
            "heading": "The floor sorts itself",
            "body": [
              "Once motions are in, **Order for voting** puts them in the order the rules say to vote on them, most disruptive first: longer caucuses before shorter ones, unmoderated before moderated. The chair stops doing that math in their head while twenty delegates wait.",
              "Every row keeps its proposer, topic, total and per-speaker time, and records whether it passed or failed, so the doc turns into a record of the session as it happens."
            ],
            "figures": [
              {
                "src": "/projects/daisroom/article/motion-parse-v3.jpg",
                "width": 1608,
                "height": 835,
                "alt": "Daisroom motions table with a new motion typed as shorthand and its parsed preview underneath",
                "caption": "Before Return: the shorthand line and how Daisroom read it."
              },
              {
                "src": "/projects/daisroom/article/motion-sorted-v3.jpg",
                "width": 1608,
                "height": 858,
                "alt": "Daisroom motions table after adding the motion and pressing Order for voting, with the floor numbered in voting order",
                "caption": "After: France's motion is on the floor, and the list is in voting order."
              }
            ]
          },
          {
            "kicker": "Countries",
            "heading": "Autocomplete that knows every country, and your typos",
            "body": [
              "Every name in Daisroom is matched against a list of countries and their common aliases: exact names first, then prefixes, word prefixes and close spellings. \"Frnace\" lands on France. \"uk\" lands on the United Kingdom.",
              "Running prose gets a stricter matcher, so \"us\" and \"turkey\" stay ordinary words unless you clearly mean the delegation. A matched country turns into a flag chip inline, and that's the quiet trick behind the rest of the app: once a name is a chip, Daisroom knows exactly who you meant and can count it."
            ],
            "figures": [
              {
                "src": "/projects/daisroom/article/point-parse-v3.jpg",
                "width": 1608,
                "height": 629,
                "alt": "Daisroom points log with a shorthand point being typed, read as a point of order from France despite the misspelling",
                "caption": "\"Frnace\" read as France, before the point is even logged."
              }
            ]
          },
          {
            "kicker": "The sheet",
            "heading": "The backroom sheet fills itself in",
            "body": [
              "Chairs keep a running sheet on every delegate to decide awards: speeches given, motions raised, points made, how they're voting. Normally that means typing everything twice. Daisroom reads it from the doc instead. Check off a speaker and their speech count goes up. Propose a motion and it's tallied to that delegation.",
              "The chair only adds what software can't know, like blocs and notes. Thirty delegations, counted live, with nothing to reconcile at the end of the day."
            ],
            "quote": "What the sheet can learn from the doc without the chair typing it twice.",
            "figures": [
              {
                "src": "/projects/daisroom/article/sheet-v3.jpg",
                "width": 2880,
                "height": 1800,
                "alt": "Daisroom Backroom sheet listing every delegation with attendance, bloc, speeches, motions, points and notes",
                "caption": "The Backroom sheet. Speeches, motions and points are counted from the doc. Blocs and notes are the chair's."
              }
            ]
          },
          {
            "kicker": "Procedure",
            "heading": "Roll call and votes that do the math",
            "body": [
              "Roll call is three taps per delegation: present, present and voting, or absent. As you go, Daisroom works out quorum, a simple majority and two-thirds, and a little hemicycle fills in seat by seat, like the chamber itself.",
              "Votes count for, against and abstain and say plainly whether the motion passes, counting only the delegations that voted. Working papers track sponsors and signatories against the committee's thresholds and tell you how many more each one needs."
            ],
            "figures": [
              {
                "src": "/projects/daisroom/article/rollcall-v3.jpg",
                "width": 1608,
                "height": 1321,
                "alt": "Daisroom roll call block showing a hemicycle chart, 28 present and 6 voting, quorum confirmed, majority thresholds, and each delegation marked P, PV or A",
                "caption": "Roll call with quorum, simple majority and two-thirds worked out as delegations are marked."
              }
            ]
          },
          {
            "kicker": "Slash menu",
            "heading": "Everything is one slash away",
            "layout": "side",
            "body": [
              "Every block lives behind a slash, grouped in the order a session actually runs: open the session, roll call, speakers, points, motions, voting, papers. Each one has the short alias chairs already use, like /rc for roll call or /sl for a speakers' list.",
              "It means a first-time chair can find everything by reading down the menu, and a veteran never lifts their hands off the keyboard."
            ],
            "figures": [
              {
                "src": "/projects/daisroom/article/slash-v3.jpg",
                "width": 1598,
                "height": 1960,
                "alt": "Daisroom slash menu grouped into Session, Speakers, Motions, Voting and Papers, below working papers with sponsor and signatory counts",
                "caption": "The slash menu, below working papers that track how many sponsors and signatories each still needs."
              }
            ]
          },
          {
            "kicker": "Timer & projector",
            "heading": "A timer for the dais, and a screen for the room",
            "body": [
              "The timer is built to be run without looking: Space starts and pauses, N moves to the next speaker, arrow keys add or take away 30 seconds, and it can warn you at 10 seconds. It shows whose turn it is, flag and all.",
              "The projector view opens in its own window for the screen at the front of the room. It shows the speaker, the clock and who's next on the list, and follows the doc live as the chair works."
            ],
            "figures": [
              {
                "src": "/projects/daisroom/article/timer-v3.jpg",
                "width": 2880,
                "height": 1801,
                "alt": "Daisroom timer tab showing the United Kingdom's turn with 1:30 on the clock, preset times and keyboard shortcuts",
                "caption": "The timer, with the keyboard shortcuts along the bottom."
              },
              {
                "src": "/projects/daisroom/article/projector-v3.jpg",
                "width": 2880,
                "height": 1800,
                "alt": "Daisroom projector view with the United Kingdom speaking, 1:12 left on a running clock and the next speakers on the General Speakers’ List",
                "caption": "The projector window the room sees."
              }
            ]
          },
          {
            "kicker": "Organization",
            "heading": "Templates, conferences and a home for everything",
            "body": [
              "New committees start from a template that sets the right delegations, sheet columns and opening blocks: a General Assembly, a Security Council with the five permanent members' veto, a crisis committee that uses characters and a directives log instead of countries, or a beginner committee with the procedure written out step by step.",
              "Committees are grouped under a personal space or under each conference you chair. There's a Delegates tab for the roster, a sample committee and an interactive tutorial for new chairs, and a Recently deleted folder so nothing is ever lost to a misclick."
            ],
            "figures": [
              {
                "src": "/projects/daisroom/article/templates-v3.jpg",
                "width": 1376,
                "height": 996,
                "alt": "Daisroom Start from a template dialog with General Assembly, Security Council, Crisis committee and Beginner committee",
                "caption": "Starting a committee from a template."
              },
              {
                "src": "/projects/daisroom/article/delegates-v3.jpg",
                "width": 2880,
                "height": 1800,
                "alt": "Daisroom Delegates tab listing each delegation with attendance, speeches, motions and papers",
                "caption": "The Delegates tab."
              }
            ]
          },
          {
            "kicker": "Architecture",
            "heading": "Offline first, synced when it can be",
            "body": [
              "Conference Wi-Fi fails at the worst moment, so Daisroom never waits on the network. Everything is saved on the device first, works with no account, and installs like an app through a service worker. If a rendering bug ever crashes the page, the error screen still offers a backup download, so a chair can't be locked out of their own session.",
              "Sign in with Google and committees sync across devices. Each committee is a Yjs document, and each device keeps two copies: what it shows, and exactly what the server has acknowledged. Whatever is in the first but not the second still has to be sent, so there's **no queue to lose**. Edits made offline, in a tab that closed or before a reload simply go out the next time the committee opens. Changes travel through Convex in 60 ms batches, so a burst of typing goes as one message, and co-chairs editing together see each other's cursors live."
            ]
          }
        ]
      },
      overview: {
        body: [
          "Daisroom is a web app for chairing a Model UN committee. It puts everything a chair runs during session in one tab: a doc with speakers' lists, motions, roll call, and votes, a timer, the delegate list, and a sheet that counts each delegate's speeches and motions from the doc. It's live at [daisroom.com](https://daisroom.com).",
          "The goal was something a director could hand to every chair at a big conference and trust: no lost data, works on bad Wi-Fi, a bug can't wipe a session, and it runs on whatever chairs actually bring (Chrome, Safari, Chromebooks, iPads).",
        ],
      },
      architecture: {
        sources: ["Chair's browser", "Convex (when signed in)"],
        pipeline: ["Local store", "Doc, timer + sheet", "Sync + live presence", "Projector view"],
        caption: null,
        body: [],
      },
    },
  },

  // -------------------------------------------------------------------------
  // 02 — MISO (featured)
  // macOS companion app. Copy is grounded in the repo README (private repo).
  // -------------------------------------------------------------------------
  {
    slug: "miso",
    number: "02",
    name: "Miso",
    category: "macOS AI Companion",
    role: "Founder / Developer",
    year: "2026",
    description:
      "A little orb that lives on your Mac, sees what you're working on, and can point, draw, and use your apps for you.",
    status: "in-development",
    needsVerification: false,
    featured: true,
    technologies: ["Swift", "SwiftUI", "AppKit", "Metal", "Cloudflare Workers", "TypeScript"],
    focus: [
      "AI agents",
      "Tool use",
      "macOS Accessibility",
      "Desktop automation",
      "Safety guardrails",
    ],
    features: [
      "Floating orb rendered with a Metal shader",
      "Chat pill opened with a global hotkey",
      "Hold-to-talk dictation",
      "Reads app controls and text through Accessibility",
      "One-off screenshots when Accessibility isn't enough",
      "Points at and draws on things on screen",
      "Clicks, types, scrolls, and drags in your apps",
      "Arranges windows and organizes files",
      "Asks before anything consequential, refuses password fields",
      "Esc, or just using your Mac, takes control back",
      "Works with an included AI, Anthropic, or OpenAI-compatible servers",
    ],
    metrics: [],
    links: {
      // Private repo.
      github: null,
      demo: null,
    },
    media: {
      hero: {
        src: "/projects/miso/greeting-v4.jpg",
        label: "Miso — Hero",
        alt: "The Miso orb, smiling, beside its black chat pill reading \"Evening, Adam. What's up?\" over a blurred purple wallpaper, with the Miso app icon and wordmark in the top left corner",
        frame: "wide",
      },
    },
    caseStudy: {
      article: {
        "lede": "Miso is a small orb that lives on your Mac. Ask it something and it doesn't just answer in a chat window. It looks at what's on your screen, flies over to the right button, circles it, and clicks it for you if you want. It builds 3D models and diagrams to explain things, and it asks before doing anything it can't take back. The images are rendered from Miso's real interface, with replies and results from its own test runs on my Mac.",
        "chapters": [
          {
            "kicker": "Pointing",
            "heading": "It shows you where things are",
            "body": [
              "Ask \"how do I turn on dark mode?\" and Miso doesn't describe the menu. It reads System Settings through macOS Accessibility, opens the right page, moves beside the Dark option, draws a ring around it and labels it **Click Dark**.",
              "It can draw rings, labels, arrows, underlines and highlights on top of any app, and it works the other way too: press ⌃⌘P and draw on your screen to show Miso what you mean."
            ],
            "figures": [
              {
                "src": "/projects/miso/article/point-settings-v3.jpg",
                "width": 2880,
                "height": 1800,
                "alt": "Miso pointing at the Dark appearance option in macOS System Settings, with a red ring, a Click Dark label and its reply in the pill",
                "caption": "Asked where dark mode is, Miso rings the Dark option in System Settings and explains in the pill."
              }
            ]
          },
          {
            "kicker": "Any app",
            "heading": "In the browser, or in an app it's never seen",
            "body": [
              "Pointing works anywhere Miso can see. On a web form it finds the Sign up button at the bottom and circles it. In a test app built only for evaluating it, it finds Export Report in the toolbar by its label. When an app doesn't expose Accessibility data, Miso falls back to a single screenshot and coordinates."
            ],
            "figures": [
              {
                "src": "/projects/miso/article/point-web-v3.jpg",
                "width": 2160,
                "height": 1536,
                "alt": "Miso circling the Sign up button at the bottom of a web form in Chrome, with its explanation in the pill",
                "caption": "Circling Sign up on a web form in Chrome."
              },
              {
                "src": "/projects/miso/article/point-app-v3.jpg",
                "width": 2160,
                "height": 1536,
                "alt": "Miso ringing the Export Report button in the MisoBench test app's toolbar",
                "caption": "Ringing Export Report in MisoBench, the test app."
              }
            ]
          },
          {
            "kicker": "3D models",
            "heading": "It builds a 3D model to explain something",
            "layout": "side",
            "body": [
              "Some things are easier to see than to read. Ask about a water molecule and Miso writes the 3D scene itself, as three.js code, and opens it in its own window: atoms, bonds and lone pairs, labeled, ready to drag around and click.",
              "Before the window opens, Miso builds the scene where no one can see it and checks it from four angles with the labels drawn on, catching anything broken in its own code. The page it runs in can't reach the network or read anything outside itself."
            ],
            "figures": [
              {
                "src": "/projects/miso/article/3d-v3.jpg",
                "width": 1872,
                "height": 1603,
                "alt": "Miso's 3D viewer window showing a labeled water molecule: a red oxygen atom, two white hydrogens and blue lone pairs, with a pink Miso looking up at it from the corner",
                "caption": "A water molecule Miso modeled in 3D. Drag to turn, click a part to read about it."
              }
            ]
          },
          {
            "kicker": "Diagrams",
            "heading": "And diagrams you can step through",
            "body": [
              "For processes, Miso draws a diagram instead: here, a four-stroke engine, one stroke per step. Next and Back walk through intake, compression, power and exhaust, and clicking any part explains it or lets you ask Miso about it.",
              "Notice the reply. Miso explains what it changed to keep the diagram readable, and why. That habit of saying what it actually did shows up everywhere."
            ],
            "figures": [
              {
                "src": "/projects/miso/article/diagram-v3.jpg",
                "width": 3027,
                "height": 1628,
                "alt": "Miso's diagram window showing all four strokes of an engine cycle on the last step, beside the pill explaining them",
                "caption": "A stepped diagram of a four-stroke engine, with Miso's explanation in the pill."
              }
            ]
          },
          {
            "kicker": "Doing",
            "heading": "It uses your apps, and tells you the truth about it",
            "layout": "side",
            "body": [
              "Say \"tidy up this folder\" and Miso proposes a plan first, then moves the files once you agree. Each change can be undone, and ⌃⌘Z undoes Miso's whole last task, saying exactly what it could and couldn't put back.",
              "Here it sorted nine loose files into Images, PDFs and Text and Data, and left an existing folder alone."
            ],
            "figures": [
              {
                "src": "/projects/miso/article/organize-v3.jpg",
                "width": 1860,
                "height": 1560,
                "alt": "Miso's pill reporting that it sorted nine files into Images, PDFs and Text and Data folders, each with an Open button, plus an Undo button",
                "caption": "Nine files sorted by type, each folder one click away, with Undo right there."
              }
            ]
          },
          {
            "kicker": "Honesty",
            "heading": "\"I can't confirm that worked\"",
            "body": [
              "Agents love to report success. Miso is built to report what it can verify. Given a five-part task in the test app, it did every step, then said plainly that it couldn't confirm the PDF conversion because nothing changed on screen, and owned up to a click that landed on the wrong window.",
              "That behavior comes from testing it like a product. Miso runs against a suite of 56 scripted tasks on a real Mac, and every failure gets logged, classed and fixed, from \"read a menu bar it couldn't see\" to \"claimed an empty Shelf.\" False successes are treated as the worst kind of bug."
            ],
            "figures": [
              {
                "src": "/projects/miso/article/honest-v3.jpg",
                "width": 2592,
                "height": 1920,
                "alt": "Miso's pill over the MisoBench test app, listing five completed steps and saying it can't confirm the PDF conversion and that one click missed",
                "caption": "After a five-part task: what it did, what it couldn't confirm, and the click that missed."
              }
            ]
          },
          {
            "kicker": "Safety",
            "heading": "One guard between the model and your Mac",
            "body": [
              "Every action Miso takes, whether a click, a keystroke or a file move, passes through a single gate, the only route from the model to your desktop. Password fields, password managers and macOS security prompts are refused outright, and no setting or instruction changes that. Anything labeled like Send, Delete, Buy or Publish asks first, as do Return in messaging apps, typing into a terminal and changing System Settings.",
              "You can always take over. Esc stops it from any app, and so does just clicking, typing or scrolling, because Miso tags its own input events and can tell them apart from yours."
            ],
            "quote": "Refused, asks first, or goes ahead. Every action lands in exactly one."
          },
          {
            "kicker": "Under the hood",
            "heading": "A native Mac app with a living face",
            "body": [
              "The orb is a Metal shader. Its eyes, flow and color are driven by Miso's state, so you can tell at a glance whether it's thinking, listening or working. Hold ⌃⌘V to talk, and replies come back out loud.",
              "Miso reads the front window once per message through Accessibility, takes a screenshot only when a question needs one, and never writes screenshots to disk. The included AI runs through a small Cloudflare Worker that holds the API key and picks the model: a fast one for reading and chat, a stronger one once a screenshot is involved or a task is changing things. Card numbers, ID numbers and secret keys are blanked from window reads before they leave the Mac."
            ]
          }
        ]
      },
      overview: {
        body: [
          "Miso is a small companion that lives on your Mac as a floating, living orb. You ask it for things in plain language. \"Where do I change this setting?\" and it goes there and points. \"Name this project Apollo and save it\" and it does that. \"Tidy up this folder\" and it proposes a plan, then carries it out when you agree.",
          "It reads what's on screen through macOS Accessibility, takes a screenshot only when it needs one, and works your apps with clicks, typing, and keyboard shortcuts. You can stop it at any moment: Esc works from any app, and so does just clicking, typing, or scrolling yourself.",
        ],
      },
      architecture: {
        sources: ["Your message", "Front window (Accessibility)", "Screenshot, when needed"],
        pipeline: ["Conversation loop", "Model + tools", "Action guard", "Your apps"],
        caption: "How a request turns into actions",
        body: [],
      },
    },
  },

  // -------------------------------------------------------------------------
  // 03 — INCIPIT
  // Piano practice web app (private repo). Copy and captures come from the
  // Incipit repo: scripts/portfolio/story.mjs.
  // -------------------------------------------------------------------------
  {
    slug: "incipit",
    number: "03",
    name: "Incipit",
    category: "Piano Practice App",
    role: "Founder / Developer",
    year: "2026",
    description: "Drop in your sheet music, and learn the piece from first read to memory.",
    status: "published",
    needsVerification: false,
    technologies: [
      "React",
      "TypeScript",
      "Vite",
      "Convex",
      "Verovio",
      "PDF.js",
      "Web Audio"
    ],
    focus: [
      "Music notation",
      "Audio timing",
      "Local-first",
      "Product design"
    ],
    features: [
      "Reads notes out of PDFs exported by notation software, and opens MusicXML",
      "The original page beside the score, so any note can be checked and corrected",
      "Note names inside the noteheads, colored by hand",
      "An on-screen piano that lights up with the sound",
      "Loop any bars, slow them down, or play one hand alone",
      "Passages to save, join and mark as new, practicing or learned",
      "Seven levels of hiding the score, from nothing to only the bar lines",
      "Memory checks that start anywhere in the piece",
      "Plain-language explanations of signs and Italian words, with sounds to compare",
      "Playback that follows printed dynamics and tempo marks",
      "Recital mode for playing the whole piece through",
      "Works without an account, with optional Google sign-in and sync",
      "Phone layout"
    ],
    metrics: [],
    links: {
      github: null,
      demo: "https://incipit-seven.vercel.app"
    },
    media: {
      hero: {
        src: "/projects/incipit/hero.jpg",
        label: "Incipit — Hero",
        alt: "The white Incipit wordmark on black, over faint rows of engraved sheet music, above the practice view on a laptop screen and on a phone",
        frame: "wide"
      }
    },
    caseStudy: {
      article: {
        lede: "An incipit is the first few notes of a piece, printed so you know which one it is. This one is a place to learn the rest. You drop in your own sheet music, and Incipit reads the notes, plays them on a piano, loops the bars that are giving you trouble, then takes the page away a little at a time until you know it by heart. It's live at [incipit-seven.vercel.app](https://incipit-seven.vercel.app), and everything below is a real capture from the app.",
        chapters: [
          {
            kicker: "Reading",
            heading: "Drop in a PDF, get a piano score that plays",
            body: [
              "A sheet music PDF looks like music to you and like loose shapes to a computer. When notation software exports one, though, the noteheads, rests and clefs are usually still characters from a music font. Incipit finds them, works out which staff, bar and beat each belongs to, and rebuilds the score from there."
            ],
            figures: [
              {
                src: "/projects/incipit/article/01-reading-a-pdf.mp4",
                width: 1920,
                height: 1200,
                alt: "Screen recording of Incipit: a PDF of Bach’s Prelude in C is dropped on the library, read into a score, compared with the original page and played",
                caption: "A PDF of Bach's Prelude in C, from drop to playing: 35 bars and 617 notes.",
                poster: "/projects/incipit/article/01-reading-a-pdf-poster.jpg"
              }
            ]
          },
          {
            kicker: "Checking",
            heading: "Then it checks its own work",
            body: [
              "It adds up every bar and tells you which ones don't come out right. Your original stays beside the new score, and pressing a bar in one shows you the same bar in the other. If a note is wrong, **press it and fix it**."
            ],
            figures: [
              {
                src: "/projects/incipit/article/02-original-beside-the-score.jpg",
                width: 2880,
                height: 1800,
                alt: "Incipit with the score it read on the left and the original PDF on the right, the same bar marked in both",
                caption: "The same bar in both: what Incipit read, and what was printed."
              }
            ]
          },
          {
            kicker: "Notes",
            heading: "Every note says its name",
            body: [
              "Counting ledger lines gets in the way of learning a piece. In Incipit each notehead can carry its own letter, **red for the right hand and blue for the left**, and the same colors light up on the piano underneath. Look at the page, look at the keys, and it's the same information twice.",
              "The names are a step, not a crutch. One button switches them off when you're ready to read without them."
            ],
            figures: [
              {
                src: "/projects/incipit/article/03-note-names-and-keys.jpg",
                width: 2880,
                height: 1800,
                alt: "Incipit practice view with letter names inside red and blue noteheads, and the notes being played lit on a piano keyboard below",
                caption: "Bar 7, beat 2: B and D in the left hand, G in the right."
              }
            ]
          },
          {
            kicker: "Repeat",
            heading: "Most of practicing is two bars, again",
            body: [
              "Drag across the bars you keep missing and they loop. Slow them down, play one hand alone, then put the hands back together. Incipit can also add **5% of speed on every loop** until you're back at full tempo.",
              "Bars worth returning to can be saved as passages. Each bar is marked new, practicing or learned, and the strip above the keys shows the whole piece at once. It can also loop just the seam between two neighboring passages, because that's usually where things fall apart."
            ],
            figures: [
              {
                src: "/projects/incipit/article/04-looping-a-passage.mp4",
                width: 1920,
                height: 1200,
                alt: "Screen recording of Incipit: two bars are selected and looped, slowed to 75 percent, played with the left hand alone, then with both hands and marked as learned",
                caption: "Two bars at 75%: left hand alone, then both, then marked as learned.",
                poster: "/projects/incipit/article/04-looping-a-passage-poster.jpg"
              },
              {
                src: "/projects/incipit/article/05-saved-passages.jpg",
                width: 2880,
                height: 1800,
                alt: "Incipit saved passages panel listing parts of the Prelude with their bars and progress",
                caption: "Saved passages, and how far along each one is."
              }
            ]
          },
          {
            kicker: "Recall",
            heading: "Then it takes the page away",
            body: [
              "Playing something with the music in front of you isn't the same as knowing it. Recall hides the score in steps: everything but the first note of each bar, every other bar, one hand, all the notes, and finally everything except the bar lines. Stuck? **Hold a bar to peek**, then let go.",
              "Memory also tends to work only from the top. So Incipit can pick a passage from anywhere in the piece and ask you to play it cold, then asks how it went."
            ],
            quote: "Playing something with the music in front of you isn't the same as knowing it.",
            figures: [
              {
                src: "/projects/incipit/article/06-hiding-the-notes.mp4",
                width: 1920,
                height: 1200,
                alt: "Screen recording of Incipit hiding more and more of a score while it plays, until only the bar lines are left, then showing it again for a moment",
                caption: "The same bars with less and less on the page, and one quick peek.",
                poster: "/projects/incipit/article/06-hiding-the-notes-poster.jpg"
              },
              {
                src: "/projects/incipit/article/07-start-anywhere.jpg",
                width: 2880,
                height: 1800,
                alt: "Incipit asking for bars 4 to 7 from memory, with those bars blank and buttons for Lost it, Nearly and Knew it",
                caption: "Start anywhere: bars 4 to 7, no notes."
              }
            ]
          },
          {
            kicker: "Expression",
            heading: "It explains the squiggles",
            body: [
              "Press a sign or an Italian word and Incipit says what it asks for in one plain sentence. Then it plays two short sounds, with and without it, so you can **hear the difference** instead of memorizing a definition.",
              "Playback follows the markings too. Dynamics, swells and slowdowns shape the loudness and speed, so what you copy sounds like music. A score says \"slower\" but never how much, so the amounts are Incipit's own reading, and you can switch them off."
            ],
            figures: [
              {
                src: "/projects/incipit/article/08-a-sign-explained.jpg",
                width: 2880,
                height: 1800,
                alt: "Incipit card explaining a crescendo in one sentence, with a button to hear the difference",
                caption: "A crescendo, in one sentence and two sounds."
              }
            ]
          },
          {
            kicker: "Recital",
            heading: "One time through, no stopping",
            body: [
              "When the piece is ready, everything else leaves. The room goes dark, the title comes up for three seconds, and it plays from the first bar to the last."
            ],
            figures: [
              {
                src: "/projects/incipit/article/09-recital.mp4",
                width: 1920,
                height: 1200,
                alt: "Screen recording of Incipit’s recital: the screen goes dark, the title Prelude in C appears, then the score and piano play",
                caption: "Recital mode, from the title card into the first bars.",
                poster: "/projects/incipit/article/09-recital-poster.jpg"
              }
            ]
          },
          {
            kicker: "Library",
            heading: "It opens where you left off",
            body: [
              "The first thing you see is the next thing to practice, with the actual bars printed on it. Not \"72% complete\", but **bars 12 to 15 are still settling in**.",
              "Below it, each score is a sheet of paper with its own first page on the front, the way you'd spot it in a pile on the piano."
            ],
            figures: [
              {
                src: "/projects/incipit/article/10-library.jpg",
                width: 2880,
                height: 1800,
                alt: "Incipit library with a black banner reading Bars 12 to 15 are still settling in, above cards showing the first page of each score",
                caption: "The library. The banner picks the bars, and shows you them."
              }
            ]
          },
          {
            kicker: "Phone",
            heading: "Small enough for the music stand",
            layout: "side",
            body: [
              "The whole app fits on a phone, which is what's usually within reach of a piano. The score wraps to the narrower screen, the controls stack under your thumb, and the keyboard follows the notes you're playing."
            ],
            figures: [
              {
                src: "/projects/incipit/article/11-on-a-phone.jpg",
                width: 1080,
                height: 2337,
                alt: "Incipit on a phone, with a score, playback controls and piano keys",
                caption: "The same score on a phone."
              }
            ]
          },
          {
            kicker: "Design",
            heading: "Black and white, like the instrument",
            body: [
              "The interface is black, white and the grays between. Color has to mean something: red and blue are your two hands, and light blue is the bars you've picked. Because nothing else on the screen is colored, **you can find your hands at a glance**.",
              "The wordmark follows the same idea. The two dots and the c of in:cipit are a bass clef."
            ]
          },
          {
            kicker: "Architecture",
            heading: "One score, one clock",
            body: [
              "Everything starts from one copy of the music. PDFs and MusicXML both become the same score, and fixing a note edits that score, so the page, the sound, the keys and the exports can't disagree. Timing works the same way: the cursor, the lit keys and the sound are all read from **a single audio clock**, so they can't drift apart.",
              "Scores and progress are kept in your browser, with no account needed. If you sign in with Google, they sync through Convex. Changes are merged bar by bar, so marking bar 3 on your phone never overwrites bar 20 on your laptop.",
              "It has limits. It reads PDFs made by notation software, not scans or photos. The reader has been tested in depth on one real score, a Liszt Liebestraum whose copy has a letter printed in every notehead, so the tests check each note against its printed name. Other PDFs may read less well, which is why the original always stays beside it."
            ]
          }
        ]
      },
      overview: {
        body: [
          "Incipit is a web app for learning piano pieces from your own sheet music. It reads a PDF or MusicXML file into a score you can play, slow down, loop and split by hand, then hides the notes step by step until you know the piece from memory. It's live at [incipit-seven.vercel.app](https://incipit-seven.vercel.app).",
          "The idea was to keep one piece in one place from the first read to the last run-through, and to make it feel closer to an instrument than a dashboard."
        ]
      },
      architecture: {
        sources: [
          "PDF",
          "MusicXML"
        ],
        pipeline: [
          "Read the notes",
          "One score",
          "One audio clock",
          "Page, piano + sound"
        ],
        caption: null,
        body: []
      }
    }
  },

  // -------------------------------------------------------------------------
  // 04 — VARSITY
  // -------------------------------------------------------------------------
  {
    slug: "varsity",
    number: "04",
    name: "Varsity",
    category: "Real-Time College Sports Platform",
    role: "Founder / Developer",
    year: "2025 — Present",
    description:
      "Live college scores, stats, and play-by-play, all in one app.",
    status: "published",
    needsVerification: false,
    technologies: ["Swift", "SwiftUI", "Supabase", "REST APIs"],
    features: [
      "Live game scores and status",
      "Upcoming and completed games",
      "Rankings",
      "Team pages",
      "Player pages",
      "Play-by-play",
      "Drive information",
      "Team statistics",
      "Game analytics",
      "Win probability",
      "Search",
      "Favorites",
      "Refresh / live data behavior",
    ],
    // TODO(PORTFOLIO): Add verified project metric(s). Never estimate.
    metrics: [],
    links: {
      // TODO(PORTFOLIO): Add Varsity GitHub URL (or set to null if private).
      github: PENDING,
      // TODO(PORTFOLIO): Add Varsity live / App Store / TestFlight / demo URL (or null).
      demo: PENDING,
    },
    media: {
      hero: {
        src: "/projects/varsity/hero.jpg",
        label: "Varsity — Hero Screenshot",
        alt: "Two Varsity screens under a large VARSITY wordmark: a final Ohio State vs. Texas game with the quarter-by-quarter score and team stats, and a player page for Ole Miss running back Kewan Lacy",
        frame: "wide",
      },
      gallery: [
        {
          src: "/projects/varsity/game-detail.jpg",
          label: "Varsity — Game Detail",
          alt: "Varsity game page for Texas Tech 33, Miami 35 in overtime, with a line score by quarter and side-by-side team stat bars",
          frame: "phone",
        },
        {
          src: "/projects/varsity/player-detail.jpg",
          label: "Varsity — Player Detail",
          alt: "Varsity player page for Miami quarterback Darian Mensah: headshot, a Varsity Rating of 97, first among FBS quarterbacks, and season stats like 4,337 passing yards and 38 touchdowns",
          frame: "phone",
        },
      ],
    },
    caseStudy: {
      article: {
        "lede": "Following a college team means jumping between a dozen sites: one for scores, one for the roster, another for stats, a fourth for news. Varsity is the iOS app I built to put all of it in one place, across thirteen NCAA sports, from football to women's ice hockey. The screens below are the real app, running on live data.",
        "chapters": [
          {
            "kicker": "The app",
            "heading": "Your school, every sport, one screen",
            "body": [
              "Every school gets a profile in its own colors, with its logo, conference and division up top and a sticky row of sport pills underneath. Each sport opens to upcoming games, recent results, top players, team stats and the full roster.",
              "Games update live, with box scores, team stats and play-by-play, and one search box finds schools, players and games together, ranked by relevance."
            ],
            "figures": [{"src": "/projects/varsity/article/home.jpg", "width": 1000, "height": 2174, "alt": "Varsity home screen with sport icons, a featured Houston vs Oregon game with win probabilities, and recent final scores", "caption": "Home: featured games with win probability, live games and recent finals."}, {"src": "/projects/varsity/article/school.jpg", "width": 1000, "height": 2174, "alt": "Varsity school page for Miami with its logo, ACC, a 12-2 record, a #7 College Football Playoff badge, sport pills and the schedule", "caption": "A school page: record, ranking, a pill for every sport, then the schedule."}, {"src": "/projects/varsity/article/search.jpg", "width": 1000, "height": 2174, "alt": "Varsity search for florida listing Florida schools with their logos and cities, filterable by schools, teams, games and players", "caption": "One search box for schools, teams, games and players."}]
          },
          {
            "kicker": "Data",
            "heading": "Three sources, stitched into one",
            "body": [
              "The hard part of sports apps is that no single source has everything. Live scores and schedules come from the NCAA. Advanced football stats come from CollegeFootballData. ESPN fills in venues and broadcasts. None of them agree on how to name a school.",
              "So Varsity keeps its own school directory in Supabase, with colors, logos, conference and division, and joins every live feed to it. A Supabase Edge Function pulls the NCAA scoreboard every minute and stores snapshots, so the app reads one fast table instead of hammering the API, and falls back to the API directly when a snapshot isn't fresh. Season-long schedule loads are batched to stay inside the NCAA's rate limits."
            ],
            "figures": [{"src": "/projects/varsity/article/game.jpg", "width": 1000, "height": 2174, "alt": "Varsity game page for Texas Tech 33, Miami 35 in overtime, with a line score by quarter and team stat bars", "caption": "A finished game: line score by quarter and side-by-side team stats."}, {"src": "/projects/varsity/article/players.jpg", "width": 1000, "height": 2174, "alt": "Varsity player stats for Miami in the same game, listing each player with headshot and passing, rushing and receiving numbers", "caption": "Player stats for the same game, team by team."}]
          },
          {
            "kicker": "Details",
            "heading": "The small things that make it feel native",
            "body": [
              "Team logos are SVGs, which iOS doesn't draw well out of the box, so Varsity renders them in an offscreen web view to stay crisp at any size. The school directory is a Swift actor, so every screen can read from one in-memory cache without race conditions. The whole app is SwiftUI with MVVM, and its colors and spacing come from a single set of design tokens."
            ]
          }
        ]
      },
      overview: {
        body: [
          "Varsity is a college sports app I built. It pulls live scores, play-by-play, stats, rankings, and game analytics from a few different sources and puts it all in one app.",
        ],
        todo: [
          "Who is it for, what platform does it run on, and what state is it in (TestFlight, App Store, personal use)?",
        ],
      },
      architecture: {
        sources: ["NCAA API", "CollegeFootballData", "ESPN", "Supabase school directory"],
        pipeline: ["Edge Function (every minute)", "Snapshot table", "Actor cache + view models", "SwiftUI"],
        caption: "How live data reaches the screen",
        body: [],
      },
      performance: {
        // TODO(PORTFOLIO): Add verified performance metric(s), e.g. measured
        // cold-start time or refresh latency, with how they were measured.
        metrics: [],
        body: [],
        todo: [
          "TODO: ADD VERIFIED PERFORMANCE METRIC",
          "Describe what you optimized and how you measured it (Instruments, logging, etc.).",
        ],
      },
      challenges: {
        // TODO(PORTFOLIO): Add 2–4 real technical challenges and how you solved them.
        items: [],
        body: [],
        todo: [
          "Pick 2–4 real problems you hit (data consistency, live updates, caching, rate limits, UI performance) and explain your solution to each.",
        ],
      },
      learned: {
        body: [
          "Varsity was my first full-stack iOS app, so I had to figure out everything from the backend to what actually shows up on your screen.",
          "I got a lot better with APIs, especially pulling data from a bunch of different sources and getting it to line up into one clean set of games, teams, and players. And I spent a ton of time on the frontend, figuring out how to fit a lot of stats on a phone screen without it feeling cluttered.",
        ],
      },
    },
  },

  // -------------------------------------------------------------------------
  // 05 — AUTONOMOUS VISION & ROBOT CONTROL
  // Two repos, one project: the lane-detection client (recorded video, full
  // pipeline) and the robot client (live camera stream + HTTP control).
  // Copy is grounded in the code — classical CV only, no ML.
  // -------------------------------------------------------------------------
  {
    slug: "autonomous-vision",
    number: "05",
    name: "Lane Detection Automation",
    category: "Computer Vision / Robotics",
    role: "Developer",
    year: "2024",
    description:
      "A robot that spots lane lines and figures out which way the road turns.",
    status: "published",
    needsVerification: false,
    technologies: ["Python", "OpenCV", "NumPy", "Tkinter", "HTTP requests"],
    focus: [
      "Classical computer vision",
      "Perspective transforms",
      "Edge detection",
      "Hough line detection",
      "Network-based control",
    ],
    features: [
      "Recorded and live video processing",
      "Yellow lane color filtering",
      "Bird's-eye perspective transform",
      "Grayscale + Canny edge detection",
      "Probabilistic Hough line detection",
      "Slope- and position-based lane filtering",
      "Lane-center estimation",
      "Turn prediction (left / right / straight)",
      "Lane overlay projected back onto the frame",
      "Tkinter control panel with live video",
      "Movement commands sent to the robot over HTTP",
      "Account login and per-user command log",
    ],
    metrics: [],
    links: {
      github: "https://github.com/adamsaldev/autonomous-lane-detection-client",
      demo: null,
    },
    repositories: [
      {
        label: "autonomous-lane-detection-client",
        href: "https://github.com/adamsaldev/autonomous-lane-detection-client",
        note: "The full lane pipeline on recorded road video — perspective warp, lane lines, and turn calls.",
      },
      {
        label: "autonomous-robot-client",
        href: "https://github.com/adamsaldev/autonomous-robot-client",
        note: "Live camera feed from the robot, line detection, and buttons that send movement commands to its Flask API.",
      },
    ],
    media: {
      hero: {
        src: "/projects/autonomous-vision/grid.jpg",
        label: "Lane Detection Automation — Hero",
        alt: "Four dashcam frames with the detected lane lines in cyan and the lane center in red: a highway at sunset twice, a road at night and a tunnel",
        frame: "wide",
      },
      gallery: [
        {
          src: "/projects/autonomous-vision/lane-detection-output.mp4",
          poster: "/projects/autonomous-vision/lane-detection-poster.jpg",
          label: "Lane Detection Output",
          alt: "Looping clip of the lane-detection overlay tracking both lane lines on a highway",
          frame: "desktop",
        },
        {
          src: "/projects/autonomous-vision/night-drive-output.mp4",
          poster: "/projects/autonomous-vision/night-drive-poster.jpg",
          label: "Night Drive",
          alt: "Looping clip of the lane-detection overlay tracking the lane lines through tunnels and highway at night",
          frame: "desktop",
        },
        // TODO(PORTFOLIO): Add a screenshot of the Tkinter control panel
        {
          src: "/projects/autonomous-vision/robot-control-interface.png",
          label: "Robot Control Interface",
          alt: "Robot control panel with live video and movement buttons", // TODO(PORTFOLIO): describe the real image
          frame: "desktop",
        },
      ],
    },
    caseStudy: {
      article: {
        "lede": "Can a robot follow a road using nothing but a camera and some geometry, with no machine learning? That was the question. The answer is a pipeline that finds lane lines in every frame, works out where the middle of the lane is, decides whether the road bends left, right or runs straight. The first version runs on recorded road video. The second runs on a robot's live camera, with a control panel that drives it over HTTP.",
        "chapters": [
          {
            "kicker": "Daytime",
            "heading": "Reading the road frame by frame",
            "body": [
              "Each frame gets warped into a bird's-eye view, filtered for lane colors, run through edge detection, and searched for straight segments with a Hough transform. Segments that point the wrong way or sit in the wrong place are thrown out. What survives becomes two lane lines, a center, and a turn call, all drawn back onto the original video."
            ],
            "figures": [
              {
                "src": "/projects/autonomous-vision/lane-detection-output.mp4",
                "width": 960,
                "height": 600,
                "alt": "Lane detection output on a daytime road: detected lane lines and the lane center drawn over the video with the turn direction",
                "caption": "The real output on recorded road video: lanes, center and turn call, drawn live.",
                "poster": "/projects/autonomous-vision/lane-detection-poster.jpg"
              }
            ]
          },
          {
            "kicker": "Night",
            "heading": "Then the hard version: night and tunnels",
            "body": [
              "Night driving breaks the easy assumptions. Headlights wash out the road, and tunnel lights tint everything orange. Tuning the color mask and the line filters so the same pipeline holds up in the dark is most of what made this project interesting. You can see each stage of that pipeline, on a real tunnel frame, further down."
            ],
            "figures": [
              {
                "src": "/projects/autonomous-vision/night-drive-output.mp4",
                "width": 960,
                "height": 600,
                "alt": "Lane detection output on a night drive, tracking lane lines through darkness and tunnel lighting",
                "caption": "The same pipeline on a night drive, through a tunnel.",
                "poster": "/projects/autonomous-vision/night-drive-poster.jpg"
              }
            ]
          }
        ]
      },
      overview: {
        body: [
          "This one went through two versions. The first runs on recorded road video — it picks out the lane lines, finds the middle of the lane, guesses if the road is turning left, right, or going straight, and draws all of that back on the video.",
          "The second version does it on a live camera feed from the robot and adds a control panel (Tkinter) that sends movement commands to the robot over HTTP.",
        ],
      },
      architecture: {
        sources: ["Video / Camera Feed"],
        pipeline: [
          "Image Preprocessing",
          "Perspective Transformation",
          "Edge Detection",
          "Hough Line Detection",
          "Lane Filtering",
          "Lane Geometry",
          "Steering / Turn Decision",
          "Robot Control Interface",
        ],
        caption: null,
        // Real stage outputs from video.py on one tunnel frame of the night clip
        steps: [
          {
            src: "/projects/autonomous-vision/steps/tunnel-1-input.jpg",
            label: "Input frame",
            caption: "One raw frame from the night drive, inside a tunnel.",
            alt: "Dashcam frame inside a dim road tunnel with two lane lines and a row of ceiling lights",
            frame: "desktop",
          },
          {
            src: "/projects/autonomous-vision/steps/tunnel-2-yellow-mask.jpg",
            label: "Yellow color mask",
            caption: "Pixels in the yellow range get brightened. The tunnel lights tint the lane lines warm, so they pass.",
            alt: "Black mask with the two lane lines showing as thin white streaks",
            frame: "desktop",
          },
          {
            src: "/projects/autonomous-vision/steps/tunnel-3-window.jpg",
            label: "Perspective window",
            caption: "Auto-calibrated from the vanishing point and my own lane's two lines.",
            alt: "The same tunnel frame with a cyan trapezoid over the lane marking the region that gets warped",
            frame: "desktop",
          },
          {
            src: "/projects/autonomous-vision/steps/tunnel-4-birdseye.jpg",
            label: "Bird's-eye warp",
            caption: "That window warped to a top-down view, so the lanes run straight up.",
            alt: "Top-down view of the road with two near-vertical lane lines",
            frame: "tall",
          },
          {
            src: "/projects/autonomous-vision/steps/tunnel-5-edges.jpg",
            label: "Canny edges",
            caption: "Grayscale, then Canny keeps only the sharp edges.",
            alt: "Thin white edge outlines on black, mostly along the lane lines",
            frame: "tall",
          },
          {
            src: "/projects/autonomous-vision/steps/tunnel-6-hough.jpg",
            label: "Hough lines",
            caption: "Near-vertical segments, sorted into left (blue) and right (red). The middle blue one is a seam in the road, too far from the lane to be kept.",
            alt: "Top-down road with blue segments on the left lane and on a seam in the middle, and red segments on the right lane",
            frame: "tall",
          },
          {
            src: "/projects/autonomous-vision/steps/tunnel-7-lanes.jpg",
            label: "Tracked lanes",
            caption: "Smoothed lane lines and the lane center, which drives the turn call.",
            alt: "Top-down road with two cyan lane lines and a red center line between them",
            frame: "tall",
          },
          {
            src: "/projects/autonomous-vision/steps/tunnel-8-warp-back.jpg",
            label: "Warped back",
            caption: "The overlay run through the inverse warp, back into the camera's view.",
            alt: "Cyan lane lines and a red center line in perspective on a black background",
            frame: "desktop",
          },
          {
            src: "/projects/autonomous-vision/steps/tunnel-9-final.jpg",
            label: "Final overlay",
            caption: "Added onto the original frame.",
            alt: "The tunnel frame with cyan lane lines and a red center line drawn on the road",
            frame: "desktop",
          },
        ],
        body: [
          "The images below are the real output of each step on one frame of the night drive.",
          "The original version had the perspective window hardcoded for one camera and judged every frame on its own, so on new footage the lines would glitch. Now it calibrates the window itself every few frames, only looks for each lane near where it was last frame, and takes a median over the last few detections so a bad frame or two can't make the lines jump. If a lane drops out or wanders off, it's rebuilt from the other one using the lane width.",
          "The demo footage is two dashcam clips (a sunset highway and a night drive), not my original road video. The live robot version runs a simpler take on the camera feed: grayscale, blur, Canny, Hough, and a slope filter.",
        ],
      },
      hardware: {
        body: [
          "The live version ran on a small tank robot built from a [XiaoR Geek TH tank chassis kit](https://www.robotshop.com/products/xiaor-geek-xiaor-geek-th-tank-chassis-compatiable-arduino-raspberry-pi-robot-car-chassis-kit-with-dc-motor), with a [Raspberry Pi 1 Model B+](https://www.adafruit.com/product/1914), a battery pack, and a cheap webcam on top.",
          "The Pi didn't do any of the vision work. It ran a small live API that streamed the webcam feed to my computer, the computer ran the lane detection and worked out the movement commands, and those got sent back to the robot to drive it.",
          "The prototype had the webcam taped straight onto the chassis. For the final robot at the end of the class we 3D printed a stand for it. We were working with really cheap equipment, so the stand cut down the vibration and raised the camera up for a clearer view of the lines.",
        ],
        photos: [
          {
            src: "/projects/autonomous-vision/robot-prototype.jpg",
            label: "Prototype",
            alt: "Prototype tank robot on a desk: gold tracked chassis with a Raspberry Pi and a Logitech webcam taped on top",
            frame: "photo",
          },
          {
            src: "/projects/autonomous-vision/robot-final.jpg",
            label: "Final robot",
            alt: "Final tank robot from above, with the Raspberry Pi on the chassis and the webcam mounted on a tall black 3D-printed stand",
            frame: "photo",
          },
          {
            src: "/projects/autonomous-vision/robot-final-side.jpg",
            label: "Final robot, side view",
            alt: "Side view of the final tank robot on a classroom floor, with the webcam on top of the 3D-printed stand",
            frame: "photo",
          },
        ],
      },
      challenges: {
        // TODO(PORTFOLIO): Add 2–3 real challenges and how you solved them.
        items: [],
        body: [],
        todo: [
          "What was hard in practice — noisy lines, choosing thresholds, lighting, latency between video and commands?",
        ],
      },
      learned: {
        body: [
          "This is where I learned how to work with images in code. A frame is really just a grid of numbers, so you can filter it, mask it, and warp it however you want, and I got into the core image processing tools for that: color thresholds, edge detection, and Hough transforms.",
          "A lot of it ended up being linear algebra too. The bird's-eye view is a perspective transform matrix, and finding the lanes came down to fitting lines, solving for where they cross, and approximating where the lane really is from a bunch of noisy segments.",
        ],
      },
    },
  },

  // -------------------------------------------------------------------------
  // 06 — DISTRIBUTED BINARY DATA SORTER
  // Three repos, one project: multinode sorter (v1) → binary merge utility
  // (experiment) → binary-optimized sorter (final, primary).
  // -------------------------------------------------------------------------
  {
    slug: "distributed-data-sorter",
    number: "06",
    name: "Distributed Binary Data Sorter",
    category: "Distributed Computing / Data Processing",
    role: "Developer",
    year: "2026",
    description:
      "Sorts huge lists of numbers across multiple machines, all in binary.",
    status: "published",
    needsVerification: false,
    technologies: ["Python", "Dispy", "struct", "threading"],
    focus: [
      "Distributed computing",
      "Worker nodes",
      "Binary file I/O",
      "Synchronization",
      "Incremental merging",
    ],
    features: [
      "Streams the input and packs chunks into 4-byte integers",
      "Submits each chunk to worker nodes as soon as it's ready",
      "Workers sort chunks read from shared storage",
      "Sorted results written back in binary",
      "Pairwise merging as jobs complete",
      "Lock-protected merge queue across job callbacks",
      "Per-job error reporting",
      "Final merge converts to text output",
    ],
    metrics: [],
    links: {
      github: "https://github.com/adamsaldev/bin-opt-multinode-data-sorter-py",
      demo: null,
    },
    repositories: [
      {
        label: "bin-opt-multinode-data-sorter-py",
        href: "https://github.com/adamsaldev/bin-opt-multinode-data-sorter-py",
        note: "Final version — binary chunks, sorting across machines, merging as results come in.",
      },
      {
        label: "multinode-data-sorter",
        href: "https://github.com/adamsaldev/multinode-data-sorter",
        note: "Version 1 — text chunks sorted across machines and merged on the coordinator.",
      },
      {
        label: "binary-merge-py",
        href: "https://github.com/adamsaldev/binary-merge-py",
        note: "Side experiment — merging sorted number files straight in binary.",
      },
    ],
    media: {
      hero: {
        src: "/projects/distributed-sorter/run-summary.jpg",
        label: "Distributed Sorter — Run Summary",
        alt: "Terminal output of a local run: a 1,000,000-number input split into 150 binary chunks, each chunk sorted and merged as it comes back, ending in a summary of 999,900 numbers sorted in 17.28 seconds",
        frame: "wide",
      },
      gallery: [
        // TODO(PORTFOLIO): Add a recording of a multinode run
        {
          src: "/projects/distributed-sorter/multinode-demo.mp4",
          label: "Multinode Demo",
          alt: "Recording of a distributed sort across worker nodes",
          frame: "desktop",
        },
        // TODO(PORTFOLIO): Add a screenshot of real terminal output
        {
          src: "/projects/distributed-sorter/terminal-output.png",
          label: "Terminal Output",
          alt: "Coordinator terminal output during a sort", // TODO(PORTFOLIO): describe the real image
          frame: "desktop",
        },
      ],
    },
    caseStudy: {
      article: {
        "lede": "How do you sort a file of numbers too big to handle comfortably on one machine? Split it up, sort the pieces on other machines at the same time, and merge the results back together. This project builds that from scratch in Python, then makes it faster by never leaving binary.",
        "chapters": [
          {
            "kicker": "How it works",
            "heading": "Sorting starts before the file is even read",
            "body": [
              "One machine, the coordinator, streams the input instead of loading it all at once. Each chunk is packed into 4-byte integers with Python's struct module and sent to worker machines with Dispy the moment it's ready, so the first workers are sorting while the coordinator is still reading.",
              "As each sorted chunk comes back, a callback adds it to a lock-protected queue, and finished chunks are merged two at a time while the rest are still running. Numbers stay binary through every merge and only become text at the very end. On a local run, a million-number file split into 150 chunks sorted in about 17 seconds."
            ]
          }
        ]
      },
      overview: {
        body: [
          "One machine (the coordinator) breaks a big file of numbers into chunks and sends them out to worker machines with Dispy. Each worker sorts its chunk, and the coordinator merges finished chunks two at a time while the rest are still running.",
          "In the final version everything stays in binary — numbers get packed into 4-byte ints before they're sent out and stay that way through every merge, until the very end when it's written out as text.",
        ],
      },
      architecture: {
        sources: ["Input dataset"],
        pipeline: [
          "Chunk + pack to binary",
          "Dispatch jobs (Dispy)",
          "Sort on worker nodes",
          "Incremental binary merge",
          "Final text output",
        ],
        caption: "Sorting pipeline",
        body: [
          "The coordinator reads the input as it goes instead of loading it all at once, packs each chunk with Python's struct module, and sends it off right away — so workers start sorting before the whole file has even been read. Every time a job finishes, a callback adds its output to a queue and merges pairs of files, with a lock so callbacks don't step on each other.",
        ],
      },
      evolution: {
        body: [
          "I built this in three steps: get a distributed sort working, figure out where it was doing extra work, test a fix on its own, then put it back in.",
        ],
        stages: [
          {
            stage: "Version 1",
            name: "Multinode Data Sorter",
            href: "https://github.com/adamsaldev/multinode-data-sorter",
            points: [
              "Split a big text file into chunks on shared storage",
              "Sent the sorting work out to multiple worker machines",
              "Merged the sorted files back on the coordinator — but every merge had to read and rewrite each number as text",
            ],
          },
          {
            stage: "Experiment",
            name: "Binary Merge Utility",
            href: "https://github.com/adamsaldev/binary-merge-py",
            points: [
              "Merged two sorted files of numbers straight in binary",
              "Compared the raw 4-byte values instead of reading text lines",
            ],
          },
          {
            stage: "Optimized version",
            name: "Binary-Optimized Multinode Data Sorter",
            href: "https://github.com/adamsaldev/bin-opt-multinode-data-sorter-py",
            points: [
              "Turn chunks into binary",
              "Send binary chunks to workers as soon as they're ready",
              "Sort on the workers",
              "Merge the binary results as each job finishes",
              "Write the final result out as text",
            ],
          },
        ],
      },
      performance: {
        metrics: [],
        // Measured on 2026-10-07 with ~/Desktop/sort-demo/bench/bench.py (results.json there).
        comparison: {
          title: "Sorting 1,000,000 numbers, three ways",
          setup:
            "Same 1,000,000 random integers, 160 chunks, all on my MacBook Pro (14 cores) acting as both coordinator and worker. Median of 3 runs (the one-process run ran once). Every output was checked: sorted, nothing missing.",
          rows: [
            {
              label: "Python sorted()",
              detail: "Built-in sort, one process — reference",
              median: 0.34,
              trials: [0.35, 0.34, 0.34],
              baseline: true,
            },
            {
              label: "Binary pipeline, distributed",
              detail: "Bubble sort on workers, binary merges",
              median: 19.0,
              trials: [18.59, 19.0, 19.28],
              highlight: true,
            },
            {
              label: "Binary pipeline, one process",
              detail: "Same pipeline, chunks sorted one at a time",
              median: 106.35,
              trials: [106.35],
            },
          ],
          note: "Distributed times start once the cluster is up.",
        },
        body: [
          "I timed three setups on the same million numbers on my laptop. Spreading the work across 14 cores made the pipeline about 5.6× faster than running it in one process — 106 seconds down to 19.",
          "Python's built-in sorted() still beats both at 0.34 seconds. The workers use bubble sort, so the interesting part here is the pipeline, not the sorting algorithm.",
        ],
      },
      learned: {
        body: [
          "The big thing I learned is that making something faster isn't only about a better algorithm. A lot of it is about where the work happens. Splitting the job across machines, letting workers start sorting while the coordinator is still reading the file, and merging results as they come in all cut down on time spent waiting.",
          "Same idea between systems: keeping the data in binary as it moves between the coordinator and the workers, instead of converting it back and forth, saved work at every step.",
        ],
      },
    },
  },
];

// ---------------------------------------------------------------------------
// About — hobbies shown in the intro
// ---------------------------------------------------------------------------

export const about = {
  /** Personal interests, shown in the intro's "Interests" row. */
  hobbies: ["Piano", "Art", "Football"],
};

// ---------------------------------------------------------------------------
// Polaroids — photo row at the bottom of the home page
// ---------------------------------------------------------------------------

export interface Polaroid {
  /** Path under /public. Portrait photos look best (shown at 5:6). */
  src: string;
  alt: string;
}

export const polaroids: Polaroid[] = [
  {
    src: "/polaroids/01.jpg",
    alt: "Selfie with a Florida Gators player on the field at Ben Hill Griffin Stadium after a night game",
  },
  {
    src: "/polaroids/02.jpg",
    alt: "Fisheye shot of me and another player standing by a stage at an outdoor football event",
  },
  {
    src: "/polaroids/03.jpg",
    alt: "On stage holding a first-place Tell the Story award, shown on a big screen",
  },
  {
    src: "/polaroids/04.jpg",
    alt: "Standing in front of the Lincoln Memorial statue at night",
  },
  {
    src: "/polaroids/05.jpg",
    alt: "Two friends in white button-up shirts posing together at a party",
  },
  {
    src: "/polaroids/06.jpg",
    alt: "Holding gavels and a Best Delegate certificate at ILMUNC XLII, a Model UN conference",
  },
  {
    src: "/polaroids/07.jpg",
    alt: "Night street photo in front of lit-up downtown towers and palm trees",
  },
  {
    src: "/polaroids/08.jpg",
    alt: "Walking down a neon-lit hallway past a glowing Gossip Wall sign",
  },
];

// ---------------------------------------------------------------------------
// Contact
// ---------------------------------------------------------------------------

export const contact = {
  heading: "Get in touch.",
  body: "Want to talk about something I've built, or something you're building?",
  /** Appended to `body` only when `personal.email` is set. */
  emailLine: "Email's the fastest way to reach me.",
};

// ---------------------------------------------------------------------------
// Site / SEO
// ---------------------------------------------------------------------------

export const seo = {
  title: "Adam Saleh — Software Engineer",
  description:
    "Computer Engineering student at the University of Florida building software across mobile, data, and systems engineering.",
  // TODO(PORTFOLIO): Set NEXT_PUBLIC_SITE_URL once you have a production domain.
  // Canonical URLs and absolute Open Graph URLs are derived from it.
};
