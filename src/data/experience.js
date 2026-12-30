// Single source for work history: the homepage shows `highlight`, the Work page shows the rest.
const experience = [
    {
        company: 'Posterity Group',
        role: 'Full-Stack Software Developer',
        period: 'Oct 2025 – Present',
        summary: 'Energy modelling platform.',
        stack: ['React', 'Next.js', 'NestJS', 'Go', 'Python', 'Marimo'],
        highlight:
            'Moved the modelling runner from a Windows-only VM to Linux and built a web UI to run models in the cloud, cutting job times by about 40%.',
        bullets: [
            'Migrated the legacy modelling runner from a Windows-only VM to Linux by removing VB-specific code; image size dropped from ~3 GB to ~500 MB',
            'Built a web UI to run the modelling software on the cloud, cutting job times by ~40%. Previously it only ran on local Windows machines',
            'Built a graph UI for navigating energy systems; the previous workflow was entirely folder-based',
        ],
    },
    {
        company: 'Superna',
        role: 'Full-Stack Software Developer',
        period: 'Sept 2022 – Sept 2024',
        summary: 'GoldenCopy, an enterprise data archiving and backup product.',
        stack: ['Java', 'GraphQL', 'React', 'Python'],
        highlight:
            'Shipped 21 features across the Java/GraphQL and React stack of GoldenCopy, and wrote its Python integration testing framework.',
        bullets: [
            'Designed and shipped 21 features across the full stack',
            'Wrote a Python integration testing framework with 14+ test scenarios',
            'Found and fixed 50+ bugs across the stack',
        ],
    },
    {
        company: 'Modulus Data',
        role: 'Integrations Developer / Consultant',
        period: 'Sept 2020 – Aug 2022',
        summary: 'HR system integrations using iPaaS platforms and Groovy scripting.',
        stack: ['Groovy', 'iPaaS', 'REST APIs'],
        highlight:
            'Built 30+ HR integrations across ADP, Oracle HCM and BambooHR, and a testing framework that saved about a week and a half per project.',
        bullets: [
            'Built 30+ integrations for clients across ADP, Oracle HCM, BambooHR, Greenhouse, and Predictive Index, covering real-time data sync, payroll journal balancing, and eliminating double data entry',
            'Designed a testing framework for one HR system that cut delivery time by about a week and a half per project',
            "Reviewed peers' Groovy code and trained new hires on the integration tooling",
            'Documented API behaviour and edge cases for each HR system we worked with',
        ],
    },
    {
        company: 'Amdocs',
        role: 'Software Engineering Intern',
        period: 'May – Aug 2019',
        summary: 'Spring Boot / React-Redux telecommunications platform.',
        stack: ['Kubernetes', 'Helm', 'Spring Boot', 'React'],
        highlight:
            'Set up Kubernetes backup and recovery for a Spring Boot telecom platform and wrote its Helm charts.',
        bullets: [
            'Set up Kubernetes-based backup and recovery for the Spring Boot system',
            'Wrote Helm charts for all Kubernetes components',
            'Fixed data integrity issues introduced by a database migration on both the backend and the frontend',
        ],
    },
    {
        company: 'Statistics Canada',
        role: 'Software Engineer Co-op',
        period: 'Jan 2018 – Apr 2019',
        summary: 'Internal tooling and research into data pipeline technologies.',
        stack: ['C#', 'ASP.NET Core', 'WPF', 'Apache NiFi'],
        highlight:
            'Built a real-time log viewer in ASP.NET Core and researched Apache NiFi and Kylo on a real use case.',
        bullets: [
            'Built a real-time log viewer in ASP.NET Core (C#/JS) using AJAX partial view polling',
            'Added features to G-Link, a record linkage tool, in C# and WPF (MVVM)',
            'Researched Apache NiFi and Kylo by implementing them on a real use case, then presented findings to the team',
            'Wrote documentation on NiFi best practices, Hive vs. HBase, and SSL setup for future developers',
        ],
    },
];

export default experience;
