// Single source for links and shared content. Edit here, not in the pages.

export const person = {
  name: 'Nanduri VPS Anirudh',
  shortName: 'Anirudh Nanduri',
  legalName: 'Nanduri Venkata Phani Sai Anirudh',
  pressName: 'Nanduri V P S Anirudh',
  role: 'AI and Product professional',
  current: { title: 'Founding AI Lead', org: 'KYFR', url: 'https://kyfr.ai' },
  linkedin: 'https://www.linkedin.com/in/anirudh-nanduri/',
  github: 'https://github.com/nandurianirudh',
  location: 'Hyderabad, India',
  resumes: {
    pm: '/resume/Anirudh_Nanduri_AI_PM_Resume.pdf',
    // TODO(Anirudh): add an analytics resume (without phone number) and link it from /analytics.
  },
};

export const press = [
  {
    outlet: 'Free Press Journal',
    title: 'BITSoM Convocation 2026: named Valedictorian for best academic performance',
    url: 'https://www.freepressjournal.in/education/bitsom-convocation-2026-51-women-among-157-graduates-master-your-mind-before-you-manage-others-says-smriti-irani',
  },
  {
    outlet: 'Entrepreneur India',
    title: 'BITS School of Management awards degrees to 157 graduates, Class of 2026',
    url: 'https://www.entrepreneurindia.com/blog/en/news/bits-school-of-management-awards-degrees-to-157-graduates-at-class-of-2026-convocation.59912',
  },
];

export const proofStats = [
  { value: '6+', label: 'years building ML, analytics and AI products' },
  { value: '~$10M', label: 'estimated loss prevented by a counterfeit detection product' },
  { value: 'Top 20%', label: 'of data scientists in Accenture’s 2023 global assessment' },
  { value: '450+', label: 'colleagues trained in AI/ML, SQL and Excel' },
];

export type Group = { title?: string; points: string[] };
export type Role = {
  org: string;
  title: string;
  dates: string;
  place: string;
  kind: 'Work' | 'Education' | 'Internship';
  logo?: string;
  initials?: string;
  url?: string;
  context?: string;
  summary: string; // one line, used in llms.txt
  highlights: string[]; // shown on the home page; empty means not on the home page
  groups: Group[]; // the full list, shown on /experience/
  caseStudies?: { label: string; href: string }[];
};

// Points may hold <b> for the figure that matters. Newest first.
export const experience: Role[] = [
  {
    org: 'KYFR',
    title: 'Founding AI Lead',
    dates: 'Apr 2026 to present',
    place: 'Bengaluru',
    kind: 'Work',
    logo: '/img/logos/kyfr_logo.png',
    url: 'https://kyfr.ai',
    context: 'A fintech startup building a fiduciary personal finance agent for India. I joined as employee four and built the AI function from scratch.',
    summary: 'Built the AI function from scratch for a conversational personal finance agent, taken from concept to beta in ~6 months. Leads a team of 5.',
    highlights: [
      'Took a conversational finance agent from concept to <b>beta in ~6 months</b>',
      'Built <b>evaluation sets</b> for answer accuracy, routing and guardrails; the agent passes <b>85%+</b> of evals in beta',
      'Lead a <b>team of 5</b>, setting development standards and reviewing every AI change for correctness and product fit',
    ],
    groups: [
      {
        points: [
          'Took a conversational finance agent from concept to <b>beta in ~6 months</b>',
          'Own the <b>capability roadmap</b> for a modular agent, deciding which finance features, like affordability, users get first',
          'Built <b>evaluation sets</b> for answer accuracy, routing and guardrails; the agent passes <b>85%+</b> of evals in beta',
          'Chose LLMs per task to balance <b>quality, latency and cost</b>, without lock-in to any one vendor',
          'Put guardrails and <b>PII masking</b> in place so raw bank data never reaches an LLM',
          'Designed a hybrid memory so the agent can <b>personalise answers</b> across chats',
          'Co-own the chatbot backlog, user stories and acceptance criteria with the product team',
          'Lead a <b>team of 5</b>, setting development standards and reviewing every AI change for correctness and product fit',
        ],
      },
    ],
    caseStudies: [{ label: 'KYFR finance agent', href: '/work/kyfr-finance-agent/' }],
  },
  {
    org: 'BITS School of Management (BITSoM)',
    title: 'MBA, E-commerce and Digital Leadership; Leadership and Strategy',
    dates: '2024 to 2026',
    place: 'Mumbai',
    kind: 'Education',
    logo: '/img/logos/bitsom_logo.png',
    summary: 'Valedictorian (Rank 1), Class of 2026. Vice President, Clubs.',
    highlights: [
      '<b>Valedictorian (Rank 1)</b>, Class of 2026',
      'Vice President, Clubs: elected by 316 peers; ran governance for <b>17 clubs and 261 members</b>',
    ],
    groups: [
      { title: 'Academics', points: ['<b>Valedictorian (Rank 1)</b>, Class of 2026, for the best academic performance', 'Rank 1 in the batch in the first year'] },
      {
        title: 'Student council',
        points: [
          'Vice President, Clubs: <b>elected by 316 peers</b>; set governance and strategy for all 17 clubs and 261 members',
          'Wrote SOPs for event planning so future councils inherit the process',
          'Ran the club fair and a transparent recruitment of <b>148 applicants</b> across clubs',
          'Member of the campus POSH committee (ICC)',
        ],
      },
    ],
  },
  {
    org: 'Galderma India',
    title: 'Business Analytics Intern, Commercial Excellence',
    dates: 'Apr 2025 to Jun 2025',
    place: 'Mumbai',
    kind: 'Internship',
    initials: 'G',
    summary: 'Sped up secondary sales validation 4 to 5x by automating ERP data extraction with SKU mapping.',
    highlights: [],
    groups: [
      {
        points: [
          'Sped up secondary sales validation <b>4 to 5x</b> by automating ERP data extraction with SKU mapping',
          'Analysed an <b>847-distributor survey</b> to find inconsistencies and standardise data across regions',
          'Built an in-house consolidation process, cutting reliance on external consolidators',
        ],
      },
    ],
  },
  {
    org: 'Accenture',
    title: 'Data Scientist Specialist',
    dates: 'May 2022 to May 2024',
    place: 'Hyderabad',
    kind: 'Work',
    logo: '/img/logos/acn_logo.png',
    context: 'Applied Intelligence practice, serving a Fortune 100 networking and cybersecurity client.',
    summary: 'Ranked in the top 20% of data scientists in Accenture’s 2023 Applied Intelligence assessment. RAG chatbot, recommenders and counterfeit detection for a Fortune 100 client.',
    highlights: [
      'Defined and built a <b>RAG chatbot</b> that cut customers’ time to a recommendation from ~25s to ~4s',
      'Won VP sponsorship, turning 4+ recommender PoCs into a <b>$0.4M funded project</b>',
      'Led ML and rules engine work to flag counterfeits, preventing <b>~$10M</b> in losses and cutting review time ~90%',
    ],
    groups: [
      {
        title: 'Client work',
        points: [
          'Defined and built a <b>RAG chatbot</b> that cut customers’ time to a recommendation from ~25s to ~4s',
          'Owned recommendation algorithms that shortlisted 3 products from 9, cutting selection time by <b>~65%</b>',
          'Built a warranty and vulnerability risk score to target upgrades, contributing to <b>~20% higher</b> adoption',
          'Built a ~90% accurate usage forecast to find power-saving windows for the client’s ESG goals',
          'Won VP sponsorship, turning 4+ recommender PoCs into a <b>$0.4M funded project</b>',
          'Led ML and rules engine work to flag counterfeits, preventing <b>~$10M</b> in losses and cutting review time ~90%',
        ],
      },
      {
        title: 'Beyond client work',
        points: [
          'Ranked in the <b>top 20% of data scientists</b> in Accenture’s 2023 global assessment; STAR award',
          'Mentored junior team members; recognised for emerging people leadership',
          'Owned client data protection controls for the account, and led the return to office for 30+ colleagues',
        ],
      },
    ],
    caseStudies: [
      { label: 'Counterfeit detection', href: '/work/counterfeit-detection/' },
      { label: 'Recommendation engine', href: '/work/recommendation-engine/' },
    ],
  },
  {
    org: 'BRIDGEi2i (acquired by Accenture)',
    title: 'Data Analyst to Senior Analytics Consultant',
    dates: 'Jun 2018 to Apr 2022',
    place: 'Bengaluru',
    kind: 'Work',
    logo: '/img/logos/bridgei2i_logo.jpeg',
    context: 'Enterprise tech analytics for Fortune 500 clients in the US and Europe. Joined as a campus hire and grew to lead a team.',
    summary: 'Ai2i Icon for AI/ML excellence. Forecasting, marketing mix modelling and optimisation for Fortune 500 clients; trained 450+ professionals.',
    highlights: [
      'Led a 3-member team on KPI dashboards that replaced 12 analysts’ quarterly reconciliation, saving <b>~$0.25M a year</b>',
      'Built a ~95% accurate revenue forecast and a target dashboard leaders used to avert a <b>~$1.5M target miss</b>',
      'Presented marketing mix model insights to Germany and France country heads, helping justify <b>$20M+</b> of spend',
    ],
    groups: [
      {
        title: 'Client work',
        points: [
          'Led a 3-member team on KPI dashboards that replaced 12 analysts’ quarterly reconciliation, saving <b>~$0.25M a year</b>',
          'Built a ~95% accurate revenue forecast and a target dashboard leaders used to avert a <b>~$1.5M target miss</b>',
          'Used funnel and campaign analytics to move spend to the best channels, contributing to a <b>~25%</b> marketing uplift',
          'Built the first marketing mix model in the B2B unit; insights helped justify <b>$20M+</b> of spend (team award)',
          'Built the optimisation engine of a marketing investment tool: <b>~6% profit uplift</b>, decisions in half the time, runtime ~70s to ~40s',
          'Built product life cycle models so US sales leaders could set data-driven targets, cutting the target gap by <b>~30%</b>',
        ],
      },
      {
        title: 'Beyond client work',
        points: [
          'Trainer and training lead: trained <b>450+ professionals</b> in SQL, Excel and ML alongside client delivery',
          'Mentored 3 graduate hires to run client analyses on their own within a year',
          'Interviewed 50+ candidates on campus hiring panels',
          'Ai2i Icon, Torch Bearer and SPOT awards',
        ],
      },
    ],
    caseStudies: [{ label: 'Marketing optimizer', href: '/work/marketing-optimizer/' }],
  },
  {
    org: 'Defence Research and Development Laboratory (DRDL)',
    title: 'Project Trainee',
    dates: 'Dec 2017 to Apr 2018',
    place: 'Hyderabad',
    kind: 'Internship',
    initials: 'DRDL',
    summary: 'Studied passive vibration isolation with Belleville springs; published the research with a DRDL scientist (IJMERT, 2018).',
    highlights: [],
    groups: [
      {
        points: [
          'Studied passive vibration isolation with Belleville springs as a compact alternative to rubber isolators',
          '<b>Published the research</b> with a DRDL scientist (IJMERT, 2018)',
        ],
      },
    ],
  },
  {
    org: 'Bharat Dynamics Limited',
    title: 'Project Trainee',
    dates: 'May 2017 to Jun 2017',
    place: 'Hyderabad',
    kind: 'Internship',
    logo: '/img/logos/Bharat_Dynamics_Logo.png',
    summary: 'Planned the manufacturing process for a missile fuse body component.',
    highlights: [],
    groups: [{ points: ['Planned the manufacturing process for a missile fuse body component'] }],
  },
  {
    org: 'PSG College of Technology',
    title: 'B.E. Mechanical Engineering',
    dates: '2014 to 2018',
    place: 'Coimbatore',
    kind: 'Education',
    logo: '/img/logos/PSG_College_of_Technology_logo.png',
    summary: 'First class. Model UN, Young Leaders Global Conclave, TEDxPSGtech and the campus magazine; published research with a DRDL scientist.',
    highlights: [
      'Represented the college at <b>30+ MUN conferences</b>, chairing 14 and winning awards at 6',
      '<b>Published research</b> on vibration isolation with a DRDL scientist (IJMERT, 2018)',
    ],
    groups: [
      { title: 'Academics', points: ['First class', 'Internships at DRDL and Bharat Dynamics; <b>published research</b> with a DRDL scientist'] },
      {
        title: 'Global Leaders’ Forum',
        points: [
          'Represented the college at <b>30+ MUN conferences</b>, chairing 14 and winning awards at 6',
          'Led the college delegation 4 times; <b>best delegation</b> twice',
          'Organised the Young Leaders Global Conclave for 3 years, as Secretary General and Chief Advisor; <b>50% more</b> institutions took part',
          'Core organising team, TEDxPSGtech 2016',
        ],
      },
      {
        title: 'THE BRIDGE, campus magazine',
        points: [
          'Founding team member, then Photography Head and Managing Editor',
          '<b>Best Photographer</b> two years running; led the team through a 50% drop in photographers',
        ],
      },
    ],
  },
];

export const toolkit = [
  { area: 'Product', items: 'AI product management, roadmaps, prioritisation, requirements, LLM evaluation, stakeholder management' },
  { area: 'AI and ML', items: 'LLM agents, RAG, prompt engineering, tool calling, agent orchestration, evals, guardrails, forecasting, optimisation' },
  { area: 'Delivery', items: 'Agile and Scrum, sprint planning, Jira, Linear, Confluence, GitHub' },
  { area: 'Tools', items: 'LangGraph, LangSmith, LiteLLM, Mem0, PostgreSQL, pgvector, Python, SQL, Tableau, Excel' },
];

export type Build = {
  title: string;
  line?: string;
  blurb: string;
  tags: string[];
  repo: string;
  live?: string;
  img?: string;
  imgAlt?: string;
  caseStudy?: string;
  featured?: boolean;
  hidden?: boolean;
  short?: string;
};

export const builds: Build[] = [
  {
    title: 'LegalSense',
    line: 'Contract review by an AI council',
    blurb:
      'Splits a contract into clauses, has up to three AI reviewers score each one, sends only the disagreements to a council and lets a judge settle the rest. Rebuilt from the first version to run about ten times faster.',
    tags: ['Multi-LLM council', 'LLM as judge', 'FastAPI', 'React'],
    repo: 'https://github.com/nandurianirudh/legal_sense',
    live: 'https://legalsense.nandurianirudh.com',
    img: '/img/builds/legalsense-report.webp',
    imgAlt: 'LegalSense report: a risk gauge, the clauses to fix first and safer wording',
    caseStudy: '/builds/legalsense/',
    featured: true,
  },
  {
    title: 'Saarathi',
    line: 'Daily rites, step by step',
    blurb:
      'Guides Sandhyavandanam and pooja one step at a time in Telugu or English, with the Sankalpam filled in from today’s Panchangam for your time and place. Works offline, no account.',
    tags: ['React', 'FastAPI', 'Offline app', 'Telugu and English'],
    repo: 'https://github.com/nandurianirudh/spiritual_companion',
    live: 'https://saarathi.nandurianirudh.com',
    img: '/img/builds/saarathi-home.webp',
    imgAlt: 'Saarathi home: the Panchangam for right now and the daily practices',
    caseStudy: '/builds/saarathi/',
    featured: true,
  },
  {
    title: 'Local RAG in pure Python',
    blurb:
      'Question answering over your own documents, fully local: chunking, sentence-transformer embeddings, Weaviate vector search and a Streamlit UI.',
    short: 'question answering over your own documents, fully local.',
    tags: ['RAG', 'Embeddings', 'Weaviate'],
    repo: 'https://github.com/nandurianirudh/local_rag_pure_python',
  },
  {
    title: 'Net worth tracker',
    blurb:
      'A full-stack personal finance tracker with live prices from market and broker APIs, scheduled refreshes and a Next.js dashboard on a FastAPI and Postgres backend.',
    tags: ['Full stack', 'Fintech', 'APIs'],
    hidden: true, // Hidden until the tracker is updated.
    short: 'a full-stack personal finance app with live market and broker data.',
    repo: 'https://github.com/nandurianirudh/networthsite',
  },
];

export const testimonials = [
  {
    quote:
      'I admire his thought leadership and structured approach towards any business problem. He is equally well-equipped with technical excellence, which has helped him prove himself to be a very big asset to the company.',
    name: 'Ashmita Sen Gupta',
    role: 'Associate Manager, Data Science, Accenture',
  },
  {
    quote:
      'He is a highly skilled data scientist at asking pertinent questions and eliminating noise… He has an exceptional grasp of applied mathematics…',
    name: 'Hemanshu Saraf',
    role: 'Data Scientist, EPAM',
  },
  {
    quote:
      '…he’s consistently wowed the senior leadership with his relentless pursuit of client satisfaction and top-tier delivery… he’s the ultimate team player.',
    name: 'Subhajit Debnath',
    role: 'Project Manager, Munich Re',
  },
  {
    quote:
      'Anirudh is an excellent collaborator and communicator… he has consistently demonstrated a strong sense of teamwork, actively contributing to a positive and collaborative work environment.',
    name: 'Akanksha Jain',
    role: 'Manager, Infosys',
  },
];

export const recognition = [
  { home: true, title: 'STAR and Cool Collaborator', org: 'Accenture', note: 'For standout delivery and collaboration. One of 6 workplace awards and 5 leadership recognitions across Accenture and BRIDGEi2i.', preview: '/img/cert_thumbs/cool_collaborator_star_award.webp' },
  { home: true, title: 'Top 20% of data scientists', org: 'Accenture, 2023', note: 'Ranked in the top 20% in Accenture’s global Applied Intelligence assessment.', badges: [{ src: '/img/badges/top_ds_elite.png', alt: 'Accenture Top Data Scientist Elite badge' }] },
  { home: true, title: 'Ai2i Icon', org: 'BRIDGEi2i', note: 'For excellence in AI/ML skills and building the firm’s capability.', preview: '/img/cert_thumbs/Ai2i_Letter.webp' },
  { title: 'Valedictorian', org: 'BITS School of Management, Class of 2026', note: 'For best academic performance in the graduating class of 157.', proof: 'https://www.freepressjournal.in/education/bitsom-convocation-2026-51-women-among-157-graduates-master-your-mind-before-you-manage-others-says-smriti-irani', proofLabel: 'Press coverage' },
  { title: 'Torch Bearer', org: 'BRIDGEi2i', note: 'For exemplary leadership.' },
  { title: 'Published research', org: 'International Journal of Modern Engineering and Research Technology', note: 'Paper written with a DRDO scientist, published in the journal’s 2018 conference special issue.', proof: 'https://web.archive.org/web/20200713095816if_/http://www.ijmert.org/Publications/JMERT-SPD-D105.pdf', proofLabel: 'Archived original' },
];

// `file` is the source document's name; only its watermarked preview is published.
// `link` (optional) is a public page to open instead, such as press coverage or an archive.
export type Doc = { title: string; org: string; file: string; link?: string };

// Two sections on /certificates: work first, then extracurricular and academic.

export const certificates: { section: 'Work' | 'Extracurricular and academic'; group: string; items: Doc[] }[] = [
  {
    section: 'Work',
    group: 'Workplace awards and recognition',
    items: [
      { title: 'Teaching and Mentoring', org: 'Accenture', file: '/docs/accolades/ACN_Teaching_Certificate.pdf' },
      { title: 'Actively Innovate', org: 'Accenture', file: '/docs/accolades/Actively_Innovate_Award.pdf' },
      { title: 'Care Deeply', org: 'Accenture', file: '/docs/accolades/Care_Deeply_Award.pdf' },
      { title: 'Client Value Creation', org: 'Accenture', file: '/docs/accolades/Client_Value_Creation_Award.pdf' },
      { title: 'Cool Collaborator and STAR', org: 'Accenture', file: '/docs/accolades/cool_collaborator_star_award.pdf' },
      { title: 'Senior Appreciation', org: 'Accenture', file: '/docs/accolades/Senior_Appreciation_Award.pdf' },
      { title: 'IS Elite Advocate', org: 'Accenture', file: '/docs/accolades/IS_Elite_Certificate.pdf' },
      { title: 'Stewardship', org: 'Accenture', file: '/docs/accolades/Stewardship_Award.pdf' },
      { title: 'Ai2i Icon', org: 'BRIDGEi2i', file: '/docs/accolades/Ai2i_Letter.pdf' },
      { title: 'Torch Bearer', org: 'BRIDGEi2i', file: '/docs/accolades/BU_Torch_Bearer.pdf' },
      { title: 'MMM Team Award', org: 'BRIDGEi2i', file: '/docs/accolades/MMM_Team_Award.pdf' },
      { title: 'SCaLa Annual Award', org: 'BRIDGEi2i', file: '/docs/accolades/ScaLa_Annual_Award.pdf' },
      { title: 'Spot Award', org: 'BRIDGEi2i', file: '/docs/accolades/Spot_Award.pdf' },
    ],
  },
  {
    section: 'Work',
    group: 'Courses and certifications',
    items: [
      { title: 'Generative AI with LLMs', org: 'DeepLearning.AI and AWS', file: '/docs/course_certificates/aws_deeplearning_genai_llm.pdf' },
      { title: 'Introduction to LLMs', org: 'Google Cloud', file: '/docs/course_certificates/gcp_introduction_llm.pdf' },
      { title: 'Data Science Professional Certificate', org: 'IBM', file: '/docs/course_certificates/IBM_data_science.pdf' },
      { title: 'Spark Specialization', org: 'IBM', file: '/docs/course_certificates/IBM_spark_specialization.pdf' },
      { title: 'Financial Accounting', org: 'HBS Online', file: '/docs/course_certificates/HBS_Financial_Accounting_Certificate.pdf' },
      { title: 'Finance', org: 'HBS Online', file: '/docs/course_certificates/HBS_Finance_Certificate_Exam_2.pdf' },
      { title: 'Mathematics for Management', org: 'HBS Online', file: '/docs/course_certificates/HBS_Mathematics_for_Management_Certificate.pdf' },
      { title: 'Quantitative Methods', org: 'HBS Online', file: '/docs/course_certificates/HBS_Quant_Methods_Certificate.pdf' },
      { title: 'Spreadsheet Modelling', org: 'HBS Online', file: '/docs/course_certificates/HBS_Spreadsheet_Modelling_Certificate.pdf' },
      { title: 'Planning and Communication', org: 'HBS Online', file: '/docs/course_certificates/HBS_Planning_Communication_Certificate.pdf' },
      { title: 'Presenting in Business', org: 'HBS Online', file: '/docs/course_certificates/HBS_Presenting_in_Business_Certificate.pdf' },
      { title: 'B2B Centre of Excellence', org: 'BRIDGEi2i', file: '/docs/course_certificates/B2B_COE.pdf' },
      { title: 'SQL Centre of Excellence', org: 'BRIDGEi2i', file: '/docs/course_certificates/SQL_COE.pdf' },
      { title: 'VBA Centre of Excellence', org: 'BRIDGEi2i', file: '/docs/course_certificates/VBA_COE.pdf' },
      { title: 'Qlik Sense Centre of Excellence', org: 'BRIDGEi2i', file: '/docs/course_certificates/qliksense_COE.pdf' },
    ],
  },
  {
    section: 'Work',
    group: 'Internships',
    items: [
      { title: 'Internship', org: 'Defence Research and Development Laboratory (DRDL)', file: '/docs/internship/DRDL_Internship_Certificate.pdf' },
      { title: 'Internship', org: 'Bharat Dynamics Limited', file: '/docs/internship/BDL_Internship.pdf' },
    ],
  },
  {
    section: 'Extracurricular and academic',
    group: 'Academic',
    items: [
      { title: 'Valedictorian, Class of 2026', org: 'BITS School of Management (press coverage)', file: 'https://www.freepressjournal.in/education/bitsom-convocation-2026-51-women-among-157-graduates-master-your-mind-before-you-manage-others-says-smriti-irani' },
      { title: 'Merit List Certificate', org: 'BITS School of Management', file: '/docs/accolades/MERIT_LIST_CERTIFICATE.pdf' },
      { title: 'Published research paper', org: 'International Journal of Modern Engineering and Research Technology (2018 conference special issue)', file: '/docs/accolades/Research_Paper.pdf', link: 'https://web.archive.org/web/20200713095816if_/http://www.ijmert.org/Publications/JMERT-SPD-D105.pdf' },
    ],
  },
  {
    section: 'Extracurricular and academic',
    group: 'College leadership and activities',
    items: [
      { title: 'Global Leaders’ Forum', org: 'PSG College of Technology', file: '/docs/extra_curricular/GLF_Certificates.pdf' },
      { title: 'Model United Nations awards', org: 'Various', file: '/docs/extra_curricular/MUN_Awards.pdf' },
      { title: 'Model United Nations executive board', org: 'Various', file: '/docs/extra_curricular/MUN_EB.pdf' },
      { title: 'Paathshaala', org: 'PSG College of Technology', file: '/docs/extra_curricular/Paathshaala_Certificates.pdf' },
      { title: 'The Bridge', org: 'PSG College of Technology', file: '/docs/extra_curricular/THE_BRIDGE_Certificates.pdf' },
    ],
  },
];
