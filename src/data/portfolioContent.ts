/* ==========================================================================
   SINGLE SOURCE OF TRUTH for portfolio content.
   Portfolio.tsx renders this data, and the "Ask about Bernardino" chatbot
   answers from it — edit here and both stay in sync automatically.
   ========================================================================== */

export type CompetitionCard = {
  title: string; badge: string; date: string; description: string; tags: string[];
  image?: string; images?: string[]; imagePositions?: string[];
  subtitle?: string; pmTags?: string[]; angle?: string; liveDemo?: string;
  article?: string; articleLabel?: string;
  /* Plain-text label for a card with no public demo, e.g. "Demo and deck on request". */
  note?: string;
  imgPos?: string;
  /* Title of a project in `projects`. When set, "Read more" opens that project's
     full write-up (with this result as the badge) instead of this card's own text. */
  project?: string;
  /* Leaderboard: what was built (big), where (small), and the placing.
     rank sorts the board (1 = winner); place/field are what's displayed. */
  short: string; event: string; place: string; field: string; rank: number;
  caseStudy?: {
    problem: string; users: string; role: string; productDecision: string;
    aiWorkflow: string; impact: string; learned: string;
  };
};

export type Experience = {
  title: string; company: string; period: string; logo?: string;
  bullets: string[]; angle?: string; tags: string[];
  /* Career rail: short name on the timeline, one-line focus, and which of
     DATA / AI / PRODUCT the role leaned on (lit up under the role). */
  short: string; focus: string; lanes: ("data" | "ai" | "product")[];
  links?: { href: string; label: string }[];
  /* Company website: the company name on the card links here. */
  url?: string;
  /* Optional long write-up, shown under "Read the full story" on the card. */
  story?: { heading: string; body?: string; points?: string[] }[];
};

export type Project = {
  /* "self" = something I built on my own, "school" = coursework. The projects
     section shows one reel for each. */
  kind: "self" | "school";
  /* Label chips on the card: which of AI / PRODUCT / DATA the project is about. */
  lanes: ("ai" | "product" | "data")[];
  title: string; date: string; description: string; tags: string[]; image?: string; images?: string[];
  imagePositions?: string[]; imageFit?: "contain";
  liveDemo?: string; github?: string; problem?: string; productDecision?: string; pmTags?: string[];
  /* Plain-text label shown instead of a link, e.g. "Private — walkthrough on request". */
  note?: string;
  /* Optional short line for the project card. Falls back to productDecision. */
  blurb?: string;
  /* Optional one-line tagline shown under the title on the card. */
  tagline?: string;
  /* For projects that are still being built. Shows a status pill on the card
     and a status board in the write-up. */
  status?: {
    label: string;          // "In progress"
    updated: string;        // "Oct 2026"
    shipped: string[];
    inProgress: string[];
    next: string[];
  };
  /* Key decisions and honest limitations, shown in the write-up. */
  decisions?: string[];
  limitations?: string[];
  /* Pain point → solution rows, shown as a compact two-column table. */
  built?: [string, string][];
  /* One line on how it's tested, shown under "Stack and testing". */
  testing?: string;
};

export type PersonalTool = {
  name: string;
  /* Letters shown in the gear hub. Falls back to the first letters of the name. */
  short?: string;
  tagline: string;
  description: string;
  builtWith: string[];
  /* One line under the "Built with" chips. */
  builtNote?: string;
  tags: string[];
  /* Screenshot or mockup in /public. Shown 16:9 at the top of the card. */
  image?: string;
  imageAlt?: string;
  /* Optional. The "View on GitHub" button only renders when this is set. */
  url?: string;
};

export type CommunityEvent = {
  title: string; date: string; description: string; tags: string[];
  image?: string; link?: string;
};

export type VolunteerProject = {
  title: string; org: string; date: string; location: string;
  description: string; tags: string[];
  images: string[]; imagePositions?: string[];
};

export type LeadershipRole = {
  title: string; org: string; date: string; location: string;
  bullets: string[]; tags: string[];
  images: string[]; imagePositions?: string[];
  /* Label on the leadership map node */
  short: string;
};

export type Testimonial = {
  name: string; title: string; image: string; text: string;
};

/* ---------- Profile (used by hero, contact, and the chatbot) ---------- */

export const profile = {
  name: "Bernardino Lintang",
  headline: "AI Product Builder",
  tagline: "I build AI products that survive real users.",
  location: "Singapore",
  /* Hero subline. */
  intro:
    "Final-year NUS BSc (Hons) Data Science & Analytics student and AI/data product builder — five internships across IBM Consulting, HTX, CPF Board, Crayon Data and Superbank. Seeking Jul 2027 graduate roles in AI product, product analytics and applied AI.",
  about: [
    "I'm a final-year BSc (Hons) Data Science & Analytics student at NUS and an AI/data product builder. I've done five internships across IBM Consulting, HTX, CPF Board, Crayon Data and Superbank, working from requirements and product decisions through to data pipelines and production GenAI.",
    "I treat every model as a constrained tool that needs schema enforcement, evaluation, and failure modes designed before the first line of inference code. That is how I've shipped LLM ingestion pipelines that replace manual workflows and RAG systems that give policy-aligned answers.",
  ],
  /* Confirmed by Bernardino: a four-year Honours degree. No classification is stated, on purpose. */
  degree: "Bachelor of Science (Honours) in Data Science & Analytics, National University of Singapore (NUS)",
  studyPeriod: "Aug 2023 – Jun 2027",
  education:
    "BSc (Hons) Data Science & Analytics (four-year Honours degree), National University of Singapore (NUS) · Aug 2023 – Jun 2027.",
  targetRoles:
    "Associate / Graduate / AI Product Manager, Product Analyst / Builder, and Applied AI / AI Solutions Engineer roles in tech, finance, e-commerce and venture building.",
  availability:
    "Graduating Jun 2027 · Available Jul 2027 for Associate/Graduate/AI Product Manager, Product Analyst/Builder and Applied AI roles in tech, finance, e-commerce and venture building.",
  email: "lintangbernardino@gmail.com",
  github: "https://github.com/bernardinolintang",
  linkedin: "https://www.linkedin.com/in/bernardino-lintang",
  /* No public resume on purpose: people are asked to email for it. */
  stats: [
    /* Confirmed: 1st of 86 teams (the site used to say 76). */
    { value: "1st / 86", label: "NUS Datathon 2026" },
    { value: "2nd / 87", label: "SCDF × Dell Challenge" },
    /* Replaces "4+ AI products shipped", which could not be backed with a list.
       7 = the unique live demos on this site that were opened and checked on 30 Dec 2026
       (IntelliCompany AI, SmartLogParser, BTO Lens, PathwaySG, COE Compass, CoverCraft, Eksplorasi).
       Update it if a demo is added, removed or goes offline. */
    { value: "7", label: "Live demos you can open" },
    /* Confirmed: the Crayon Data figure, already public (also in the NUS feature). */
    { value: "70%+", label: "Manual workflow reduced" },
  ],
};

/* ---------- Experience ---------- */

export const experiences: Experience[] = [
  {
    title: "Business Analyst Intern",
    company: "IBM Singapore Pte. Ltd. (IBM Consulting)",
    url: "https://www.ibm.com/",
    short: "IBM",
    focus: "Business analysis · enterprise AI",
    lanes: ["data", "ai", "product"],
    period: "Sep 2026 to Dec 2026 · Singapore",
    logo: "/ibm-logo.png",
    /* TODO(confirm with Bernardino): the brief asks for 2-3 QUANTIFIED outcomes for IBM, but the only numbers in
       the old copy (service/consumer counts, scenario/run counts) are employer-internal and are held back until
       cleared. Add real outcome metrics here (e.g. hours saved, accuracy, adoption) once confirmed. Nothing below
       is invented. */
    bullets: [
      "Delivered two AI proofs of concept in four months. The first, a meeting-intelligence app on IBM watsonx and MERaLiON, turned live, uploaded or pasted meetings into business requirements, user stories, acceptance criteria, decisions, action items and risks.",
      "The second, a code knowledge graph, mapped service and API dependencies for AI coding agents through MCP, with an evaluation comparing agent performance with and without the graph.",
      "Worked with business and technical stakeholders to turn unclear problems into requirements, user stories, acceptance criteria and priorities.",
    ],
    angle: "Started from the business problem, mapped the technical dependencies, then decided how to measure whether the solution worked.",
    tags: ["IBM watsonx", "Neo4j", "MCP", "LLM Evaluation", "Requirements", "Stakeholder Engagement"],
    story: [
      {
        heading: "AI-powered meeting intelligence platform",
        body: "Important information gets scattered across meeting discussions, which makes it hard to track decisions, set ownership, and turn conversations into development tasks. I designed and built workflows that helped Business Analysts organise discussions into structured outputs for requirements documentation and stakeholder follow-up. Built with IBM watsonx, MERaLiON, IBM Cloudant and IBM Code Engine.",
      },
      {
        heading: "Enterprise AI code intelligence and knowledge graph",
        body: "A small code change in enterprise software can affect backend services, frontend API calls, asynchronous messages and database interactions. This proof of concept combined deterministic source-code parsing, a Neo4j knowledge graph and the Model Context Protocol (MCP) so AI coding agents could see those dependencies and assess change impact.",
        points: [
          "Extracted methods, classes, API relationships and service dependencies with Tree-sitter and Java parsing",
          "Built Neo4j graph representations for dependency tracing and change-impact analysis",
          "Traced HTTP and Kafka communication paths between services",
          "Automated indexing with GitHub Actions for repeatable code analysis",
          "Compared graph-based approaches for enterprise code understanding",
          "Designed an evaluation comparing agents with and without graph-based MCP access, measuring accuracy, execution time, token use, tool use and failure patterns",
        ],
      },
      {
        heading: "Business analysis and solution design",
        points: [
          "Gathered and clarified requirements with business and technical stakeholders",
          "Analysed existing processes to find inefficiencies and opportunities",
          "Turned ambiguous problems into structured requirements, user stories, acceptance criteria and priorities",
          "Supported technical research, solution comparisons, documentation and cross-functional discussions",
          "Weighed system dependencies, feasibility, maintainability and risk when evaluating solutions",
        ],
      },
      {
        heading: "What I took away",
        body: "How to work between business and engineering: understand the business problem first, examine the technical dependencies, design a practical solution, and define how to judge whether it works. It reinforced my interest in AI products that are technically sound, useful to the people using them, and grounded in real operational needs.",
      },
    ],
  },
  {
    title: "Data Engineer Intern",
    company: "Home Team Science and Technology Agency (HTX)",
    url: "https://www.htx.gov.sg/",
    short: "HTX",
    focus: "AI infrastructure",
    lanes: ["data", "ai"],
    period: "May 2026 to Aug 2026 · Singapore",
    logo: "/htx-logo.png",
    bullets: [
      "Built an enterprise RAG pipeline for an internal AI data platform, covering document and image ingestion, chunking, embedding generation, Milvus vector retrieval, and reranking across text and image models.",
      "Validated embedding, reranking and image-text model services against retrieval-quality requirements, and documented platform issues for the engineering team.",
    ],
    angle: "Translated data scientist and AI engineer needs into reliable pipelines they can build on, not just scripts.",
    tags: ["Python", "SQL", "IaC", "CI/CD", "Docker"],
  },
  {
    title: "GenAI Product Development Intern",
    company: "CPF Board",
    url: "https://www.cpf.gov.sg/",
    short: "CPF",
    focus: "GenAI product",
    lanes: ["ai", "product"],
    period: "Jan 2026 to May 2026 · Singapore",
    logo: "/cpf-logo.png",
    bullets: [
      "Designed and deployed LLM-assisted workflows that improved response quality, consistency, and operational efficiency for a public-sector service team.",
      "Built and optimised retrieval-augmented generation (RAG) pipelines, applying prompt engineering and evaluation techniques to keep responses policy-aligned and accurate.",
      "Established evaluation frameworks to measure model accuracy, retrieval precision, and alignment with business requirements.",
    ],
    angle: "Designed LLM workflows around what service agents actually struggle with, balancing accuracy, trust, and policy alignment.",
    tags: ["Python", "FastAPI", "OpenAI", "RAG", "Next.js", "PostgreSQL", "MongoDB"],
  },
  {
    title: "AI Engineer Intern",
    company: "Crayon Data",
    url: "https://crayondata.ai/",
    short: "Crayon Data",
    focus: "Applied AI · LLM pipelines",
    lanes: ["data", "ai"],
    period: "Dec 2025 to Jan 2026 · Chennai, India",
    logo: "/crayon-data-logo.jpg",
    bullets: [
      "Designed and shipped an LLM ingestion pipeline converting unstructured offer data into structured, production-ready datasets, cutting manual processing effort by 70%+.",
      "Built validation and regeneration layers enforcing schema consistency, mandatory fields, and safe re-generation for business users.",
      "Implemented deduplication, deterministic ID assignment, and referential integrity logic to support scalable ingestion across markets.",
    ],
    angle: "Turned a manual operational bottleneck into a tool business users can trust, with validation and safe regeneration built in.",
    tags: ["Python", "LLM", "Agentic AI", "Production Integration"],
    links: [
      { href: "https://chs.nus.edu.sg/2026/05/04/from-jakarta-to-chennai/", label: "NUS feature" },
    ],
  },
  {
    title: "Operations (Data Science) Intern",
    company: "Superbank",
    url: "https://www.superbank.id/en/",
    short: "Superbank",
    focus: "Data science · fraud",
    lanes: ["data"],
    period: "May 2025 to Aug 2025 · Jakarta, Indonesia",
    logo: "/superbank-logo.webp",
    bullets: [
      "Built Snowflake SQL pipelines and Python workflows to flag suspicious account activity, reducing potential fraud exposure by 20%.",
      "Engineered 200+ detection features (device mismatch, high-frequency bursts, OS anomalies) fed into the production anomaly model.",
      "Optimised queries on 50M+ record datasets by modularising complex scripts, improving processing efficiency by ~40%.",
      "Collaborated directly with risk analysts and business stakeholders to align pipeline outputs with operational decision-making.",
    ],
    angle: "Built fraud signals around what risk analysts actually need to act on, not just model metrics.",
    tags: ["Python", "SQL", "Snowflake"],
    links: [
      { href: "https://www.linkedin.com/feed/update/urn:li:activity:7369261981427511296/", label: "LinkedIn post" },
      { href: "https://chs.nus.edu.sg/2026/05/04/from-jakarta-to-chennai/", label: "NUS feature" },
    ],
  },
];

/* ---------- Competitions ---------- */

export const competitions: CompetitionCard[] = [
  {
    title: "BlazeReport: SCDF × Dell Lifesavers Innovation Challenge",
    short: "BlazeReport",
    event: "SCDF × Dell Lifesavers Innovation Challenge",
    place: "2nd",
    field: "87 teams",
    rank: 2,
    badge: "1st Runner-Up · 87 teams",
    date: "Jul 2026",
    subtitle: "AI fire investigation reporting system for SCDF officers.",
    /* TODO(Bernardino): no public demo, video or deck link yet. Add liveDemo / article here when you have one and delete this note. */
    note: "No public demo yet. Demo video and deck available on request.",
    description:
      "Built with Team Komodo Tech, BlazeReport helps officers turn voice notes, witness statements, scene photos, floor plans, and supporting documents into a structured fire investigation report. MERaLiON handles multilingual transcription (including Cantonese in the live demo), an LLM drafts the structured report, and fire pattern analysis runs on cluster, deployed on OpenShift.",
    tags: ["MERaLiON", "LLM", "OpenShift", "Agentic AI", "Speech-to-Text"],
    pmTags: ["AI PM", "Workflow Design", "Human in the loop", "GovTech", "User Testing"],
    images: [
      "/scdf%20(2).png",
      "/scdf%20(1).jpg",
      "/scdf%20(1).png",
      "/scdf%20(11).jpg",
      "/scdf%20(15).jpg",
      "/scdf%20(16).jpg",
      "/scdf%20(17).jpg",
      "/scdf%20(18).jpg",
      "/SCDF%20Hackathon%20Slides%20Start.jpg",
      "/SCDF%20Hackathon%20Slides%20End.jpg",
    ],
    imagePositions: [
      "center center",  // scdf (2) — main group photo
      "center 38%",     // scdf (1).jpg — portrait stage shot
      "center 45%",     // scdf (1).png — wide group on stage
      "center center",  // scdf (11) — presentation
      "center 75%",     // scdf (15) — portrait stage shot
      "center center",  // scdf (16) — team with awards
      "center 40%",     // scdf (17) — portrait stage shot
      "center center",  // scdf (18) — demo scene
      "center center",  // slides start
      "center center",  // slides end
    ],
    caseStudy: {
      problem:
        "Fire investigators capture evidence across many formats, from voice notes and photos to floor plans and burn charts. Then they spend hours rewriting and reconnecting everything into a final report.",
      users:
        "Tested with 20+ SCDF officers across frontline commanders, staff officers, and fire investigators.",
      role: "Team lead · Product strategy · Workflow design · AI integration · Pitch",
      productDecision:
        "Designed a human in the loop workflow where AI drafts, but officers review, correct, and approve before export. That way the tool speeds officers up without replacing their judgement.",
      aiWorkflow:
        "Local speech transcription (MERaLiON), field extraction, photo intelligence, and report QA, all chosen around secure on cluster deployment constraints rather than raw model capability.",
      impact:
        "Turned scattered field evidence into a connected report workflow, from scene capture through to commander review.",
      learned:
        "In GovTech, trust and reviewability matter more than automation. Officers adopt AI faster when it stays a draft they control.",
    },
  },
  {
    /* One name everywhere: "IntelliCompany AI" is what the live demo calls itself. */
    title: "NUS Datathon 2026: IntelliCompany AI",
    short: "IntelliCompany AI",
    event: "NUS Datathon 2026",
    place: "1st",
    /* Confirmed: 86 teams (the site used to say 76). */
    field: "86 teams",
    rank: 1,
    badge: "1st Place · 86 teams",
    date: "Feb 2026",
    subtitle: "Company intelligence that turns raw firmographic data into decisions.",
    description:
      "Problem: Corporate benchmarking platforms rely on static industry codes and global averages, making it difficult to contextualise firm performance or detect early operational risk.\n\nApproach: Built IntelliCompany AI, an end-to-end company intelligence system using feature engineering and mixed-type clustering (K-Prototypes) to segment 8,559 companies across 3 countries. Engineered 20+ operational and IT-related features and validated cluster quality using silhouette score, PCA, and statistical profiling. Developed a constrained AI Analyst using Llama 3.3 70B (Groq) with retrieval-augmented prompting and strict guardrails for grounded, non-hallucinatory explanations through a React + FastAPI dashboard.\n\nResult: 1st of 86 teams. Interpretable, data-grounded benchmarking that turns raw firmographic data into defensible strategic insight.",
    tags: ["K-Prototypes", "Llama 3.3 70B", "scikit-learn", "PCA", "FastAPI", "React", "Docker"],
    pmTags: ["Product Strategy", "AI Evaluation", "Data Modelling", "Decision Support"],
    image: "/nus-datathon-2026.jpg",
    liveDemo: "https://nus-datathon-2026.vercel.app/",
    /* The real competition data (8,559 companies) is sensitive, so the public demo runs on a 1,495-company sample. */
    note: "The live demo runs on a 1,495-company sample, because the real competition data (8,559 companies) is confidential.",
    caseStudy: {
      problem:
        "Analysts benchmark firms against static industry codes and global averages, which hides real operational differences and early risk signals.",
      users: "Strategy and analyst teams who need defensible, explainable comparisons they can stand behind, not a black box.",
      role: "Data modelling · AI evaluation · Product framing · Dashboard UX",
      productDecision:
        "Constrained the AI Analyst with retrieval-augmented prompting and guardrails so every explanation is grounded in the data, prioritising trustworthy answers over impressive-sounding ones.",
      aiWorkflow:
        "Mixed-type clustering to segment 8,559 companies, validated with silhouette score, PCA, and statistical profiling; a guarded Llama 3.3 70B layer for grounded, non-hallucinatory narratives.",
      impact:
        "1st of 86 teams. Interpretable, data-grounded benchmarking that turns firmographic data into strategy people can defend.",
      learned:
        "For decision-support AI, interpretability is the product. Users trust an answer they can trace back to the data.",
    },
  },
  {
    title: "Micron × AISG National AI Student Challenge: SmartLogParser",
    short: "SmartLogParser",
    event: "Micron × AISG National AI Student Challenge",
    place: "2nd",
    field: "17 teams",
    rank: 2,
    badge: "1st Runner-Up · 17 teams",
    date: "May 2026",
    description:
      "Problem: Semiconductor fabs run hundreds of machines, each producing logs in different formats (JSON, XML, CSV, syslog, key-value, plain text, binary) with no shared schema. Engineers manually interpret each vendor's syntax to diagnose faults, which is slow and brittle.\n\nApproach: Built SmartLogParser, an end-to-end pipeline that ingests, normalises, and structures tool logs across all major formats, with an LLM fallback layer (Groq + Ollama) for novel or malformed inputs. Implemented SHA-256 deduplication, a dead-letter queue, stability scoring, and golden-run baseline comparison for automatic drift detection. FastAPI + SQLAlchemy backend, React 18 + TypeScript frontend, Supabase PostgreSQL in production.\n\nResult: 1st Runner-Up of 17 teams. Turns hours of manual triage into an automated intelligence layer ready for anomaly detection and yield analysis.",
    tags: ["FastAPI", "SQLAlchemy", "React", "Supabase", "Groq API", "Ollama", "ETL"],
    angle: "Designed around engineers drowning in mismatched log formats by automating triage instead of adding another dashboard.",
    image: "/national%20ai%20challenge%202nd%20place.jpg",
    liveDemo: "https://smart-log-parser.vercel.app/",
  },
  {
    title: "MeDo Vibe Coding Hackathon: BTO Lens",
    short: "BTO Lens",
    event: "MeDo Vibe Coding Hackathon",
    place: "3rd",
    field: "40 teams",
    rank: 3,
    badge: "2nd Runner-Up · 40 teams",
    date: "Apr 2026",
    description:
      "Problem: BTO applicants make one of the largest financial decisions of their lives using static PDFs, flat floor plans, and forum threads, with no way to visualise what living in an unbuilt site will actually feel like.\n\nApproach: Built BTO Lens, an AI decision-support platform. Engineered a procedural 3D building-massing engine in Three.js that auto-generates block geometry from HDB storey count and site footprint, hour-by-hour sunlight/shadow simulation via SunCalc.js, a toggleable amenity layer via OneMap API, and a rules-based liveability scoring engine (0 to 100) re-weighted from natural-language input parsed by Claude API. Added a two-project side-by-side comparison with AI-generated trade-off narrative.\n\nResult: 2nd Runner-Up of 40 teams. Turns a $500,000 housing decision from guesswork into a grounded, interactive experience.",
    tags: ["React", "Three.js", "SunCalc.js", "OneMap API", "Claude API", "Node.js"],
    angle: "Designed around a real user decision: helping BTO applicants feel an unbuilt home before committing $500k.",
    image: "/MeDO%20Hackathon%20Group%20Photo.jpg",
    liveDemo: "https://app-b1iajvpvw0zl.appmedo.com/",
  },
  {
    title: "SDS Hackathon 2025: Medical Insurance Cost Prediction",
    short: "Insurance Cost Prediction",
    event: "SDS Hackathon 2025",
    place: "3rd",
    field: "40 teams",
    rank: 3,
    badge: "2nd Runner-Up · 40 teams",
    date: "Nov 2025",
    description:
      "Problem: Predict medical insurance costs accurately while understanding feature impact and ensuring fairness across demographic subgroups.\n\nApproach: Engineered interaction features (smoker × BMI, smoker × age); benchmarked Ridge / Lasso / Elastic Net / Random Forest / XGBoost via cross-validation and grid search. Used AIC and SHAP for interpretability, and ran Equalised Odds fairness analysis across sex, region, and smoker groups.\n\nResult: R² > 0.85, 2nd Runner-Up of 40 teams. Identified smoking status and BMI as dominant cost predictors with stable residuals and interpretable SHAP patterns.",
    tags: ["scikit-learn", "XGBoost", "SHAP", "Random Forest", "Fairness Analysis"],
    angle: "Prioritised interpretability and fairness, so predictions could actually be trusted and acted on, not just scored.",
    image: "/nus-hackathon-2025.jpg",
    imgPos: "center 20%",
  },
  {
    title: "PathwaySG: AI Education Decision Companion for Singapore Families",
    short: "PathwaySG",
    event: "SimplifyNext Agentic AI Hackathon 2026",
    place: "Top 40",
    field: "100 teams",
    rank: 40,
    badge: "Semi-Finalist · Top 40/100 teams",
    date: "Sep 2026",
    subtitle: "AI decision companion helping Singapore families navigate school admissions.",
    description:
      "Problem: Singapore parents plan for one child's school admissions in isolation, but most families are juggling P1 registration, PSLE, and secondary or post-secondary choices for multiple children at once, with no tool that models the whole family's journey.\n\nApproach: Built PathwaySG (\"Primary School Navigator\") for the SimplifyNext Agentic AI Hackathon 2026. Deterministic domain code, on Next.js 16, TypeScript, and SQLite as the source of truth, handles all shortlisting, eligibility, scoring, and replanning. An LLM (Groq by default, with Anthropic and AWS Bedrock as swappable providers) is layered on only for the conversational \"Ask PathwaySG\" feature, and even then can only call read-only tools behind a \"Parent Gate\" so no AI action can register a child or take an irreversible MOE step.\n\nResult: Reached the Semi-Finals, placing in the top 40 of 100 teams.",
    tags: ["Next.js", "TypeScript", "SQLite", "Agentic AI", "Groq", "Firestore"],
    pmTags: ["Family UX", "Human in the Loop", "Agent Design", "EdTech"],
    images: [
      "/simplifynext%20group%20photo.jpg",
      "/Pathway%20SG%20SimplifyNext%20Hackathon%20Presentation.png",
    ],
    imagePositions: [
      "center 10%",
      "center center",
    ],
    liveDemo: "https://pathwaysg.vercel.app/",
    caseStudy: {
      problem:
        "Singapore parents plan for one child's school admissions in isolation, but most families have to reason about P1 registration, PSLE, and secondary or post-secondary choices for multiple children at once.",
      users:
        "Singapore parents managing children's school admissions across primary, secondary, and post-secondary transitions.",
      role: "Product design · Agent architecture · Full-stack build",
      productDecision:
        "Kept every registration and scoring decision inside deterministic domain code, and let the LLM only answer questions through read-only tools behind a \"Parent Gate\", so the agent can help parents reason without ever taking an irreversible MOE action on their behalf.",
      aiWorkflow:
        "A conversational \"Ask PathwaySG\" layer calls a supervisor of read-only domain tools for shortlisting, eligibility, and replanning; SQLite stays the single source of truth, mirrored best-effort to Firestore and DynamoDB for serverless durability.",
      impact:
        "Reached the Semi-Finals, top 40 of 100 teams, at the SimplifyNext Agentic AI Hackathon 2026.",
      learned:
        "For decisions with real consequences, like registering a child for a school, trust comes from what the AI is not allowed to do. Gating irreversible actions behind deterministic code made it possible to give parents a genuinely useful assistant without risking a wrong action.",
    },
  },
  {
    title: "Don't Get Played: Anti-Drug Reflex Arcade Game",
    short: "Don't Get Played",
    event: "SCOGA × NCADA Anti-Drug Jam 2026",
    place: "Top 8",
    field: "150+ participants",
    rank: 8,
    badge: "Top 8 Finalist · 150+ participants",
    date: "Sep 2026",
    subtitle: "Dumb Ways to Die-style arcade game that trains anti-drug reflexes, not lecture recall.",
    description:
      "Problem: Anti-drug outreach for youth is still pamphlets and assembly talks, but the actual risk moments are fast. A laced vape pod, a spiked drink, a friend asking you to hold a bag at the checkpoint. Knowing the facts doesn't help if you freeze for three seconds.\n\nApproach: Built \"Don't Get Played!\" with Team BOB (Sylvester Lim, Crescent Liew, Lim Ding Heng) at the SCOGA × NCADA Anti-Drug Jam 2026. 20 rapid-fire minigames across four pillars, Spot It, Say No, Get Out, and Look Out, using taps, swipes, drags, and hold-to-resist mechanics. The speed multiplier climbs with every win, and each slip-up surfaces a real takeaway sourced from CNB, HSA, and SCDF advisories. Added combos, local leaderboards, and one-click challenge links so it spreads the way a game does.\n\nResult: Top 8 finalist out of 150+ participants. Playable in the browser, no install, no sign-up.",
    tags: ["React", "TypeScript", "Tailwind CSS", "Web Audio API", "Vite"],
    pmTags: ["Behaviour Design", "Game Design", "Public Health", "Youth Outreach"],
    angle:
      "Traded the lecture for reflex training. The win condition isn't remembering a statistic, it's reacting fast enough when the choice is three seconds long.",
    image: "/anti%20drug%20jam%202026%20group%20photo.jpg",
    liveDemo: "https://aistudio.google.com/apps/44f5eebf-cca3-4be3-8304-da5821187598?showPreview=true&showAssistant=true",
    /* Checked 30 Dec 2026: this link redirects to a Google sign-in, so visitors need a Google account. */
    note: "The demo opens in Google AI Studio and needs a Google sign-in.",
    caseStudy: {
      problem:
        "Youth tune out text-heavy anti-drug material, while real threats are disguised (etomidate vape pods, cannabis edibles, counterfeit study pills) and peer pressure plays out in seconds, not in a classroom.",
      users:
        "Singapore youth and students who encounter parties, peer pressure, and disguised substances in everyday social settings.",
      role: "Game design · Minigame mechanics · Front-end build · Content sourcing",
      productDecision:
        "Built for reflex rather than recall. Every minigame runs on a 3 to 5 second timer with an escalating speed multiplier, so players practise deciding under pressure instead of reading advice they'd never retrieve in the moment.",
      aiWorkflow:
        "No model in the loop by design. Educational takeaways are pulled from official CNB, HSA, and SCDF advisories and hard-coded, because an anti-drug game teaching legal facts cannot risk a hallucinated one.",
      impact:
        "Top 8 of 150+ participants at the SCOGA × NCADA Anti-Drug Jam 2026, with people picking it up and playing unprompted at the showcase.",
      learned:
        "Distribution is part of the intervention. Combos, leaderboards, and shareable challenge links did more for reach than any amount of extra content would have.",
    },
  },
  {
    title: "Careerlingo: Duolingo-style AI Career Coach",
    short: "Careerlingo",
    event: "LinkedIn Career Trailblazer Camp",
    place: "Top 5",
    field: "14 teams",
    rank: 5,
    badge: "Top 5 Finalists · 14 teams",
    date: "June 2026",
    subtitle: "LinkedIn Career Trailblazer Camp - AI Hackathon",
    description:
      "Bite-size daily lessons that coach job-seekers through their career search, instead of one-off resume reviews. Built with team LingoLabs (Jovan, Ray, Kyle).",
    angle:
      "Chose bite size daily coaching over one off resume reviews to build a habit instead of a one time fix.",
    tags: ["AI", "LLM", "Product", "EdTech"],
    pmTags: ["Behaviour Design", "Career Tech"],
    images: [
      "/linkedin%206.jpg",
      "/linkedin%201.jpg",
      "/linkedin%202.jpg",
      "/linkedin%203.jpg",
      "/linkedin%204.jpg",
      "/linkedin%205.jpg",
      "/linkedin%207.jpg",
    ],
    imagePositions: [
      "center 38%",
      "center 55%",
      "center 26%",
      "center 54%",
      "center 30%",
      "",
      "",
    ],
    /* Removed 30 Dec 2026: the hosted MVP (careerlingo-mvp-web-...chatand.build) returns Cloudflare error 522. Restore it here if it comes back. */
    note: "The hosted MVP is offline. The LinkedIn article covers the build.",
    article: "https://www.linkedin.com/pulse/linkedin-career-trailblazer-camp-chatandbuild-helps-students-hxjuc",
    articleLabel: "LinkedIn article",
  },
  {
    title: "NUS Datathon 2025: Financial Advisory Matching",
    short: "Advisor Matching",
    event: "NUS Datathon 2025",
    place: "Top 5",
    /* Confirmed: 75 teams (the site used to say 40, which is the SDS Hackathon field). */
    field: "75 teams",
    rank: 5,
    badge: "Top 5 Finalists · 75 teams",
    date: "Feb 2025",
    description:
      "Problem: An insurance company's advisor-client matching was manual and suboptimal, leading to poor conversion and engagement.\n\nApproach: Built a hybrid recommendation model combining SVD-based collaborative filtering with content-based filtering (cosine similarity), trained on historical policy success rates, client profiles, and advisor expertise.\n\nResult: Top 5 Finalists of 75 teams. Measurable lift in match quality vs. baseline, improving personalisation and projected policy conversion.",
    tags: ["scikit-learn", "SVD", "Collaborative Filtering", "Cosine Similarity"],
    angle: "Framed around a business outcome where better advisor client fit drives conversion, not just a higher model score.",
    image: "/nus-datathon.jpg",
  },
  {
    title: "COE Compass: DSA2111 Cloud-Based Data Science & Programming",
    short: "COE Compass",
    event: "NUS DSA2111 Project Showcase",
    place: "2nd",
    field: "14 teams",
    rank: 2,
    badge: "1st Runner-Up · 14 teams",
    date: "Nov 2026",
    subtitle: "Cloud-native COE forecasts that show the uncertainty, not just one number.",
    description:
      "Problem: A COE premium is hard to call, and a single predicted price hides how uncertain it really is. Bidders need a range they can plan around, not a point guess.\n\nApproach: Built and presented COE Compass, a cloud-native probabilistic forecasting platform for Singapore COE premiums. It forecasts all five COE categories up to six bidding exercises ahead as quantile ranges (p5 to p95). The forecast combines a Temporal Fusion Transformer, an attention-based deep-learning model built for multi-horizon forecasting, with Box-Tiao ARIMAX, a classical time-series model that treats 8 policy events as intervention inputs, blended 50/50. Eight forecasting methods were backtested on 72 unseen bidding exercises using pinball loss, the standard score for quantile forecasts, with a random-walk baseline as the bar to clear. The models are served through FastAPI and PostgreSQL, packaged with Docker and deployed on Kubernetes (MicroK8s) on NUS Ronin cloud, with quota scenarios and bid-win probabilities on top.\n\nResult: 2nd of 14 teams. In the backtest the hybrid had the best numerical pinball loss (1,928 against 1,937 for the random walk), though statistically tied with it, and its 80% intervals covered 87.9% of held-out outcomes.",
    angle: "Showed the forecast as a range people can plan around, instead of pretending to know one exact price.",
    tags: ["Probabilistic Forecasting", "Temporal Fusion Transformer", "ARIMAX", "Kubernetes", "FastAPI"],
    images: ["/coe-compass-group.jpg", "/coe-compass-cover.jpg"],
    imagePositions: ["center 40%", "center center"],
    liveDemo: "https://coe-compass.vercel.app/",
    project: "COE Compass",
  },
];

/* ---------- Projects ---------- */

export const projects: Project[] = [
  {
    title: "Wardrobe360",
    kind: "self",
    lanes: ["product", "ai"],
    tagline: "Your wardrobe, in the round.",
    date: "2026 – present",
    blurb:
      "Digitise your clothes, see them on your own photo, and get fit guidance from your measurements.",
    description:
      "People can't confidently decide what to wear or buy without trying things on, and none of the tools they have help with that.\n\nWardrobe360 is a personal virtual wardrobe. You digitise your clothes, see them on your own photo, and get outfit suggestions built from what you already own. It is a visual outfit simulator, not a physical fit predictor. It runs entirely in the browser with no API keys, and a hosted AI engine is an opt-in extra.",
    problem:
      "Online try-on is guesswork: product photos show a model, not you. Size guidance is generic, and many apps blur how a garment looks with how it fits. Your wardrobe is invisible to you, so you repeat outfits and buy duplicates. And avatar tools either look fake or raise privacy concerns, with some giving body-shaming feedback.",
    productDecision:
      "Fit is deterministic and kept separate from the generated image, so the picture never pretends to predict how a garment fits.",
    built: [
      ["Can't see it on me", "Photo try-on on your own full-body photo, using a quick on-device preview or an optional realistic AI engine."],
      ["Fit uncertainty", "A deterministic fit estimator from your measurements (ease, stretch, size steps, honest confidence), never taken from the generated image."],
      ["Hidden wardrobe", "Add clothes by upload, paste, camera, screenshot or product URL, with automatic background removal and classification."],
      ["Outfit trial and error", "12 equipment slots, layering, variants, and saved or side-by-side compared outfits, plus an optional 3D mannequin."],
      ["Body-image and privacy risk", "Body-neutral recommendations. Photos stay private, with consent for every generation and delete-anytime controls."],
      ["Setup friction", "You confirm a draft instead of typing metadata for every item."],
      ["Irrelevant advice", "Rule-based streetwear suggestions scored on 8 dimensions, using only clothes you own."],
    ],
    decisions: [
      "Fit is deterministic and separate from the generated image.",
      "Recommendations are body-neutral: they talk about garments, colour, layering and occasion, never your body.",
      "Private by default, with consent for every generation.",
      "Runs on-device with no API keys. Hosted AI is an opt-in extra.",
    ],
    status: {
      label: "In progress",
      updated: "Oct 2026",
      shipped: [
        "Onboarding",
        "Wardrobe ingestion",
        "On-device and hosted try-on",
        "Fit estimator",
        "3D studio",
        "Outfits and compare",
        "Recommendations",
        "Privacy controls",
      ],
      inProgress: ["Hardening and polish"],
      next: [
        "Size-chart ingestion for more accurate fit",
        "Pose-based garment placement",
        "Multi-user sign-in",
        "Real vision and background-removal providers",
      ],
    },
    limitations: [
      "The try-on is a visual approximation, not a fit predictor.",
      "Hosted try-on can reinterpret prints and logos.",
      "Only 4 of the 16 demo garments have clean cutouts.",
      "The hosted AI engine hasn't been tested end to end against a live key.",
    ],
    testing:
      "Lint, typecheck, 154 unit tests, end-to-end tests and the production build are all green.",
    tags: ["Next.js", "TypeScript", "Three.js", "Supabase", "Playwright"],
    pmTags: ["Privacy by Design", "Fit & Trust", "Human in the Loop"],
    images: ["/thumb-wardrobe360.png", "/wardrobe%20360%20cover%20page.png", "/wardrobe360-wardrobe.jpg"],
    imagePositions: ["center center", "center 30%", "center top"],
    /* TODO(Bernardino): add liveDemo / github when you want it public, then delete this note. */
    note: "Private. Walkthrough on request.",
  },
  {
    title: "Orbit: AI Photography Director",
    kind: "self",
    lanes: ["ai", "product"],
    /* TODO(Bernardino): date, screenshots and any demo/repo link not provided. Left blank on purpose, nothing was guessed.
       thumb-orbit.svg is a typographic placeholder, swap it for a real screenshot. */
    date: "Mobile app",
    blurb:
      "A mobile AI photography director that gives real-time composition guidance while you frame the shot, shaped by about 20 user interviews.",
    description:
      "Orbit is a mobile app that acts as an AI photography director, giving real-time composition guidance as you frame a shot. The product was shaped by about 20 user interviews. Built with Expo and React Native.",
    tags: ["Expo", "React Native", "AI", "User Research"],
    pmTags: ["User Interviews", "Real-time UX"],
    images: ["/thumb-orbit.svg"],
    imageFit: "contain",
    note: "No public demo yet. Walkthrough on request.",
  },
  {
    title: "NutriSnap",
    kind: "self",
    lanes: ["ai", "product"],
    date: "Apr 2026",
    blurb:
      "Trying to hit a calorie deficit while training is hard when logging every meal is tedious, and the good apps sit behind a paywall. So I built my own: snap a photo of your food and get calories and macros back in seconds.",
    description:
      "If you're lifting and trying to hit a calorie deficit, the maths is easy but the tracking isn't. Weighing food, searching databases and logging every meal gets tedious fast, and most of the apps that make it easier want a monthly subscription. I didn't want to pay for something this basic, so I built my own.\n\nNutriSnap is a web app where you snap a photo of your meal and a vision model (Gemini) identifies the food, estimates the portion, and returns calories, protein, carbs and fats. You can crop and rotate the photo first and add a note like \"large portion\" to improve the estimate. Meals roll up into daily progress rings against your own targets. A built-in maintenance-calorie (TDEE) calculator uses the Mifflin-St Jeor equation to show whether your goal puts you in a deficit or surplus. A history view has charts, search, filters and PDF export so you can see trends over time, and meal reminders nudge you to log.",
    productDecision:
      "Logging had to take seconds, or I'd stop doing it. So it's photo-first, with no sign-up and no accounts. You open it and start tracking, and each device keeps its own data.",
    tags: ["TanStack Start", "React", "TypeScript", "Supabase", "Gemini Vision", "Tailwind CSS"],
    pmTags: ["Health", "Fitness"],
    images: ["/thumb-nutrisnap.png", "/bitelog%20telegram.png", "/bitelog%20logo.jpg"],
    imageFit: "contain",
    /* TODO(Bernardino): your GitHub has a public "Bite-Log" repo (github.com/bernardinolintang/Bite-Log, demo bite-log-tau.vercel.app)
       with the same screenshots. If NutriSnap is that app, link it here instead of this note. */
    note: "Private. Walkthrough on request.",
  },
  {
    title: "Anonymous Q&A Board",
    kind: "self",
    lanes: ["ai", "product"],
    date: "Sep 2026",
    description:
      "A Telegram Mini App I built for the mentorship group I advise at NUS's Statistics and Data Science Society, so mentees can ask questions they'd hesitate to raise in person. Questions are organised around scheduled sessions, auto-tagged by category using an LLM (Groq), and board admins get pinged the moment a new one comes in, with no author ever attached to a question, not even for me.",
    productDecision:
      "Anonymity had to hold against the advisor too, not just other mentees, so the schema has no author column at all. Trust isn't a UI promise, it's structurally impossible to break.",
    tags: ["Telegram Mini App", "Next.js", "TypeScript", "Supabase", "Groq LLM"],
    pmTags: ["Community", "Mentorship"],
    images: ["/thumb-qa-board.png", "/qa-board-screenshot.png"],
    imageFit: "contain",
    note: "Private by design, to protect anonymity. Walkthrough on request.",
  },
  {
    title: "CoverCraft: AI Cover Letter Generator",
    kind: "self",
    lanes: ["ai"],
    date: "Mar 2026",
    description:
      "AI tool that writes personalised cover letters in seconds. Upload your resume to auto-fill your profile, paste a job description, and it generates a tailored letter for you.",
    productDecision:
      "Auto fill from a resume upload removes the blank page problem before users even start typing.",
    tags: ["LLM", "Groq", "TypeScript", "AI Agent"],
    pmTags: ["Workflow Fit", "Human Review"],
    images: ["/thumb-covercraft.png", "/Cover Letter Maker Image.jpg"],
    liveDemo: "https://cover-letter-maker-one.vercel.app/",
    github: "https://github.com/bernardinolintang/Cover-Letter-Maker",
  },
  {
    title: "AF Tracker SG",
    kind: "self",
    lanes: ["product", "data"],
    date: "Apr 2026",
    description:
      "Full-stack gym-visit tracker for every Anytime Fitness outlet in Singapore. Browse all AF locations on an interactive Google Map, mark gyms as visited, and track progress across regions with real-time stats, regional breakdowns, and a shareable branded progress card. Deployed on Cloudflare Pages with Supabase for auth and data.",
    productDecision:
      "Made progress shareable and region based, turning a simple tracker into something motivating enough to keep using.",
    tags: ["React", "TypeScript", "Supabase", "Google Maps", "Cloudflare"],
    images: ["/thumb-af-tracker.png", "/AF Tracker Image.jpg"],
    /* Removed 30 Dec 2026: the demo (af-journey-map.vercel.app) spins forever because its Supabase backend
       (hizkojwfuuqltraollgl.supabase.co) no longer resolves in DNS. Restore/unpause the Supabase project, then re-add
       liveDemo: "https://af-journey-map.vercel.app/" and delete the note. */
    note: "The live demo is offline. Code is on GitHub.",
    github: "https://github.com/bernardinolintang/af-journey-map",
  },
  {
    title: "Eksplorasi",
    kind: "self",
    lanes: ["product"],
    date: "Jul 2026",
    description:
      "Personal outdoor-exploration tracker for 100+ parks, trails, reservoirs, wetlands, islands, and heritage spots across Singapore. Browse every location on an interactive map, mark places as visited or want-to-go, jot per-spot notes, and follow your progress with category and regional breakdowns, synced filters across map and list views, and a wishlist-first “suggest next place” picker. Built with Next.js and local-first persistence, no account or backend required.",
    productDecision:
      "Added visited / want-to-go / notes on each place, turning a location checklist into a personal exploration journal rather than a static directory.",
    tags: ["Next.js", "TypeScript", "Tailwind CSS", "Google Maps", "Leaflet"],
    images: ["/thumb-eksplorasi.png", "/eksplorasi-screenshot.png"],
    liveDemo: "https://eksplorasi.vercel.app/",
    github: "https://github.com/bernardinolintang/Eksplorasi",
  },
  {
    title: "COE Compass",
    kind: "school",
    lanes: ["ai", "data"],
    tagline: "Policy-Aware Probabilistic COE Forecasting",
    date: "DSA2111 · Aug to Nov 2026",
    blurb:
      "Forecasts Singapore COE premiums as probability ranges, not one exact price. Best pinball loss of 8 methods tested, statistically tied with the random walk.",
    description:
      "Built a cloud-native forecasting platform for Singapore COE premiums using Temporal Fusion Transformers, Box-Tiao ARIMAX and probabilistic forecasting. Forecasts all five COE categories up to six bidding exercises ahead, with uncertainty ranges, policy-aware modelling, quota scenarios and bid-win probabilities.\n\nData: 396 bidding exercises from Jan 2010 to Sep 2026, giving 1,980 category-exercise records across the 5 COE categories. Each forecast looks back 24 exercises and predicts the next 6, about 3 months ahead.\n\nTemporal Fusion Transformer (TFT): a deep-learning model designed for multi-horizon forecasting. Attention lets it weigh which past exercises and inputs matter most, and it outputs 7 quantiles (p5 to p95) per step instead of one number, so the forecast is a range. Ours is an 88,120-parameter network run as a 3-seed ensemble, so no single random initialisation drives the result.\n\nBox-Tiao ARIMAX: a classical statistical model. ARIMA captures trend and autocorrelation in the premium series, the X adds external inputs, and Box-Tiao intervention analysis lets those inputs be policy events (8 modelled). A quota or rule change then enters as a known shock rather than being mistaken for noise. This makes the model policy-aware, not a causal estimate of what any policy did.\n\nHybrid: the TFT and ARIMAX forecasts are combined 50/50, pairing the TFT's flexibility with ARIMAX's structure around policy shocks.\n\nEvaluation: 8 forecasting methods were scored on 2,010 held-out forecast-outcome pairs per model, across 72 unseen bidding exercises (Oct 2023 to Sep 2026). Pinball loss is the standard score for quantile forecasts: it weights under- and over-prediction differently at each quantile, so a model is rewarded for well-calibrated ranges, not just a good middle guess. Lower is better. The random walk (next premium = latest premium) is the baseline to clear.\n\nResults: the hybrid had the best numerical pinball loss, 1,928 against 1,937 for the random walk, but the gap is statistically tied. Its point forecasts had an MAE of S$5,549 (MAPE 6.81%), and its 80% prediction intervals covered 87.9% of actual outcomes.",
    problem:
      "COE premiums move with demand, quota supply and policy changes, and a single point forecast hides how uncertain the next bidding exercise really is. Bidders need a range they can plan around.",
    productDecision:
      "Quota scenarios and bid-win probabilities turn the forecast range into something a bidder can act on, since a distribution answers \"what are my odds at this bid?\" better than one predicted price.",
    decisions: [
      "Ranges over a single price: every forecast is a set of quantiles, not one predicted premium.",
      "A baseline to clear: the random walk is the bar, and everything is judged on held-out exercises only.",
      "Policy as inputs, not conclusions: events enter the model as interventions, with no causal claims.",
      "Hybrid over a single model: statistical structure from ARIMAX, flexibility from the TFT.",
    ],
    limitations: [
      "Numerically best, not proven better: the hybrid is statistically tied with the random walk.",
      "Intervals ran wider than nominal: 80% intervals covered 87.9% of outcomes.",
      "A forecast range is an estimate of uncertainty, not a guarantee of where the premium will land.",
    ],
    testing:
      "Python and PyTorch for the models, served through a FastAPI API backed by PostgreSQL. Docker packages the service and its dependencies into reproducible containers, so the same build runs on a laptop and in the cloud. Kubernetes (MicroK8s) on NUS Ronin cloud deploys those containers and keeps them running. 193 automated ML, API, UI and end-to-end tests cover the pipeline.",
    tags: ["PyTorch", "Temporal Fusion Transformer", "Box-Tiao ARIMAX", "FastAPI", "PostgreSQL", "Docker", "Kubernetes", "Python"],
    pmTags: ["Decision Support", "Uncertainty", "Evaluation"],
    images: ["/coe-compass-cover.jpg", "/coe-compass-group.jpg"],
    imagePositions: ["center center", "center 40%"],
    liveDemo: "https://coe-compass.vercel.app/",
  },
  {
    title: "Hybrid CNN + RAG Framework for Dermatology Decision Support",
    kind: "school",
    lanes: ["ai"],
    date: "IS460 Machine Learning · Aug to Nov 2024",
    description:
      "Hybrid Retrieval-Augmented Generation framework integrating CNNs for skin-disease diagnosis. Image classification for visual analysis, retrieval-augmented generation for detailed medical advice from dermatology research. Tackled class imbalance with regularisation, used pre-trained ResNet-50 and EfficientNetV2, and integrated an advanced embedding model. Implemented Agentic Chunking for dynamic retrieval; outperformed baseline models in accuracy.",
    productDecision:
      "Paired image classification with retrieval so advice is grounded in dermatology literature, not model guesswork.",
    tags: ["TensorFlow", "HuggingFace", "EfficientNetV2M", "ResNet-50", "PubMedBERT"],
    pmTags: ["Retrieval Quality", "Human Review", "Evaluation"],
    image: "/IS460-machine-learning-presentation.jpg",
  },
  {
    title: "Academic Question Bank & Assessment Platform",
    kind: "school",
    lanes: ["data", "product"],
    date: "DSA3101 · Aug to Nov 2025",
    description:
      "Question Bank System for ST1131: Flask backend, Streamlit frontend, PostgreSQL database, supporting efficient search, filtering, and assembly creation by difficulty and course type. Modular ingestion using pdfplumber and python-docx, a version-tracking system for questions, and AI-assisted recommendations based on past usage. Built a Flask REST API for ingestion, search, and assembly, with full-text search and metadata tracking.",
    problem: "Assessment questions were scattered across modules and formats, making them hard to reuse.",
    productDecision:
      "Built a searchable, filterable, difficulty-aware workflow so instructors can assemble assessments faster.",
    tags: ["Flask", "PostgreSQL", "Streamlit", "pdfplumber", "AI Recommendations"],
    pmTags: ["Admin Workflow", "Search UX", "Education Tools"],
    image: "/dsa3101-group.jpg",
  },
];

/* ---------- Tools I built for myself ---------- */
/* One gear per tool in the Projects section. Add an entry and a gear appears,
   with the cluster re-flowing around it. Leave `url` out until there's a repo. */

export const personalTools: PersonalTool[] = [
  {
    name: "Quick Copy",
    short: "QC",
    tagline: "My links and application details, one click away.",
    description:
      "A tiny always-on-top Windows window with Copy buttons for my name, email, phone number, LinkedIn, GitHub, portfolio website, university and degree. I click Copy and paste into any application form, so I never hunt for links or details when applying for jobs or filling out forms.",
    builtWith: ["PowerShell", "Windows"],
    builtNote: "Runs with no admin rights or installs, and can start automatically on login.",
    tags: ["Productivity", "Windows", "Automation"],
    image: "/tool-quick-copy.png",
    imageAlt:
      "The Quick Copy window beside a job application form, with the LinkedIn field being filled and a \"Copied LinkedIn!\" message showing.",
  },
  {
    name: "Convert Files",
    short: "CF",
    tagline: "Drag a file, pick a format, done.",
    description:
      "A Windows file converter built into my daily workflow. Drag files onto the window, or right-click a file in Explorer and choose a format. While you drag files, translucent tiles appear for each format the file can become. Handles images (JPG, PNG, WebP, HEIC), PDF, Word, Excel, PowerPoint, text, video and audio. The original file is never modified or overwritten.",
    builtWith: ["Python", "Tkinter", "Pillow", "pypdfium2", "ffmpeg", "Windows shell extension (MSIX)"],
    tags: ["Productivity", "Windows", "File Conversion"],
    image: "/tool-convert-files.png",
    imageAlt:
      "The Convert Files window with its drop zone and a list of converted files, next to the format tiles that appear while dragging a file.",
  },
];

/* ---------- Skills ---------- */

export const skills: Record<string, string[]> = {
  "Core Stack": ["Python", "SQL", "TypeScript", "FastAPI", "Node.js", "React", "Next.js"],
  "Applied ML & AI": ["OpenAI API", "LangChain", "RAG", "Prompt Engineering", "scikit-learn", "TensorFlow", "XGBoost", "SHAP"],
  "Data Engineering & Infra": ["Snowflake", "PostgreSQL", "MongoDB", "Docker", "AWS", "IaC", "CI/CD"],
  "Analysis & Visualisation": ["Pandas", "NumPy", "R", "Tableau", "Power BI"],
};

/* ---------- Community ---------- */

export const events: CommunityEvent[] = [
  {
    title: "Curriculum Executive at NUS Product Club",
    date: "Aug 2025 to May 2026",
    description:
      "Presented an internal A/B testing analysis session at Product Club, showcasing statistical testing and product insights for feature-rollout evaluation.",
    tags: ["Product Management", "A/B Testing", "Data Analytics", "Public Speaking"],
    image: "/me-presenting.jpg",
  },
  /* Hidden for now. To restore, uncomment this card.
  {
    title: "Marketing Head for Science Club Welfare",
    date: "Oct 2024 to Aug 2025",
    description:
      "Led branding and marketing for the annual Sponsorship Booklet, overseeing design consistency, partner engagement, and promotional strategy.",
    tags: ["Leadership", "Marketing", "Sponsorship", "Strategy"],
    image: "/science-welfare-picture.jpg",
  },
  */
  {
    title: "Publicity & Creative Portfolio",
    date: "Ongoing",
    description:
      "Photography and videography for events, clubs, and campaigns. Explore the creative portfolio.",
    tags: ["Photography", "Videography", "Canva"],
    image: "/Home page.jpg",
    link: "https://www.canva.com/design/DAGP3qLlhuY/L8drQBMy-80nV-wVlQbNZg/edit",
  },
];

/* ---------- Volunteering ---------- */

export const volunteerProjects: VolunteerProject[] = [
  {
    title: "Project Sabaidee",
    org: "OCIP Laos · King Edward VII Hall, NUS",
    date: "16 May – 1 Jun 2024",
    location: "Vientiane, Laos",
    description:
      "Two-week Overseas Community Involvement Project with King Edward VII Hall. Helped construct classroom facilities at a rural school and ran daily lessons and activities for the children, alongside a community recycling outreach and a tie-dye workshop with local youth. Run in partnership with NUS, YEP, and Youth Corps Singapore, sponsored by Pilot and Xorex Press.",
    tags: ["OCIP", "Construction", "Teaching", "Community Service", "Laos"],
    images: [
      "/project%20sabaidee%20at%20school.jpeg",
      "/project%20sabaidee%20at%20airport.jpeg",
      "/project%20sabaidee%20at%20recycling%20bin%20centre.jpeg",
      "/project%20sabaidee%20at%20tshirt%20dye%20workshop.jpeg",
      "/project%20sabaidee%20at%20laos%20monument.jpeg",
      "/project%20sabaidee%20at%20award%20ceremony.jpeg",
    ],
  },
  {
    title: "Coney Island Beach Cleanups",
    org: "Youth Corps Singapore · SG Beach Warriors",
    date: "2023",
    location: "Coney Island, Singapore",
    description:
      "Hosted the #SeasTheDay beach cleanup at Coney Island on 4 Jun 2023 with Youth Corps Singapore's Sustainability Cluster, held in conjunction with World Environment Day, rallying volunteers to clear litter and marine debris from the shoreline. I also joined SG Beach Warriors for another Coney Island cleanup. Cleaning up beaches is something I do in my free time, not just for organised events.",
    tags: ["Youth Corps Singapore", "SG Beach Warriors", "Event Hosting", "Environment"],
    images: [
      "/seastheday%20beach%20cleanup.jpeg",
      "/seastheday%20beach%20cleanup%20with%20the%20leaders.jpeg",
      "/seastheday%20beach%20cleanup%20w%20pranav.jpeg",
      "/beach%20cleanup%20with%20entt.jpg",
    ],
    imagePositions: ["", "", "", "center 34%"], // last photo is tall: keep the faces in frame
  },
];

/* ---------- Leadership ---------- */

export const leadershipRoles: LeadershipRole[] = [
  {
    title: "Publicity Head for Alumni Relations Committee",
    short: "ARC Publicity",
    org: "NUS Students' Science Club",
    date: "Oct 2025 – Aug 2026",
    location: "Singapore",
    bullets: [
      "Led ARC brand and communications: set creative direction and messaging, and owned the Instagram and LinkedIn content calendar and copy.",
      "Managed 3 Publicity Executives end-to-end (briefs, assignments, QA) and shipped reusable Canva/Figma templates, event comms packs and on-site signage.",
      "Established brand governance and reporting: an ARC Branding Kit (colours, fonts, accessibility) and a file/hashtag standard.",
    ],
    tags: ["Leadership", "Branding", "Content Strategy", "Team Management"],
    images: ["/arc%20pubs%20grp%20photo.jpg"],
  },
  {
    title: "Head of Branding and Marketing",
    short: "DG Branding",
    org: "Developer Group (DG), NUS",
    date: "Jul 2025 – Jul 2026 · 1 yr 1 mo",
    location: "Singapore · Hybrid",
    bullets: [
      "Recruited Branding & Marketing associates with the right skill sets and the #TechForGood drive",
      "Led discussions within the B&M department and delegated tasks to associates for internal club events",
      "Managed and oversaw the execution of tasks assigned to associates",
      "Ensured quality and appropriateness of material before public release",
      "Liaised with other teams to understand and properly reflect their intended message",
    ],
    tags: ["Leadership", "Branding", "Marketing", "Team Management"],
    images: ["/dg%20group%20photo.jpg"],
  },
  {
    title: "Marketing Head for Science Club Welfare",
    short: "Welfare Marketing",
    org: "NUS Science Club Welfare",
    date: "Oct 2024 – Aug 2025",
    location: "Singapore",
    bullets: [
      "Led outreach initiatives by creating and presenting sponsorship pitches to potential sponsors, resulting in valuable partnerships.",
      "Managed and coordinated the collection of sponsored items with confirmed sponsors, ensuring smooth and timely delivery.",
      "Oversaw and ensured the successful achievement of all sponsorship and marketing objectives.",
      "Co-managed a team of 7 executives alongside another marketing head, fostering collaboration and driving team success.",
      "Created a mail merge to automate the email process, streamlining communication with sponsors and cutting down time taken to send emails by 50%.",
      "Created tutorials and videos for my team on emailing sponsors.",
    ],
    tags: ["Leadership", "Sponsorship", "Marketing", "Team Management"],
    images: [
      "/sci%20club%20marketing%20grp%20photo.jpg",
      "/sci%20club%20welfare%20photo.jpg",
    ],
  },
  {
    title: "Orientation Group Leader (OGL) Head",
    short: "SOW OGL Head",
    org: "NUS Science Orientation Week (SOW)",
    date: "Jul 2024",
    location: "Singapore",
    bullets: [
      "Co-led a group of 16 Orientation Group Leaders and 80 freshmen during the Science Orientation Week (SOW) with a partner, fostering teamwork and a welcoming environment.",
      "Developed and implemented a comprehensive training plan to prepare for dance performances and flag painting activities, enhancing participants' skills and engagement.",
      "Demonstrated leadership and adaptability by addressing various challenges throughout the camp, ensuring the safety and enjoyment of all participants.",
    ],
    tags: ["Leadership", "Mentorship", "Event Planning"],
    images: [
      "/SOW%20grp%20photo%202.jpg",
      "/SOW%20grp%20photo%201.jpg",
    ],
  },
  {
    title: "Senior, Science Camp (SCAMP)",
    short: "SCAMP Senior",
    org: "NUS Students' Science Club",
    date: "Apr 2024 – Jun 2024",
    location: "Singapore",
    bullets: [
      "Co-led a group of 18 freshmen in SCAMP alongside a team of 4 other seniors, fostering a supportive and engaging environment.",
      "Demonstrated leadership and adaptability by effectively managing challenges during the camp to ensure the safety and enjoyment of all participants.",
    ],
    tags: ["Leadership", "Team Building", "Communication", "Team Leadership"],
    images: [], // photo to come
  },
  {
    title: "Vice President of Film, Sound and Video Society",
    short: "FSV Vice President",
    org: "Catholic Junior College",
    date: "Apr 2019 – Apr 2020 · 1 yr 1 mo",
    location: "Singapore · On-site",
    bullets: [
      "Managed college events and projects, improving teamwork and organizational skills under time and resource constraints.",
      "Oversaw equipment maintenance, procurement, and logistics.",
      "Developed leadership and decision-making skills by guiding the team through projects and challenges.",
      "Mentored members in photography to enhance their skills and contributions.",
    ],
    tags: ["Leadership", "Photography", "Videography", "Teamwork"],
    images: [], // photo to come
  },
];

/* ---------- Testimonials ---------- */

export const testimonials: Testimonial[] = [
  {
    name: "HTX",
    title: "Data Engineer Intern · 2026",
    image: "/htx-logo.png",
    text: "During his internship, Bernardino demonstrated strong initiative, curiosity and willingness to learn. He worked on deploying Milvus in the existing Kubernetes environment, connecting it to HTX Nutanix Unified Storage's S3 storage, and building a document ingestion and embedding pipeline for semantic search. He showed the ability to understand unfamiliar technical concepts, troubleshoot issues independently, and communicate his findings clearly. Bernardino was positive, hardworking and conscientious in his work. He asked thoughtful questions, documented his progress, and showed persistence when debugging issues involving Kubernetes, certificates, S3 configuration and embedding models. He was able to learn quickly and contribute meaningfully to the project. Bernardino would be an asset to any organisation.",
  },
  {
    name: "Crayon Data",
    title: "AI Engineer Intern · 2025",
    image: "/crayondata_logo.jpg",
    text: "He took on one of Crayon Data's most complex and high-impact problem spaces, the Agentic Offer Management Portal, and handled it with depth, seriousness, and real ownership. He stood out as a builder who genuinely wants to understand the problem deeply before jumping to solutions. His thinking consistently reflected strong systems awareness: he treated AI as a constrained tool that needs checks, auditability, and human-in-the-loop design, not as magic.",
  },
  {
    name: "Superbank",
    title: "Operations (Data Science) Intern · 2025",
    image: "/superbank-logo.webp",
    text: "Bernard has made great strides in technical skills, diving deeper into Python, SQL, and machine learning workflows. He's getting much better at connecting technical findings to business insights. His recent presentations have shown a clearer understanding of the 'why' behind the numbers, helping stakeholders see the business value of his work.",
  },
];

/* ---------- Character references ----------
   Army 2021-23 and Catholic Junior College 2019-20. Shown under Community rather than in the work
   testimonials, so they don't dilute the internship references. */

export const characterReferences: Testimonial[] = [
  {
    name: "11C4I",
    title: "Army Reconnaissance Trooper · 2021–2023",
    image: "/11c4i-logo.png",
    text: "His friendly character allowed him to overcome cultural differences with his foreign counterparts. CFC Bernardino always takes the initiative to seek his commanders and peers for advice to improve himself. He would certainly be a valuable member to any team that he may find himself part of in the future.",
  },
  {
    name: "Catholic Junior College",
    title: "Student · 2019–2020",
    image: "/cj-logo.jpg",
    text: "Bernardino consistently carried himself as a diligent and self-directed student who often seeks new opportunities to grow. His analytical mind and openness to experiences enable him to push his limits and achieve his intended goals.",
  },
];
