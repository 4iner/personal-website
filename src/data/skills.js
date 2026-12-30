// Single source for skills: the homepage lists `items`, the Skills page adds `points`.
const skills = [
    {
        group: 'Backend',
        items: ['Java', 'Spring Boot', 'GraphQL', 'NestJS', 'Go', 'C# / .NET'],
        points: [
            'Enterprise development with Spring Boot and GraphQL APIs',
            'Built data archiving solutions and customer management systems',
            'Full-stack development with ASP.NET Core, and WPF applications using MVVM',
            'Experience with microservices architecture and integration pipelines',
        ],
    },
    {
        group: 'Frontend',
        items: ['React', 'Redux', 'Next.js', 'Responsive UI'],
        points: [
            'Frontend development with React and Redux',
            'Built real-time dashboards and modern user interfaces',
            'Complex state management for enterprise applications',
            'Graph-based UI for navigating energy systems',
        ],
    },
    {
        group: 'Cloud & DevOps',
        items: ['AWS', 'Docker', 'Kubernetes', 'Helm', 'Linux'],
        points: [
            'AWS infrastructure management and deployment',
            'Kubernetes orchestration and Helm chart development',
            'Implemented backup and recovery procedures',
            'Moved a Windows-only workload to Linux containers',
        ],
    },
    {
        group: 'Data & integration',
        items: ['Python', 'SQL', 'Apache NiFi', 'Groovy', 'ADP', 'Oracle HCM'],
        points: [
            'HR system integrations and iPaaS solutions across ADP, Oracle HCM and BambooHR',
            'Automated testing frameworks, CLI tools and data processing pipelines in Python',
            'Apache NiFi and data pipeline development',
            'Groovy scripting and real-time data synchronization',
        ],
    },
];

export default skills;
