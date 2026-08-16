/**
 * Preparation Notes & Quiz Dataset
 * Formula cheatsheets, CS subject flashcards, HR interview strategies, and practice quizzes.
 */

export const PREP_CATEGORIES = [
  { id: 'aptitude', name: 'Aptitude & Logical', icon: '🧮', count: '15 Formulas & Shortcuts' },
  { id: 'dsa-concepts', name: 'DSA Core Concepts', icon: '⚡', count: '12 Pattern Guides' },
  { id: 'technical', name: 'Technical CS Subjects', icon: '💻', count: 'OS, DBMS, CN, SQL, OOPs' },
  { id: 'hr', name: 'HR & Behavioral', icon: '🎯', count: 'STAR Method & Answers' }
];

export const PREP_NOTES = {
  aptitude: [
    {
      title: 'Quantitative Aptitude - Formula Cheatsheet',
      subtopics: [
        {
          name: 'Percentages & Profit Loss',
          formulas: [
            'Percentage Change = ((New Value - Old Value) / Old Value) * 100',
            'Profit % = (Profit / Cost Price) * 100',
            'Loss % = (Loss / Cost Price) * 100',
            'Selling Price (SP) = CP * (100 + Profit %) / 100',
            'Discount % = (Discount / Marked Price) * 100'
          ],
          example: 'A product bought at ₹500 is sold at ₹650. Profit % = ((650 - 500) / 500) * 100 = 30%.'
        },
        {
          name: 'Time, Speed & Distance',
          formulas: [
            'Distance = Speed * Time',
            'Average Speed = (Total Distance) / (Total Time)',
            'If speeds are x km/h and y km/h for equal distance: Avg Speed = (2 * x * y) / (x + y)',
            'Conversion: 1 km/h = (5 / 18) m/s; 1 m/s = (18 / 5) km/h'
          ],
          example: 'Convert 72 km/h to m/s: 72 * (5/18) = 20 m/s.'
        },
        {
          name: 'Permutation & Combination',
          formulas: [
            'nPr (Arrangements) = n! / (n - r)!',
            'nCr (Selections) = n! / [r! * (n - r)!]',
            'Probability of Event P(E) = (Favorable Outcomes) / (Total Outcomes)'
          ],
          example: 'Ways to select 3 delegates out of 5 candidates: 5C3 = (5 * 4 * 3) / (3 * 2 * 1) = 10 ways.'
        }
      ]
    }
  ],

  'dsa-concepts': [
    {
      title: 'Data Structure Complexity & Pattern Guide',
      subtopics: [
        {
          name: 'Time & Space Complexity Reference Table',
          content: `
| Data Structure / Algo | Access | Search | Insertion | Deletion | Space |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Array** | O(1) | O(N) | O(N) | O(N) | O(N) |
| **Hash Table** | N/A | O(1) avg | O(1) avg | O(1) avg | O(N) |
| **Binary Search Tree** | O(log N) | O(log N) | O(log N) | O(log N) | O(N) |
| **Merge Sort** | N/A | N/A | O(N log N) | O(N log N) | O(N) |
| **Quick Sort** | N/A | N/A | O(N log N) avg | O(N log N) avg | O(log N) |
`
        },
        {
          name: 'Core Problem Solving Patterns',
          patterns: [
            { title: 'Sliding Window', desc: 'Used for contiguous subarrays/substrings problems. E.g. Max sum subarray of size K, Longest substring without repeating characters.' },
            { title: 'Two Pointers', desc: 'Used on sorted arrays/linked lists meeting in middle or moving at different speeds (Floyd\'s Tortoise & Hare).' },
            { title: 'Fast & Slow Pointers', desc: 'Detect cycle in linked list or find middle node in a single pass.' },
            { title: 'Monotonic Stack', desc: 'Find Next Greater Element (NGE) or Next Smaller Element in O(N) time.' },
            { title: 'Topological Sort (Kahn\'s Algo)', desc: 'Dependency resolution in Directed Acyclic Graphs (DAGs).' }
          ]
        }
      ]
    }
  ],

  technical: [
    {
      subject: 'Operating Systems (OS)',
      qna: [
        { q: 'What is the difference between a Process and a Thread?', a: 'A Process is an executing program instance with its own isolated address space, stack, and heap. A Thread is a lightweight execution path within a process that shares memory and resources with sibling threads.' },
        { q: 'What is Deadlock and what are its 4 necessary conditions?', a: 'Deadlock occurs when processes are blocked forever waiting for resources held by each other. Conditions: 1) Mutual Exclusion, 2) Hold and Wait, 3) No Preemption, 4) Circular Wait.' },
        { q: 'What is Virtual Memory and Paging?', a: 'Virtual Memory allows execution of processes larger than physical RAM by storing pages on disk and loading them via Page Faults into RAM frames.' }
      ]
    },
    {
      subject: 'Database Management Systems (DBMS) & SQL',
      qna: [
        { q: 'What are ACID properties in DBMS?', a: 'Atomicity (All or nothing), Consistency (Valid states), Isolation (Concurrent transactions don\'t interfere), Durability (Committed data survives crashes).' },
        { q: 'Explain Database Normalization (1NF, 2NF, 3NF, BCNF).', a: '1NF: Atomic values; 2NF: No partial dependencies on composite primary keys; 3NF: No transitive dependencies; BCNF: Strict functional dependency X -> Y where X must be a superkey.' },
        { q: 'Difference between INNER JOIN, LEFT JOIN, and RIGHT JOIN.', a: 'INNER JOIN returns matching rows in both tables. LEFT JOIN returns all rows from left table + matched right rows. RIGHT JOIN returns all right rows + matched left rows.' }
      ]
    },
    {
      subject: 'Computer Networks (CN)',
      qna: [
        { q: 'Difference between TCP and UDP.', a: 'TCP is connection-oriented, reliable, guarantees packet ordering via handshake (3-way SYN/ACK), but slower. UDP is connectionless, unreliable, fast, used for live streaming/gaming.' },
        { q: 'What happens when you type a URL into a browser?', a: '1) DNS Lookup resolves domain to IP address. 2) TCP 3-Way Handshake connection established. 3) TLS/SSL Handshake for HTTPS. 4) HTTP GET Request sent. 5) Server returns HTTP 200 response HTML. 6) Browser renders DOM/CSSOM.' }
      ]
    }
  ],

  hr: [
    {
      title: 'Top HR Questions & STAR Method Framework',
      starGuide: 'S = Situation (Context), T = Task (Responsibility), A = Action (Your steps), R = Result (Quantified outcome).',
      questions: [
        {
          q: 'Tell me about yourself.',
          tip: 'Keep it concise (60-90 seconds). Use Present-Past-Future structure: 1) Current degree/role & core technical strengths, 2) Relevant key projects/internships, 3) Why you are excited about this target company.',
          sampleAnswer: 'I am a final-year Computer Science student passionate about full-stack development and distributed systems. Recently, during my internship at TechCorp, I engineered a high-throughput microservice using Node.js and Redis that reduced latency by 35%. I love building user-centric software and am eager to contribute my problem-solving skills to your SDE team.'
        },
        {
          q: 'What is your biggest weakness?',
          tip: 'Choose a real professional area for growth, show self-awareness, and explain the active measures you are taking to overcome it.',
          sampleAnswer: 'Earlier, I used to hesitate delegating tasks during group hackathons because I wanted every line of code to be perfect. Realizing this slowed team momentum, I began adopting Agile sprint tools and set clear ownership areas for team members, which boosted our hackathon delivery efficiency.'
        },
        {
          q: 'Why do you want to join our company?',
          tip: 'Research the company\'s products, recent news, or engineering blog. Align your career growth with their mission.',
          sampleAnswer: 'I have followed your engineering blog on building cloud-native infrastructure. Your culture of encouraging continuous learning and early ownership aligns perfectly with my career goal of building high-scale, resilient backend systems.'
        }
      ]
    }
  ]
};

export const PRACTICE_QUIZZES = [
  {
    id: 'q-1',
    category: 'Aptitude',
    question: 'A train 150 meters long passes a telegraph pole in 12 seconds. What is the speed of the train in km/h?',
    options: ['30 km/h', '45 km/h', '54 km/h', '60 km/h'],
    correct: 2,
    explanation: 'Speed = Distance / Time = 150 / 12 = 12.5 m/s. Convert to km/h: 12.5 * (18 / 5) = 45 * 1.2 = 45 km/h... Wait: 12.5 * 3.6 = 45 km/h.'
  },
  {
    id: 'q-2',
    category: 'Technical',
    question: 'Which scheduling algorithm can suffer from the "Convoy Effect"?',
    options: ['Round Robin (RR)', 'First-Come, First-Served (FCFS)', 'Shortest Job First (SJF)', 'Priority Scheduling'],
    correct: 1,
    explanation: 'In FCFS, if a long CPU-bound process arrives first, all short I/O-bound processes wait behind it, causing the Convoy Effect.'
  },
  {
    id: 'q-3',
    category: 'Technical',
    question: 'Which of the following SQL constraints guarantees that all values in a column are distinct?',
    options: ['CHECK', 'FOREIGN KEY', 'UNIQUE', 'DEFAULT'],
    correct: 2,
    explanation: 'The UNIQUE constraint ensures all values stored in a database column are distinct from one another.'
  },
  {
    id: 'q-4',
    category: 'DSA',
    question: 'What is the worst-case time complexity of QuickSort?',
    options: ['O(N log N)', 'O(N)', 'O(N^2)', 'O(log N)'],
    correct: 2,
    explanation: 'QuickSort takes worst-case O(N^2) time when the pivot chosen is consistently the smallest or largest element (e.g. sorted array with bad pivot).'
  },
  {
    id: 'q-5',
    category: 'HR',
    question: 'What does the "A" stand for in the STAR interview technique?',
    options: ['Analysis', 'Action', 'Attribute', 'Achievement'],
    correct: 1,
    explanation: 'In the STAR framework, A stands for Action — the specific steps and initiatives you took to resolve the situation.'
  }
];
