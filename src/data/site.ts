// Single source for links and shared content. Edit here, not in the pages.

export const person = {
  name: 'Nanduri VPS Anirudh',
  shortName: 'Anirudh Nanduri',
  legalName: 'Nanduri Venkata Phani Sai Anirudh',
  pressName: 'Nanduri V P S Anirudh',
  role: 'AI Product Manager',
  current: { title: 'Founding AI Lead', org: 'KYFR', url: 'https://kyfr.ai' },
  email: 'nvpsani@gmail.com',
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

export type Role = {
  org: string;
  title: string;
  dates: string;
  logo?: string;
  url?: string;
  summary: string;
  points: string[];
};

export const experience: Role[] = [
  {
    org: 'KYFR',
    title: 'Founding AI Lead',
    dates: '2026 to present',
    url: 'https://kyfr.ai',
    summary:
      'Built the AI function from scratch for a conversational personal finance agent, taken from concept to beta in ~6 months. I lead a team of 5.',
    points: [
      'Own the capability roadmap for a modular agent, deciding which finance features, such as affordability, launch first',
      'Created evaluation sets for answer accuracy, routing and guardrails; the agent passes 85%+ of evals in beta',
      'In beta with ~200 rotating users, at an average of ~5 to 6 seconds per conversational turn',
      'Chose an LLM per task to balance quality, latency and cost, without depending on a single vendor',
      'Put guardrails and PII masking in place so personal bank data is masked before every LLM call',
    ],
  },
  {
    org: 'BITS School of Management (BITSoM), Mumbai',
    title: 'MBA, E-commerce and Digital Leadership',
    dates: '2024 to 2026',
    logo: '/img/logos/bitsom_logo.png',
    summary: 'Class of 2026.',
    points: [
      'Business Analytics intern at Galderma India: sped up secondary sales validation 4 to 5x by automating ERP data extraction with SKU mapping',
      'Vice President, Clubs: elected by 316 peers; ran governance for 17 clubs and 261 members',
      'Member of the campus POSH committee (ICC)',
    ],
  },
  {
    org: 'Accenture',
    title: 'Specialist Data Scientist',
    dates: 'May 2022 to May 2024',
    logo: '/img/logos/acn_logo.png',
    summary: 'Ranked in the top 20% of data scientists in Accenture’s 2023 Applied Intelligence assessment. STAR award.',
    points: [
      'Defined and built a RAG chatbot on OpenAI APIs, cutting customers’ time to a recommendation from ~25s to ~4s',
      'Owned recommendation algorithms that shortlisted 3 relevant products from 9, cutting selection time by ~65%',
      'Created a warranty and vulnerability risk score to target upgrades, contributing to a reported ~20% adoption rise',
      'Secured VP sponsorship at a Fortune 100 tech client, turning 4+ recommender PoCs into a $0.4M funded project',
      'Led ML and rules engine work to flag counterfeits, preventing an estimated ~$10M in losses and cutting review time by ~90%',
    ],
  },
  {
    org: 'BRIDGEi2i Analytics Solutions (acquired by Accenture)',
    title: 'Data Analyst to Senior Analytics Consultant',
    dates: 'Jun 2018 to Apr 2022',
    logo: '/img/logos/bridgei2i_logo.jpeg',
    summary: 'Ai2i Icon for AI/ML excellence and capability building.',
    points: [
      'Built the optimisation and simulation algorithms behind a marketing investment tool for a Fortune 500 B2B client: ~6% profit uplift, scenario decisions in half the time',
      'Presented marketing mix model insights to Germany and France country heads, helping justify $20M+ in annual spend',
      'Built a ~95% accurate revenue forecast and target dashboard that leaders used to avert a ~$1.5M target miss',
      'Led a 3-member team on KPI dashboards automating 12 analysts’ quarterly reconciliation, saving ~$0.25M a year',
      'Trained 450+ professionals in SQL, Excel and machine learning as training lead, alongside full-time client delivery',
    ],
  },
  {
    org: 'PSG College of Technology, Coimbatore',
    title: 'B.E. Mechanical Engineering',
    dates: '2014 to 2018',
    logo: '/img/logos/PSG_College_of_Technology_logo.png',
    summary: 'First class. Internships at DRDL and Bharat Dynamics; published research with a DRDO scientist.',
    points: [],
  },
];

export const builds = [
  {
    title: 'AI contract risk reviewer',
    blurb:
      'Compares B2B contracts clause by clause, flags 10 high-risk clause types and scores the risk with several LLMs (GPT-4o, Claude, Gemini), using an LLM as a judge for the final call. I proposed the idea and designed and built the AI core; a teammate handled the app scaffolding.',
    tags: ['LLMs', 'LLM-as-judge', 'Multi-model'],
    ai: true,
    repo: 'https://github.com/rrb-ragini/AIAP_15_AI-Powered-Contract-Risk-Management',
  },
  {
    title: 'Local RAG, in pure Python',
    blurb:
      'Question answering over your own documents, fully local: chunking, sentence-transformer embeddings, Weaviate vector search and a Streamlit UI.',
    tags: ['RAG', 'Embeddings', 'Weaviate'],
    ai: true,
    repo: 'https://github.com/nandurianirudh/local_rag_pure_python',
  },
  {
    title: 'Net worth tracker',
    blurb:
      'A full-stack personal finance tracker with live prices from market and broker APIs, scheduled refreshes and a Next.js dashboard on a FastAPI and Postgres backend.',
    tags: ['Full stack', 'Fintech', 'APIs'],
    ai: false,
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
