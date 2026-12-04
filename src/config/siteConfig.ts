// If you want to include blogs on your site, set showBlogs to true
// If you set it to true, add your blog MDX files in contents/blogs/
const showBlogs = false;

export const siteConfig = {
    // ========================= Global Settings =========================
    siteName: "Saim Siddique",
    name: "Saim Siddique",
    metadataTitle: "Software Engineer | Backend, Cloud & AI/ML",
    siteDescription:
        "UMBC computer science senior graduating in May 2027. Software engineering intern at BNSF Railway with experience in backend systems, cloud infrastructure, and AI/ML projects.",
    tabIcon: "/icon.svg",
    socials: {
        github: {
            show: true,
            url: "https://github.com/SaimSiddique1",
        },
        linkedin: {
            show: true,
            url: "https://www.linkedin.com/in/saimsiddique1/",
        },
        twitter: {
            show: false,
            url: "https://twitter.com/username",
        }
    },
    showDevLogo: false,
    siteColorTheme: "purple",

    // ========================= NAVIGATION =========================
    navLinks: [
        { label: "Home", href: "/" },
        { label: "About", href: "/about" },
        { label: "Projects", href: "/projects" },
        ...(showBlogs ? [
            { label: "Blogs", href: "/blogs" }
        ] : []),
        { label: "Contact", href: "/contact" },
    ],

    // ========================= HERO SECTION CONFIG =========================
    hero: {
        headline: "Hi, I'm",
        subtitle:
            "UMBC CS senior | Backend, cloud infrastructure, and AI/ML",
        profileImage: "/projects/saim.png",
        ctaPrimary: {
            include: true,
            label: "Explore Projects",
            href: "/projects",
        },
        ctaSecondary: {
            include: true,
            label: "Contact Me",
            href: "/contact",
        },
    },

    // ========================= ABOUT PAGE CONFIG =========================
    about: {
        bio: `I'm a senior at the University of Maryland, Baltimore County, pursuing a B.S. in Computer Science with an AI/ML focus. I’m interested in backend and platform engineering, cloud infrastructure, and practical AI systems. During my 2026 software engineering internship at BNSF Railway, I helped migrate enterprise Java applications to OpenShift and worked through CI/CD and deployment issues. I also build projects that let me explore systems design, developer tools, and machine learning.`,

        skills: {
            frontend: {
                name: "Frontend & Mobile",
                include: true,
                skill: [
                    "React",
                    "React Native",
                    "TypeScript",
                    "JavaScript",
                ]
            },
            backend: {
                name: "Backend",
                include: true,
                skill: [
                    "Java and Spring Security",
                    "Python",
                    "Node.js and Express",
                    "REST APIs",
                    "SQL and MongoDB",
                ],
            },
            cloud: {
                name: "Cloud & Infrastructure",
                include: true,
                skill: [
                    "OpenShift and Kubernetes",
                    "Docker",
                    "Jenkins and Gradle",
                    "Linux",
                    "JFrog Artifactory",
                ]
            },
            ai_security: {
                name: "Languages & AI/ML",
                include: true,
                skill: [
                    "Python",
                    "Java",
                    "C++",
                    "PyTorch",
                    "Machine learning",
                ],
            },
            tools: {
                name: "Tools & Data",
                include: true,
                skill: [
                    "Git and GitHub Enterprise",
                    "Oracle and Teradata",
                    "ServiceNow",
                    "MongoDB",
                    "Agile collaboration",
                ],
            },
        },

        experience: [
            {
                role: "Software Engineering Intern",
                company: "BNSF Railway — Hubs and Terminals",
                duration: "Jun 2026 – Jul 2026",
                points: [
                    "Migrated 15 Java enterprise applications from WebSphere to Open Liberty for deployment on Red Hat OpenShift.",
                    "Resolved 50+ Jenkins CI/CD pipeline failures and supported infrastructure work across development, trial, and production environments.",
                    "Completed the team's first OIDC-authenticated OpenShift deployment and wrote a 17-issue migration guide for future application migrations.",
                ],
            },
            {
                role: "Research Assistant",
                company: "UMBC Smart Parking",
                duration: "Research experience",
                points: [
                    "Worked on computer vision workflows for parking-space monitoring, including model inference, video-frame processing, and parking-space cropping.",
                ],
            },
        ],

        education: [
            {
                degree: "B.S. Computer Science, AI/ML Track",
                institution: "University of Maryland, Baltimore County (UMBC)",
                duration: "Expected May 2027",
                details: [
                    "GPA: 3.5/4.0",
                    "Baltimore, MD",
                ]
            },
            {
                degree: "Intermediate Technical Interview Prep Program",
                institution: "CodePath",
                duration: "Aug 2025",
                details: [
                    "Data Structures and Algorithms",
                ]
            },
        ]
    },

    // ========================= Blogs PAGE CONFIG =========================
    blogs: {
        include: showBlogs,
        description: "Notes on software engineering, systems, and machine learning.",
    },

    // ========================= CONTACT PAGE CONFIG =========================
    contact: {
        header: "Contact",
        description:
            "I'm interested in 2027 new grad software engineering roles and thoughtful engineering collaborations.",
        email: "saimsiddique728@gmail.com",
        phone: "443-729-6033",
        location: "Baltimore, MD",
        includeForm: true,
    },

    // ========================= Resend CONFIG =========================
    resend: {
        fromEmail: "Portfolio Contact <onboarding@resend.dev>",
        toEmail: "saimsiddique728@gmail.com",
    },

    // ========================= FOOTER CONFIG =========================
    footer: {
        copyrightName: "Saim Siddique",
        copyrightYear: "2026",
        details: "UMBC CS ’27 | Backend, cloud, and AI/ML",
    },
};

export default siteConfig;
