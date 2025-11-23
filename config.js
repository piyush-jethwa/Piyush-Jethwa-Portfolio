import { FaGithub, FaMapPin, FaLinkedin } from "react-icons/fa";
import { HiMail } from "react-icons/hi";

export const config = {
    developer: {
        name: "Piyush Jethwa",
        headline: "Aspiring Data Scientist | ML & AI enthusiast",
        bio: "I’m Piyush Jethwa, an aspiring Data Scientist building ML and AI solutions. I’ve worked on projects in computer vision, healthcare AI, and predictive modeling. I enjoy turning data into actionable insights using Python, TensorFlow, and modern web stacks.",
    },
    social: {
        github: "piyush-jethwa",
        discord: "#",
        linkedin: "https://www.linkedin.com/in/Piyush-Jethwa"
    },
    NAV_ITEMS: [
        { href: '/projects', label: 'Projects' },
        { href: '/contact', label: 'Contact' },
        { href: 'https://github.com/piyush-jethwa', label: 'GitHub', external: true }
    ],
    recentTracks: true, // Enable/disable Spotify recent tracks
    projects: [
        {
            id: 1,
            title: "Advance Healthcare AI",
            description: "Voice, text, and image inputs for AI-driven diagnosis; includes multilingual output (Hindi, English, Marathi), medical image analysis (brain tumor segmentation, chest X-ray detection), explainable AI (SHAP), and Twilio + n8n voice notifications.",
            image: "/projects/project-1.webp",
            technologies: ["Python", "React", "Node.js", "TensorFlow", "OpenCV", "SHAP", "Docker", "AWS", "n8n"],
            github: "https://github.com/piyush-jethwa",
            demo: "#",
            paper: "https://ijsat.org/journal/vol-10-june-2025/"
        },
        {
            id: 2,
            title: "KisanSahayak",
            description: "Smart agriculture app: rainfall analytics, crop recommendations, voice assistance, disease prediction.",
            image: "/projects/project-2.webp",
            technologies: ["Python", "React", "React Native", "MongoDB", "TensorFlow", "Prophet"],
            github: "https://github.com/piyush-jethwa",
            demo: "#",
            paper: "#"
        },
        {
            id: 3,
            title: "Netflix Data Analysis",
            description: "Exploratory data analysis and visualizations with movie metadata (popularity, vote average).",
            image: "/projects/project-3.webp",
            technologies: ["Python", "pandas", "NumPy", "Matplotlib", "Seaborn", "Jupyter Notebook"],
            github: "https://github.com/piyush-jethwa",
            demo: "#",
            paper: "#"
        },
        {
            id: 4,
            title: "Fake News Detector",
            description: "NLP model to classify news as real or fake.",
            image: "/projects/project-4.webp",
            technologies: ["Python", "scikit-learn", "pandas", "Jupyter Notebook"],
            github: "https://github.com/piyush-jethwa",
            demo: "#",
            paper: "#"
        },
        {
            id: 5,
            title: "Automatic Vehicle Number Plate Detection",
            description: "Computer vision pipeline using OpenCV + OCR. Published in IJRAR Jan 2025.",
            image: "/projects/project-5.webp",
            technologies: ["Python", "OpenCV", "scikit-learn", "Jupyter Notebook"],
            github: "https://github.com/piyush-jethwa",
            demo: "#",
            paper: "https://ijrar.org/papers/IJRAR22J1004.pdf"
        },
        {
            id: 6,
            title: "Healthcare Using AI-Voice & Vision",
            description: "Co-authored research paper integrating voice + vision for diagnosis.",
            image: "/projects/project-4.webp",
            technologies: ["Python", "TensorFlow", "OpenCV", "SHAP", "Jupyter Notebook"],
            github: "https://github.com/piyush-jethwa",
            demo: "#",
            paper: "#"
        }
    ],
    skills: [
        {
            title: "Programming Languages",
            description: "Core programming languages",
            bgClass: "bg-blue-500/10",
            iconClass: "text-blue-500",
            skills: [
                { name: "Python" },
                { name: "Java" },
                { name: "C" },
                { name: "SQL" },
                { name: "JavaScript" },
                { name: "HTML/CSS" }
            ]
        },
        {
            title: "Machine Learning & AI",
            description: "ML and AI frameworks and libraries",
            bgClass: "bg-purple-500/10",
            iconClass: "text-purple-500",
            skills: [
                { name: "scikit-learn" },
                { name: "XGBoost" },
                { name: "TensorFlow" },
                { name: "OpenCV" },
                { name: "SHAP" },
                { name: "Prophet" }
            ]
        },
        {
            title: "Data Tools",
            description: "Data manipulation and visualization",
            bgClass: "bg-emerald-500/10",
            iconClass: "text-emerald-500",
            skills: [
                { name: "pandas" },
                { name: "NumPy" },
                { name: "Matplotlib" },
                { name: "Seaborn" },
                { name: "Power BI" }
            ]
        },
        {
            title: "Frameworks & Platforms",
            description: "Web frameworks and deployment platforms",
            bgClass: "bg-orange-500/10",
            iconClass: "text-orange-500",
            skills: [
                { name: "Flask" },
                { name: "FastAPI" },
                { name: "Streamlit" },
                { name: "Docker" },
                { name: "Airflow" },
                { name: "AWS" },
                { name: "Node.js" },
                { name: "React" }
            ]
        },
        {
            title: "Databases",
            description: "Database management systems",
            bgClass: "bg-cyan-500/10",
            iconClass: "text-cyan-500",
            skills: [
                { name: "PostgreSQL" },
                { name: "MongoDB" },
                { name: "MySQL" }
            ]
        },
        {
            title: "Other Tools",
            description: "Development and productivity tools",
            bgClass: "bg-pink-500/10",
            iconClass: "text-pink-500",
            skills: [
                { name: "Git" },
                { name: "Jupyter Notebook" },
                { name: "n8n" }
            ]
        }
    ],
    experiences: [
        {
            position: "B.Tech in Computer Science",
            company: "Dr. Babasaheb Ambedkar Technological University",
            period: "2021 - 2026",
            location: "Lonere, Maharashtra",
            description: "Pursuing B.Tech in Computer Science with focus on Data Science and AI. Building strong foundation in machine learning, data analysis, and software development.",
            responsibilities: [
                "CGPA: 7.02",
                "Expected Graduation: May 2026",
                "Focus: Data Science, Machine Learning, and Artificial Intelligence",
                "Coursework: Data Structures, Algorithms, Database Management, Web Development"
            ],
            technologies: ["Python", "SQL", "Data Science", "Machine Learning", "Web Development"]
        },
        {
            position: "Data Science Intern",
            company: "YBI Foundation",
            period: "Aug 2024 - Nov 2024",
            location: "Remote",
            description: "Developed and deployed machine learning solutions for business analytics and predictive modeling. Improved forecast accuracy and delivered actionable insights.",
            responsibilities: [
                "Developed Big Sales Prediction pipeline using Python and scikit-learn",
                "Improved forecast accuracy by 18% through feature engineering and model optimization",
                "Performed exploratory data analysis on large datasets",
                "Built data visualization dashboards for stakeholder presentations"
            ],
            technologies: ["Python", "scikit-learn", "pandas", "Matplotlib", "SQL"]
        }
    ],
    contactInfo: [
        {
            icon: <FaGithub className="w-5 h-5" />,
            label: "GitHub",
            value: "piyush-jethwa",
            link: "https://github.com/piyush-jethwa"
        },
        {
            icon: <HiMail className="w-5 h-5" />,
            label: "Email",
            value: "piyushjethwa727@gmail.com",
            link: "mailto:piyushjethwa727@gmail.com"
        },
        {
            icon: <FaMapPin className="w-5 h-5" />,
            label: "Linkedin",
            value: "Piyush Jethwa",
            link: "https://www.linkedin.com/in/piyush-jethwa"
        },
        {
            icon: <HiMail className="w-5 h-5" />,
            label: "Phone",
            value: "+91 9067176012",
            link: "tel:+919067176012"
        }
    ]
};
