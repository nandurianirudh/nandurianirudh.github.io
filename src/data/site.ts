// Single source for links and shared content. Edit here, not in the pages.

export const person = {
  name: 'Anirudh Nanduri',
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
    analytics: '/resume/Anirudh_Nanduri_Analytics_Resume.pdf',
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
  { value: '6+', label: 'years building ML and analytics products' },
  { value: '~$10M', label: 'loss prevented by a counterfeit detection product' },
  { value: '20', label: 'awards across Accenture and BRIDGEi2i' },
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
      'KYFR helps people in India see how a purchase, loan or EMI fits their finances before they commit. I lead the AI work.',
    // TODO(Anirudh): replace with 2 or 3 confirmed points from the Experience Bank (KYFR-AGENT etc.).
    points: [
      'Designing the AI layer that turns a user’s financial picture into a clear spend, borrow or commit decision',
    ],
  },
  {
    org: 'BITS School of Management (BITSoM), Mumbai',
    title: 'MBA, Digital Leadership',
    dates: '2024 to 2026',
    logo: '/img/logos/bitsom_logo.png',
    summary: 'Valedictorian for best academic performance, Class of 2026.',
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
    summary: 'Recognised as an Accenture Top Data Scientist (top 20% globally). 11 awards.',
    points: [
      'Led a counterfeit detection product (ML plus a hybrid rules engine) that prevented ~$10M in losses and cut expert review time ~90%',
      'Owned a recommendation engine that cut product selection time ~65%, and an AI chatbot that cut decision time ~85%',
      'Raised adoption of newer products ~20% with a risk-based decision signal',
      'Won VP endorsement to convert 4+ PoCs into ~$0.4M of projects',
    ],
  },
  {
    org: 'BRIDGEi2i Analytics Solutions (acquired by Accenture)',
    title: 'Senior Analytics Consultant',
    dates: 'Jun 2018 to Apr 2022',
    logo: '/img/logos/bridgei2i_logo.jpeg',
    summary: 'Ai2i Icon for AI/ML excellence and capability building. 9 awards.',
    points: [
      'Built budget optimisation and simulation modules for a Fortune 500 B2B client: ~6% higher marketing profit, decisions in half the time',
      'Marketing mix model that justified $20M+ of annual marketing spend to leadership',
      'Prevented a ~$1.5M revenue target miss with a forecasting and monitoring dashboard',
      'Led company-wide SQL and Excel training programmes (SCaLa), 450+ people trained over 4 years',
    ],
  },
  {
    org: 'PSG College of Technology, Coimbatore',
    title: 'B.E. Mechanical Engineering',
    dates: '2014 to 2018',
    logo: '/img/logos/PSG_College_of_Technology_logo.png',
    summary: 'First class. Internships at DRDL and Bharat Dynamics; published research paper.',
    points: [],
  },
];

export const builds = [
  {
    title: 'AI contract risk reviewer',
    blurb:
      'Splits B2B contracts into clauses, flags 10 high-risk clause types and scores the risk using several LLMs (GPT-4o, Claude, Gemini). FastAPI and React.',
    tags: ['LLMs', 'Multi-model', 'Team project'],
    // TODO(Anirudh): state your exact role on this team project.
    repo: 'https://github.com/rrb-ragini/AIAP_15_AI-Powered-Contract-Risk-Management',
  },
  {
    title: 'Local RAG, in pure Python',
    blurb:
      'Question answering over your own documents, fully local: chunking, sentence-transformer embeddings, Weaviate vector search and a Streamlit UI.',
    tags: ['RAG', 'Embeddings', 'Weaviate'],
    repo: 'https://github.com/nandurianirudh/local_rag_pure_python',
  },
  {
    title: 'Net worth tracker',
    blurb:
      'A full-stack personal finance tracker with live prices from market and broker APIs, scheduled refreshes and a Next.js dashboard on a FastAPI and Postgres backend.',
    tags: ['Full stack', 'Fintech', 'APIs'],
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

export type Doc = { title: string; org: string; file: string };

export const certificates: { group: string; items: Doc[] }[] = [
  {
    group: 'Awards and recognition',
    items: [
      { title: 'Merit List Certificate', org: 'BITSoM', file: '/docs/accolades/MERIT_LIST_CERTIFICATE.pdf' },
      { title: 'Teaching and Mentoring', org: 'Accenture', file: '/docs/accolades/ACN_Teaching_Certificate.pdf' },
      { title: 'Actively Innovate', org: 'Accenture', file: '/docs/accolades/Actively_Innovate_Ruchik.pdf' },
      { title: 'Care Deeply', org: 'Accenture', file: '/docs/accolades/care_deeply_ruchik.pdf' },
      { title: 'Client Value Creation', org: 'Accenture', file: '/docs/accolades/Client_Value_Creation_Sanjeev.pdf' },
      { title: 'Cool Collaborator and STAR', org: 'Accenture', file: '/docs/accolades/cool_collaborator_star_award.pdf' },
      { title: 'Senior Appreciation', org: 'Accenture', file: '/docs/accolades/Hemanshu_Senior_Appreciation_Award.pdf' },
      { title: 'IS Elite Advocate', org: 'Accenture', file: '/docs/accolades/IS_Elite_Certificate.pdf' },
      { title: 'Stewardship', org: 'Accenture', file: '/docs/accolades/ashmita_stewardship.pdf' },
      { title: 'Ai2i Icon', org: 'BRIDGEi2i', file: '/docs/accolades/Ai2i_Letter.pdf' },
      { title: 'Torch Bearer', org: 'BRIDGEi2i', file: '/docs/accolades/BU_Torch_Bearer.pdf' },
      { title: 'MMM Team Award', org: 'BRIDGEi2i', file: '/docs/accolades/MMM_Team_Award.pdf' },
      { title: 'SCaLa Annual Award', org: 'BRIDGEi2i', file: '/docs/accolades/ScaLa_Annual_Award.pdf' },
      { title: 'Spot Award', org: 'BRIDGEi2i', file: '/docs/accolades/Spot_Award.pdf' },
      { title: 'Published research paper', org: 'International Journal of Engineering Research & Technology', file: '/docs/accolades/Research_Paper.pdf' },
    ],
  },
  {
    group: 'Courses',
    items: [
      { title: 'Generative AI with LLMs', org: 'DeepLearning.AI and AWS', file: '/docs/course_certificates/aws_deeplearning_genai_llm.pdf' },
      { title: 'Introduction to LLMs', org: 'Google Cloud', file: '/docs/course_certificates/gcp_introduction_llm.pdf' },
      { title: 'Data Science Professional Certificate', org: 'IBM', file: '/docs/course_certificates/IBM_data_science.pdf' },
      { title: 'Spark Specialization', org: 'IBM', file: '/docs/course_certificates/IBM_spark_specialization.pdf' },
      { title: 'Python for Everybody', org: 'University of Michigan', file: '/docs/course_certificates/Michigan_Python_specialization.pdf' },
      { title: 'ChatGPT for Excel', org: 'Coursera', file: '/docs/course_certificates/coursera_chatgpt_beginners_excel.pdf' },
      { title: 'Pre-MBA Statistics', org: 'IIM Ahmedabad', file: '/docs/course_certificates/IIMA_premba_statistics.pdf' },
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
    group: 'Internships',
    items: [
      { title: 'Internship', org: 'Defence Research and Development Laboratory (DRDL)', file: '/docs/internship/DRDL_Internship_Certificate.pdf' },
      { title: 'Internship', org: 'Bharat Dynamics Limited', file: '/docs/internship/BDL_Internship.pdf' },
    ],
  },
  {
    group: 'Leadership and extracurricular',
    items: [
      { title: 'Global Leaders’ Forum', org: 'PSG College of Technology', file: '/docs/extra_curricular/GLF_Certificates.pdf' },
      { title: 'Model United Nations awards', org: 'Various', file: '/docs/extra_curricular/MUN_Awards.pdf' },
      { title: 'Model United Nations executive board', org: 'Various', file: '/docs/extra_curricular/MUN_EB.pdf' },
      { title: 'Paathshaala', org: 'PSG College of Technology', file: '/docs/extra_curricular/Paathshaala_Certificates.pdf' },
      { title: 'The Bridge', org: 'PSG College of Technology', file: '/docs/extra_curricular/THE_BRIDGE_Certificates.pdf' },
    ],
  },
];
