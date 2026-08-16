/**
 * Company Hiring Process & Exam Patterns Dataset
 * Detailed selection blueprints for major IT & Product companies.
 */

export const COMPANIES_DATA = [
  {
    id: 'tcs',
    name: 'TCS (Tata Consultancy Services)',
    logo: '🔷',
    tier: 'Service Based',
    roles: ['TCS Ninja (3.36 - 3.6 LPA)', 'TCS Digital (7.0 - 7.5 LPA)', 'TCS Prime (9.0 - 11.5 LPA)'],
    batchEligibility: '2024 / 2025 / 2026 Batch',
    cgpaCriteria: '60% or 6.0 CGPA across 10th, 12th, and UG (Max 1 Active Backlog allowed at exam time)',
    selectionProcess: [
      { step: 'Step 1', title: 'TCS NQT National Test', desc: 'Online proctored test conducted via TCS iON.' },
      { step: 'Step 2', title: 'Technical Interview', desc: 'CS fundamentals, project deep dive, coding task.' },
      { step: 'Step 3', title: 'Managerial & HR Round', desc: 'Situational scenarios, willingness to relocate, shift flexibility.' }
    ],
    examPattern: {
      duration: '165 Minutes Total',
      sections: [
        { section: 'Foundation Aptitude', questions: 65, duration: '75 Mins', marking: 'No negative marking' },
        { section: 'Advanced Quantitative & Reasoning', questions: 15, duration: '25 Mins', marking: 'Higher weightage for Digital/Prime' },
        { section: 'Advanced Coding (2 Problems)', questions: 2, duration: '55 Mins', marking: 'Automated test cases (Hands-on C++/Java/Python)' }
      ]
    },
    syllabus: [
      { section: 'Quantitative Aptitude', topics: ['Percentages', 'Profit & Loss', 'Ratios', 'Work & Time', 'Speed & Distance', 'Permutations & Probability', 'Data Interpretation'] },
      { section: 'Logical & Verbal', topics: ['Blood Relations', 'Syllogisms', 'Seating Arrangement', 'Reading Comprehension', 'Sentence Correction', 'Para Jumbles'] },
      { section: 'Coding & CS Fundamentals', topics: ['Array manipulation', 'String reversing/parsing', 'Matrix operations', 'GCD & Prime algorithms', 'SQL Queries (JOINS, Group By)', 'OOPs concepts'] }
    ],
    frequentQuestions: [
      'Write a program to print the Nth Fibonacci number using dynamic programming vs recursion.',
      'Explain the difference between Primary Key, Unique Key, and Foreign Key in DBMS.',
      'What is Method Overloading vs Method Overriding in Java/C++?',
      'Given an array, move all zeroes to the end while maintaining relative order of non-zero elements.'
    ],
    preparationTips: [
      'Focus heavily on time management during the Foundation section — you cannot switch back to previous sections once submitted.',
      'For TCS Digital/Prime upgraded offers, solve both Advanced Coding problems with 100% test cases passing.',
      'Be prepared to write code on paper or in a basic text box without auto-complete during the face-to-face interview.'
    ]
  },

  {
    id: 'infosys',
    name: 'Infosys',
    logo: '🔵',
    tier: 'Service Based',
    roles: ['System Engineer (3.6 LPA)', 'Differential Specialist Engineer - DSE (6.25 LPA)', 'Specialist Programmer - SP (9.5 LPA)'],
    batchEligibility: '2024 / 2025 / 2026 Graduating Batches',
    cgpaCriteria: '60% throughout academics (10th, 12th, Diploma/UG). No active backlogs at time of joining.',
    selectionProcess: [
      { step: 'Step 1', title: 'InfyTQ / HackWithInfy Exam', desc: 'Online coding challenge & aptitude test.' },
      { step: 'Step 2', title: 'Technical Interview', desc: 'Coding, Data Structures, SQL, DBMS.' },
      { step: 'Step 3', title: 'HR Round', desc: 'Verification, communication skills check.' }
    ],
    examPattern: {
      duration: '100 - 180 Minutes (Varies by role path)',
      sections: [
        { section: 'Reasoning Ability', questions: 15, duration: '25 Mins', marking: 'Standard cutoff' },
        { section: 'Mathematical Ability', questions: 10, duration: '35 Mins', marking: 'High accuracy required' },
        { section: 'Verbal Ability', questions: 20, duration: '20 Mins', marking: 'Fast pace' },
        { section: 'Pseudo Code & Mathematical Coding', questions: 5, duration: '10 Mins', marking: 'Core logic test' },
        { section: 'Specialist Coding (HackWithInfy)', questions: 3, duration: '180 Mins', marking: 'Advanced DSA (DP, Graphs, Greedy)' }
      ]
    },
    syllabus: [
      { section: 'Pseudo Code', topics: ['Data Types & Scope', 'Recursion tracing', 'Bitwise operations', 'Array index bounds'] },
      { section: 'Specialist Programming (SP)', topics: ['Dynamic Programming on Grids', 'Graph Shortest Paths (Dijkstra)', 'Segment Trees', 'Disjoint Set Union (DSU)'] }
    ],
    frequentQuestions: [
      'Solve the Longest Increasing Subsequence (LIS) problem.',
      'Explain ACID properties in database management systems with real-world examples.',
      'Design a schema for a Library Management System.',
      'Write a function to detect a loop in a Singly Linked List (Floyd’s Cycle Finding algorithm).'
    ],
    preparationTips: [
      'HackWithInfy is the fastest route to land the ₹9.5 LPA Specialist Programmer (SP) role.',
      'Practice solving Medium/Hard problems on Dynamic Programming and Graphs.'
    ]
  },

  {
    id: 'amazon',
    name: 'Amazon',
    logo: '📦',
    tier: 'Product Giant',
    roles: ['SDE Intern (₹80k/mo stipend)', 'SDE 1 (₹28 LPA - ₹45 LPA total package)'],
    batchEligibility: 'BE / B.Tech / M.Tech / MCA',
    cgpaCriteria: '7.0+ CGPA preferred, 0 Active Backlogs.',
    selectionProcess: [
      { step: 'Step 1', title: 'Online Assessment (OA)', desc: '2 DSA Coding Questions + Work Style Survey (Amazon Leadership Principles).' },
      { step: 'Step 2', title: 'Tech Round 1 (Data Structures)', desc: 'Problem solving, live coding on Amazon Chime.' },
      { step: 'Step 3', title: 'Tech Round 2 (Algorithms & System Design)', desc: 'Object-Oriented Design (OOD), trees/graphs.' },
      { step: 'Step 4', title: 'Bar Raiser Round', desc: 'Deep dive into Amazon Leadership Principles + Hard DSA/Design problem.' }
    ],
    examPattern: {
      duration: '90 Mins (OA)',
      sections: [
        { section: 'DSA Coding (2 Problems)', questions: 2, duration: '70 Mins', marking: 'HackerRank test suite' },
        { section: 'Work Style Assessment', questions: 20, duration: '20 Mins', marking: 'Leadership Principle alignment check' }
      ]
    },
    syllabus: [
      { section: 'Core DSA Focus', topics: ['Trees & BST', 'Heap / Priority Queue', 'Graph BFS/DFS', 'Sliding Window', 'LRU Cache implementation', 'Tries'] },
      { section: 'Leadership Principles', topics: ['Customer Obsession', 'Ownership', 'Bias for Action', 'Deliver Results', 'Dive Deep'] }
    ],
    frequentQuestions: [
      'Design an In-Memory File System or LRU Cache.',
      'Find the Top K Frequent Elements in a stream of words.',
      'Serialize and Deserialize a Binary Tree.',
      'Tell me about a time when you faced a difficult technical challenge and how you handled it (STAR format).'
    ],
    preparationTips: [
      'Prepare 2-3 STAR format stories for EVERY Amazon Leadership Principle.',
      'Focus heavily on Tree traversals, Heap/Priority Queue problems, and Graph algorithms.'
    ]
  },

  {
    id: 'google',
    name: 'Google',
    logo: '🌐',
    tier: 'Product Giant',
    roles: ['STEP Intern (₹1.1L/mo stipend)', 'Software Engineer - University Graduate (₹35 LPA - ₹55 LPA)'],
    batchEligibility: 'BS / MS / PhD in Computer Science or related quantitative field',
    cgpaCriteria: 'No hard CGPA cutoff, but high academic standing & competitive programming portfolio valued.',
    selectionProcess: [
      { step: 'Step 1', title: 'Online Challenge (Google Coding Challenge)', desc: '2 Algorithm problems.' },
      { step: 'Step 2', title: 'Technical Telephone Screen', desc: '45-minute live coding in Google Docs / CoderPad.' },
      { step: 'Step 3', title: 'Onsite Interview Loops (4 Rounds)', desc: '3 Technical DSA/Algorithm rounds + 1 Googley-ness (Culture Fit) round.' }
    ],
    examPattern: {
      duration: '45 Minutes per Interview Round',
      sections: [
        { section: 'Algorithm Design & Analysis', questions: 1, duration: '40 Mins', marking: 'Evaluates code correctness, time complexity, clean code style' },
        { section: 'Googley-ness & Leadership', questions: 5, duration: '45 Mins', marking: 'Inclusivity, ethics, teamwork, handling ambiguity' }
      ]
    },
    syllabus: [
      { section: 'Advanced Algorithms', topics: ['Dynamic Programming', 'Graph Theory (Tarjan, Topological Sort)', 'Binary Search over Search Space', 'Tries & Disjoint Sets', 'Bitwise Tricks'] }
    ],
    frequentQuestions: [
      'Given a matrix of characters and a target word, search if word exists (Word Search II with Trie).',
      'Optimize task scheduling given dependencies and resource constraints (Topological Sort).',
      'Calculate the maximum rainwater trapped in a 3D elevation map.'
    ],
    preparationTips: [
      'Speak your thought process aloud continuous throughout the 45-minute interview.',
      'Always analyze time and space complexity in Big-O notation before you begin typing.'
    ]
  },

  {
    id: 'accenture',
    name: 'Accenture',
    logo: '🟣',
    tier: 'Service Based',
    roles: ['Advanced Application Engineering Analyst (AAEA - 6.5 LPA)', 'Associate Software Engineer (ASE - 4.5 LPA)'],
    batchEligibility: 'BE / B.Tech / MCA / M.Sc',
    cgpaCriteria: '65% or 6.5 CGPA throughout academics. No active backlogs allowed.',
    selectionProcess: [
      { step: 'Step 1', title: 'Cognitive & Technical Assessment', desc: 'MCQs on Verbal, Analytical, Pseudo code, MS Office, Networking.' },
      { step: 'Step 2', title: 'Coding Assessment', desc: '2 Hands-on coding questions.' },
      { step: 'Step 3', title: 'Communication Assessment', desc: 'Automated voice & pronunciation test.' },
      { step: 'Step 4', title: 'Virtual HR & Tech Interview', desc: 'Final discussion.' }
    ],
    examPattern: {
      duration: '90 Mins Cognitive + 45 Mins Coding',
      sections: [
        { section: 'Cognitive (Reasoning & Verbal)', questions: 50, duration: '50 Mins', marking: 'Sectional Cutoff' },
        { section: 'Technical (Pseudo code & Cloud/Security)', questions: 40, duration: '40 Mins', marking: 'Sectional Cutoff' },
        { section: 'Coding Assessment (2 Questions)', questions: 2, duration: '45 Mins', marking: 'Pass test cases' }
      ]
    },
    syllabus: [
      { section: 'Pseudo Code & Technical', topics: ['Bitwise XOR/AND puzzles', 'Loop iterations', 'Basic C/C++ pointers', 'Cloud computing basics', 'Cybersecurity fundamentals'] }
    ],
    frequentQuestions: [
      'Write a program to calculate the total count of numbers in an array whose binary representation has an odd number of 1s.',
      'Find the second largest element in an array without sorting.'
    ],
    preparationTips: [
      'Clear the Cognitive assessment mandatory cutoffs to unlock the Coding test stage.',
      'Ensure a quiet room with good microphone quality for the automated Communication Assessment.'
    ]
  }
];
