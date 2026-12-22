import { Project, SkillCategory, Milestone, ResumeData } from '../types';

export const LOGO_URL = "https://lh3.googleusercontent.com/aida/AEtjO1XdX0xvoXBxS83ec3rmar0StMNsdpVnlLuufftlklkjDGyXZSE-jxXnYn7CRWiXLzgNkL9o5dI-jtAEoP8dNNFErgyxAqhBR1Kw-tdlHcQK0cdJY_w_SJkfnwC3XHI3pYkwQkXncDRPN7mqlPYJHJWsKc9JGWUEIS8S1NVoFO2hE5ZcXztrOYPZBpxzi_q0mOe6w7umE-fSJPemKHMyicfqIbItfKNpyjzyL_uiDDIlO13YwqJfUzbh384";

export const PROJECTS: Project[] = [
  {
    "id": "homecare",
    "title": "Home Care Solutions",
    "version": "Client project",
    "category": "fullstack",
    "categoryLabel": "Full-stack web",
    "image": "",
    "altText": "Home appliance repair booking platform",
    "badges": [
      {
        "label": "Live website",
        "type": "primary"
      },
      {
        "label": "Service platform",
        "type": "tertiary"
      }
    ],
    "ratingOrStat": {
      "icon": "language",
      "text": "Deployed"
    },
    "description": "A home appliance repair website for a business in Lalitpur, Nepal, with service listings, repair requests and an admin workflow.",
    "architectureDetails": [
      "Responsive service catalog and repair request pages",
      "Next.js API routes for repair requests and jobs",
      "Supabase integration and admin request/job management"
    ],
    "techStack": [
      "Next.js",
      "React",
      "TypeScript",
      "Supabase",
      "Tailwind CSS"
    ],
    "repoUrl": "https://github.com/r-rajababushah/homecaresolutions",
    "liveDemoTitle": "Visit website",
    "liveDemoType": "website",
    "liveUrl": "https://homecaresolutions.store/"
  },
  {
    "id": "android-mirroring",
    "title": "Android Mirroring for macOS",
    "version": "Personal project",
    "category": "native",
    "categoryLabel": "Desktop / mobile",
    "image": "",
    "altText": "Android phone mirroring for Mac",
    "badges": [
      {
        "label": "Open source",
        "type": "primary"
      },
      {
        "label": "Personal project",
        "type": "secondary"
      }
    ],
    "ratingOrStat": {
      "icon": "code",
      "text": "Source available"
    },
    "description": "A native macOS project for mirroring and controlling Android devices over USB or wireless connections, built around ADB and scrcpy.",
    "architectureDetails": [
      "Swift and SwiftUI macOS interface",
      "ADB/scrcpy-based device connection and mirroring",
      "Repository documents setup, architecture and known limitations"
    ],
    "techStack": [
      "Swift",
      "SwiftUI",
      "ADB",
      "scrcpy",
      "Kotlin"
    ],
    "repoUrl": "https://github.com/r-rajababushah/AndroidMirroringForMac",
    "liveDemoTitle": "Project details",
    "liveDemoType": "architecture"
  }
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    "id": "web",
    "title": "Web Development",
    "icon": "web",
    "colorType": "primary",
    "description": "Building practical web interfaces and applications.",
    "skills": [
      "React",
      "Next.js",
      "TypeScript",
      "HTML",
      "CSS",
      "Tailwind CSS"
    ],
    "metricLabel": "Featured project",
    "metricValue": "Home Care Solutions"
  },
  {
    "id": "backend",
    "title": "Backend & Data",
    "icon": "storage",
    "colorType": "secondary",
    "description": "Developing skills in APIs, databases and backend systems.",
    "skills": [
      "Python",
      "JavaScript",
      "REST APIs",
      "SQL",
      "PostgreSQL",
      "Supabase"
    ],
    "metricLabel": "Learning focus",
    "metricValue": "Backend engineering"
  },
  {
    "id": "coursework",
    "title": "CSE Fundamentals",
    "icon": "memory",
    "colorType": "tertiary",
    "description": "Continuously strengthening core computer science concepts.",
    "skills": [
      "DSA",
      "OOP",
      "Operating Systems",
      "DBMS",
      "Computer Networks"
    ],
    "metricLabel": "Education",
    "metricValue": "B.Tech CSE • 2028"
  },
  {
    "id": "tools",
    "title": "Tools & Projects",
    "icon": "build",
    "colorType": "neutral",
    "description": "Exploring development workflows and platform integration.",
    "skills": [
      "Git",
      "GitHub",
      "Vercel",
      "Swift",
      "ADB",
      "scrcpy"
    ],
    "metricLabel": "Focus",
    "metricValue": "Building and learning"
  }
];

export const MILESTONES: Milestone[] = [
  {
    "id": "btech",
    "title": "B.Tech in Computer Science & Engineering",
    "period": "Expected 2028",
    "periodBadgeColor": "tertiary",
    "subtitle": "MUIT, Lucknow • Undergraduate student",
    "subtitleColor": "primary",
    "description": "Studying computer science fundamentals while developing practical projects and building skills in backend and full-stack engineering.",
    "tags": [
      "CSE",
      "Software Engineering",
      "Learning"
    ],
    "nodeColor": "primary"
  },
  {
    "id": "homecare",
    "title": "Home Care Solutions",
    "period": "Client project",
    "periodBadgeColor": "neutral",
    "subtitle": "Web development • Home appliance repair business",
    "subtitleColor": "secondary",
    "description": "A home appliance repair website for a business in Lalitpur, Nepal, with service listings, repair requests and an admin workflow.",
    "tags": [
      "Next.js",
      "Supabase",
      "Repair requests"
    ],
    "nodeColor": "secondary"
  },
  {
    "id": "mirror",
    "title": "Android Mirroring for macOS",
    "period": "Personal project",
    "periodBadgeColor": "neutral",
    "subtitle": "Open-source desktop project",
    "subtitleColor": "tertiary",
    "description": "A native macOS project for mirroring and controlling Android devices over USB or wireless connections, built around ADB and scrcpy.",
    "tags": [
      "Swift",
      "ADB",
      "scrcpy"
    ],
    "nodeColor": "tertiary"
  }
];

export const RESUME_DATA: ResumeData = {
  "name": "RAJABABU SHAH",
  "contact": {
    "phone": "+91 7319806300",
    "email": "rajababushah.in@gmail.com",
    "github": "https://github.com/r-rajababushah",
    "githubHandle": "github.com/r-rajababushah",
    "linkedin": "https://linkedin.com/in/rajababu-shah",
    "linkedinHandle": "linkedin.com/in/rajababu-shah",
    "location": "Lucknow, India"
  },
  "summary": "Third-year B.Tech Computer Science and Engineering student at MUIT, Lucknow, expected to graduate in 2028. Interested in backend engineering, full-stack development and AI applications. Building practical projects while strengthening computer science fundamentals. Open to internships and freelance opportunities.",
  "skills": {
    "languages": [
      "Python (learning)",
      "JavaScript",
      "TypeScript",
      "SQL"
    ],
    "frontend": [
      "React",
      "Next.js",
      "HTML/CSS",
      "Tailwind CSS"
    ],
    "backend": [
      "REST APIs",
      "Backend development (learning)"
    ],
    "database": [
      "Supabase",
      "PostgreSQL"
    ],
    "tools": [
      "Git",
      "GitHub",
      "Vercel"
    ]
  },
  "experience": [
    {
      "role": "Web Developer",
      "company": "Home Care Solutions",
      "type": "Client project • https://homecaresolutions.store/",
      "period": "",
      "points": [
        "Built a responsive home appliance repair website with service listings and repair request pages.",
        "Project source includes API routes and Supabase-backed request and job management."
      ]
    },
    {
      "role": "Personal Project",
      "company": "Android Mirroring for macOS",
      "type": "Source: https://github.com/r-rajababushah/AndroidMirroringForMac",
      "period": "",
      "points": [
        "Developed a macOS project for Android screen mirroring using Swift, ADB and scrcpy.",
        "Documented device setup, architecture and known limitations."
      ]
    }
  ],
  "education": [
    {
      "degree": "Bachelor of Technology, Computer Science and Engineering",
      "institution": "Maharishi University of Information Technology (MUIT), Lucknow",
      "period": "Expected 2028",
      "score": "",
      "details": "Third-year undergraduate"
    }
  ],
  "certifications": [
    "Responsive Web Design — freeCodeCamp",
    "JavaScript Algorithms and Data Structures — freeCodeCamp",
    "Front End Development Libraries — freeCodeCamp"
  ]
};

export const CODE_SNIPPETS = {
  "portfolio": "// Profile information — TypeScript example\nconst rajababu = {\n  name: 'Rajababu Shah',\n  role: 'CSE student',\n  graduation: 2028,\n  interests: ['Backend', 'Full-stack', 'AI'],\n  openToWork: true,\n};",
  "profile": "// Projects with public source\nconst projects = [\n  'Home Care Solutions',\n  'Android Mirroring for macOS',\n];",
  "theme": "// Currently learning\nconst focus = [\n  'Python',\n  'Data structures and algorithms',\n  'Backend engineering',\n];"
};
