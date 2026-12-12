// PORTFOLIO DATA
// Update this file whenever you complete a project,
// acquire a skill, earn a certification or receive an award.

window.PORTFOLIO = {

    // CONTACT FORM
    formEndpoint: 'https://formspree.io/f/xwlblaaj',

    // TECHNICAL SKILLS
    skills: {

        'Programming': [
            'Python',
            'JavaScript',
            'SQL'
        ],

        'Frontend Development': [
            'HTML',
            'CSS',
            'JavaScript'
        ],

        'Backend Development': [
            'Node.js',
            'Express.js',
            'REST APIs'
        ],

        'Databases': [
            'MySQL',
            'Snowflake'
        ],

        'AI & Generative AI': [
            'Prompt Engineering',
            'Generative AI',
            'Gemini LLM',
            'Fal.ai',
            'RAG'
        ],

        'Research & ML Project Exposure': [
            'Random Forest',
            'Gradient Boosting',
            'QUBO',
            'QAOA',
            'CP-SAT',
            'SHAP'
        ],

        'Developer Tools': [
            'Git',
            'GitHub',
            'Postman'
        ],

        'Computer Science Fundamentals': [
            'OOP',
            'DBMS',
            'Operating Systems',
            'Computer Networks',
            'Computer Architecture',
            'SDLC'
        ]
    },

    // Empty array retained for JavaScript compatibility
    learning: [],

    // FEATURED PROJECTS
    projects: [

        {
            title: 'Cognitive Digital Twin',

            type: 'RESEARCH / AI + OPTIMIZATION',

            description: 'A Cognitive Digital Twin for personalized decision intelligence and constraint-aware task scheduling, integrating machine learning, quantum optimization and explainable AI.',

            problem: 'Traditional task scheduling systems lack personalized decision-making and struggle to accommodate individual preferences, time limitations and scheduling constraints.',

            features: [
                'Task duration prediction using Random Forest',
                'Task utility prediction using Gradient Boosting',
                'QUBO-based optimization formulation',
                'QAOA-based scheduling with verification and repair',
                'Independent constraint validation using CP-SAT',
                'Explainable AI using SHAP'
            ],

            contribution: 'Collaborative final-year research project focused on personalized decision intelligence, machine learning, constraint-aware scheduling and explainable AI.',

            tech: [
                'Python',
                'Machine Learning',
                'Random Forest',
                'Gradient Boosting',
                'QUBO',
                'QAOA',
                'CP-SAT',
                'SHAP'
            ],

            visual: 'twin',

            repo: '',
            demo: ''
        },

        {
            title: 'Career Path Visualizer',

            type: 'FULL STACK / EDUCATION',

            description: 'A full-stack web application designed to help students explore career opportunities, identify required technical skills and follow structured learning roadmaps.',

            problem: 'Students often lack structured guidance when choosing career paths and identifying the technical skills required for their desired roles.',

            features: [
                'Interactive career path exploration',
                'Structured career learning roadmaps',
                'Required skills and technology visualization',
                'REST API integration',
                'Dynamic career data retrieval from MySQL'
            ],

            contribution: 'Developed the frontend web application and backend REST APIs using Node.js and Express.js, with MySQL database integration.',

            tech: [
                'HTML',
                'CSS',
                'JavaScript',
                'Node.js',
                'Express.js',
                'MySQL',
                'REST APIs'
            ],

            visual: 'career',

            repo: '',
            demo: ''
        },

        {
            title: 'AI SQL Tutor',

            type: 'GENERATIVE AI / DATABASES',

            description: 'An AI-powered Natural Language to SQL Generator that converts everyday questions into SQL queries using Google Gemini LLM.',

            problem: 'Learning SQL and writing database queries can be challenging for beginners without sufficient knowledge of database syntax and query structures.',

            features: [
                'Natural language to SQL query generation',
                'Google Gemini LLM integration',
                'Prompt engineering for query relevance',
                'Snowflake database integration',
                'SQL query validation and execution'
            ],

            contribution: 'Developed the AI-powered SQL assistant, implemented prompt engineering techniques and integrated Snowflake for SQL query validation and execution.',

            tech: [
                'Python',
                'Google Gemini',
                'LLM',
                'Snowflake',
                'SQL',
                'Prompt Engineering'
            ],

            visual: 'sql',

            repo: '',
            demo: ''
        },

        {
            title: 'RAG Document Chatbot',

            type: 'GENERATIVE AI / LLM APPLICATION',

            description: 'A document-based conversational AI application exploring Retrieval-Augmented Generation to answer questions using relevant document information.',

            problem: 'Manually searching through documents to find specific information can be time-consuming and inefficient.',

            features: [
                'Document-based question answering',
                'Natural language interaction',
                'Retrieval-Augmented Generation approach'
            ],

            contribution: 'Developed a personal project exploring Retrieval-Augmented Generation for document-based conversational AI.',

            tech: [
                'Generative AI',
                'LLM',
                'RAG'
            ],

            visual: 'rag',

            repo: '',
            demo: ''
        }

    ],

    // PROFESSIONAL EXPERIENCE
    experience: [

        {
            date: 'Mar – Apr 2026',

            title: 'Prompt Engineering Intern',

            place: 'Comicode AI Solutions',

            body: 'Contributed to prompt engineering and AI-assisted product development for digital products. Supported Khadaster through content creation, story-based booking workflows, creative asset organization and AI image generation workflows.'
        }

    ],

    // EDUCATION
    education: [

        {
            date: '2023 – 2027',

            title: 'B.E. Computer Science',

            place: 'Sathyabama University',

            body: 'CGPA: 8.99'
        },

        {
            date: '2022 – 2023',

            title: 'Higher Secondary · CBSE XII',

            place: 'Mahatma Montessori School',

            body: 'Percentage: 76.2%'
        },

        {
            date: '2020 – 2021',

            title: 'Secondary · CBSE X',

            place: 'Mahatma Montessori School',

            body: 'Percentage: 82.6%'
        }

    ],

    // CERTIFICATIONS
    certs: [

        'Certified System Administrator (CSA) — ServiceNow',

        'Certified Application Developer (CAD) — ServiceNow',

        'Full Stack Development — Credo System',

        'Data Science for Engineers — NPTEL',

        'Large Language Models (LLM) — NPTEL',

        'Internet of Things (IoT) — NPTEL',

        'Privacy and Security — NPTEL',

        'Cybersecurity Essentials — Cisco',

        'Virtual Internship Program in Networking — Cisco'

    ],

    // AWARDS & ACHIEVEMENTS
    awards: [

        {
            title: 'Luminary Award',

            description: 'All-Rounder Excellence'
        }

    ]

};
