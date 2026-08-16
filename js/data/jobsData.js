/**
 * Job Portal Dataset
 * Realistically detailed tech job listings with comprehensive descriptions.
 */

export const JOBS_DATA = [
  {
    id: 'job-1',
    title: 'Frontend Engineer (React / Next.js)',
    company: 'Nexus AI Labs',
    logo: '⚡',
    location: 'Remote (India)',
    type: 'Full-time',
    experience: '0-2 Yrs',
    salary: '₹14 LPA - ₹20 LPA',
    postedDays: '1 day ago',
    featured: true,
    tags: ['React', 'TypeScript', 'Tailwind', 'Next.js', 'Web Vitals'],
    applicantsCount: 42,
    description: 'Nexus AI Labs is seeking a passionate Frontend Engineer to craft high-performance, real-time AI user interfaces. You will collaborate directly with machine learning researchers and product designers to build intuitive dashboards, canvas interfaces, and streaming AI workflow engines.',
    responsibilities: [
      'Build modular, accessible, and ultra-fast UI components using React, TypeScript, and Tailwind CSS.',
      'Optimize web app performance, aiming for < 1s Largest Contentful Paint (LCP) and top Core Web Vitals.',
      'Integrate WebSocket and Server-Sent Event (SSE) streams for real-time generative AI feedback.',
      'Write comprehensive unit tests with Vitest and integration tests with Playwright.'
    ],
    requirements: [
      'Strong proficiency in JavaScript (ES6+), HTML5, CSS3, and React Hooks.',
      'Hands-on experience with TypeScript, Next.js, and state management (Zustand/Redux).',
      'Solid understanding of browser rendering pipelines, DOM manipulation, and responsive web design.',
      'Degree in Computer Science, IT, or equivalent practical software engineering experience.'
    ],
    perks: ['100% Remote', 'Flexible Hours', '₹50,000 Home Office Setup Allowance', 'Health Insurance for Family', 'Annual Learning Grant']
  },
  {
    id: 'job-2',
    title: 'Graduate Software Development Engineer (SDE-1)',
    company: 'CloudScale Inc.',
    logo: '☁️',
    location: 'Bangalore, KA',
    type: 'Full-time',
    experience: '0-1 Yrs',
    salary: '₹18 LPA - ₹24 LPA',
    postedDays: '2 days ago',
    featured: true,
    tags: ['Java', 'Spring Boot', 'AWS', 'Microservices', 'Distributed Systems'],
    applicantsCount: 128,
    description: 'Join CloudScale as an SDE-1 to help construct next-generation cloud infrastructure services handling billions of requests daily. You will work on distributed caching, multi-tenant databases, and high-throughput API gateways.',
    responsibilities: [
      'Design, write, and deploy resilient Java / Spring Boot microservices.',
      'Participate in code reviews, architectural discussions, and system reliability initiatives.',
      'Monitor production services, debug high-concurrency bottlenecks, and optimize SQL/NoSQL queries.',
      'Collaborate in an Agile Scrum squad with automated CI/CD pipelines.'
    ],
    requirements: [
      'Strong knowledge of Data Structures, Algorithms, and Object-Oriented Programming (OOPs).',
      'Proficiency in Java, C++, or Go.',
      'Understanding of relational databases (PostgreSQL/MySQL), indexing, and basic OS concepts.',
      'B.Tech / B.E. in CS / IT / ECE with 7.5+ CGPA (2024 / 2025 / 2026 Batch).'
    ],
    perks: ['Free Gourmet On-site Meals', 'Relocation Allowance', 'Annual Tech Conference Pass', 'Comprehensive Medical & Term Insurance']
  },
  {
    id: 'job-3',
    title: 'Full Stack Engineer (Node.js & React)',
    company: 'FinPulse Systems',
    logo: '💳',
    location: 'Hybrid (Hyderabad)',
    type: 'Full-time',
    experience: '1-3 Yrs',
    salary: '₹16 LPA - ₹22 LPA',
    postedDays: '3 days ago',
    featured: false,
    tags: ['Node.js', 'React', 'PostgreSQL', 'Redis', 'Docker'],
    applicantsCount: 89,
    description: 'FinPulse is revolutionizing B2B automated payments. We are looking for a versatile Full Stack Engineer to scale our payment processing engine and user management portal.',
    responsibilities: [
      'Develop secure REST & GraphQL APIs using Node.js/Express and TypeScript.',
      'Create responsive web dashboards with React and custom analytics charts.',
      'Implement webhooks, fraud-detection event handlers, and idempotent transaction flows.',
      'Manage database schemas, migrations, and Redis caching layers.'
    ],
    requirements: [
      '1+ years of commercial development experience across the MERN / PERN stack.',
      'Strong grasp of REST principles, JWT authentication, OAuth2, and database indexing.',
      'Familiarity with containerization (Docker) and Cloud deployment (AWS S3, EC2).'
    ],
    perks: ['Hybrid (2 days office)', 'Stock Options (ESOPs)', 'Wellness Allowance', 'Top-tier Health Coverage']
  },
  {
    id: 'job-4',
    title: 'AI / Machine Learning Engineer (Junior)',
    company: 'Cognitive Mind AI',
    logo: '🤖',
    location: 'Remote (India)',
    type: 'Full-time',
    experience: '0-2 Yrs',
    salary: '₹20 LPA - ₹28 LPA',
    postedDays: 'Just now',
    featured: true,
    tags: ['Python', 'PyTorch', 'LLMs', 'LangChain', 'FastAPI'],
    applicantsCount: 65,
    description: 'Work at the cutting edge of GenAI! Cognitive Mind AI is building autonomous enterprise workflow agents. We need an ML Engineer to fine-tune open-weight models, implement RAG systems, and deploy API endpoints.',
    responsibilities: [
      'Build retrieval-augmented generation (RAG) pipelines using Vector DBs (Qdrant/Pinecone).',
      'Fine-tune Llama / Mistral models on specialized domain datasets.',
      'Deploy low-latency Python FastAPI backend services for inference.',
      'Evaluate model performance, hallucination rates, and prompt efficiency.'
    ],
    requirements: [
      'Solid programming skills in Python, NumPy, Pandas, and PyTorch or TensorFlow.',
      'Hands-on project experience with LLMs, embeddings, and Transformer architectures.',
      'Understanding of vector databases, semantic search, and prompt engineering.',
      'Degree in CS, AI/Data Science, Mathematics, or related quantitative field.'
    ],
    perks: ['Remote-First Culture', 'GPU Cloud Budget', 'Unlimited Paid Time Off (PTO)', 'Annual Global Team Retreat']
  },
  {
    id: 'job-5',
    title: 'Systems & DevOps Trainee Engineer',
    company: 'DataFortress Cloud',
    logo: '🛡️',
    location: 'Pune, MH',
    type: 'Full-time',
    experience: '0-1 Yrs',
    salary: '₹8 LPA - ₹12 LPA',
    postedDays: '4 days ago',
    featured: false,
    tags: ['Linux', 'Docker', 'Kubernetes', 'Bash', 'Terraform'],
    applicantsCount: 110,
    description: 'DataFortress manages secure infrastructure for Fortune 500 banks. We are recruiting Trainee DevOps Engineers interested in cloud architecture, CI/CD pipelines, and security automation.',
    responsibilities: [
      'Assist in provisioning cloud infrastructure using Terraform and Ansible.',
      'Set up continuous delivery pipelines using GitHub Actions and Jenkins.',
      'Monitor cluster health, set up Prometheus/Grafana alerts, and respond to incidents.',
      'Automate system administration tasks using Python and Bash scripts.'
    ],
    requirements: [
      'In-depth knowledge of Linux administration (RHEL/Ubuntu), file systems, and CLI tools.',
      'Basic understanding of Networking (TCP/IP, DNS, VPN, Firewalls, Load Balancers).',
      'Knowledge of Docker containerization concepts.',
      'Bachelor’s in CS / IT / Electrical / MCA.'
    ],
    perks: ['Certification Subsidies (AWS/CKA)', 'On-site Gym & Gaming Lounge', 'Shift Allowance', 'Health Insurance']
  },
  {
    id: 'job-6',
    title: 'Associate Data Analyst',
    company: 'OmniAnalytics Global',
    logo: '📊',
    location: 'Delhi NCR (Gurugram)',
    type: 'Full-time',
    experience: '0-2 Yrs',
    salary: '₹9 LPA - ₹13 LPA',
    postedDays: '5 days ago',
    featured: false,
    tags: ['SQL', 'Python', 'Power BI', 'Excel', 'Statistics'],
    applicantsCount: 154,
    description: 'Transform raw data into business intelligence! OmniAnalytics is hiring an Associate Data Analyst to analyze e-commerce consumer trends, build executive dashboards, and automate reporting.',
    responsibilities: [
      'Write complex SQL queries (Window functions, CTEs, Joins) on BigQuery & Snowflake.',
      'Design interactive dashboards in Power BI / Tableau for key executive KPIs.',
      'Perform exploratory data analysis (EDA) using Python (Pandas, Seaborn).',
      'Present actionable insights to product and growth teams.'
    ],
    requirements: [
      'Expertise in SQL query optimization and relational database concepts.',
      'Proficiency in Python or R for data analysis.',
      'Experience with BI tools (PowerBI, Tableau, Looker) and Advanced Excel.',
      'Degree in Statistics, Mathematics, Economics, CS, or Engineering.'
    ],
    perks: ['Hybrid Work Model', 'Performance Bonuses', 'Mentorship Program', 'Laptop & Gadgets']
  },
  {
    id: 'job-7',
    title: 'Software Engineer Intern (Summer 2026)',
    company: 'Apex Technologies',
    logo: '🚀',
    location: 'Bangalore, KA',
    type: 'Internship',
    experience: '0 Yrs (Fresher / Student)',
    salary: '₹60,000 / month Stipend',
    postedDays: '2 days ago',
    featured: true,
    tags: ['C++', 'Python', 'DSA', 'OOPs', 'Problem Solving'],
    applicantsCount: 310,
    description: '6-Month Internship with high PPO (Pre-Placement Offer) conversion potential up to ₹22 LPA. Work alongside senior engineers building scalable consumer mobile and web applications.',
    responsibilities: [
      'Implement feature requests under senior mentor guidance.',
      'Write clean, well-tested code in Python, C++, or JavaScript.',
      'Participate in daily standups, code walkthroughs, and internal tech talks.'
    ],
    requirements: [
      'Currently pursuing B.Tech / B.E. / M.Tech in CS/IT (Graduating in 2026 / 2027).',
      'Strong problem-solving capability and DSA foundation.',
      'Personal projects on GitHub demonstrating coding capability.'
    ],
    perks: ['High PPO Conversion Rate', 'Free Lunch & Snacks', 'Certificate of Excellence', 'Stipend + Housing Allowance']
  }
];
