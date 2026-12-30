// Single source for projects: `featured` ones appear on the homepage.
const projects = [
    {
        title: 'Clinic CRM',
        meta: '2020 · Freelance',
        featured: true,
        summary:
            'Patient and appointment management for a local clinic, with JWT auth and a static S3 frontend.',
        description:
            'A local clinic needed patient and appointment management, so I built them an app with React, Spring Boot and SQL on AWS. JWT auth, with the frontend served from S3.',
        tags: ['React', 'Spring Boot', 'SQL', 'AWS'],
        links: [{ label: 'Live demo', href: 'https://clinic-app.mufasa.ca' }],
        note: 'Demo login: Demo / ClinicAppDemo. Give it a minute to start up after signing in.',
    },
    {
        title: 'This website',
        meta: 'Ongoing',
        featured: true,
        summary:
            'A place to practise component design and UX decisions from scratch. Deployed to S3 and CloudFront from CI.',
        description:
            'Built with Gatsby and deployed to AWS S3 and CloudFront from GitHub Actions. I wanted somewhere to practise building components and making UX decisions from scratch, outside an existing codebase. Also a better resume format than a PDF.',
        tags: ['Gatsby', 'React', 'AWS'],
        links: [{ label: 'View source', href: 'https://github.com/4iner/personal-website' }],
    },
    {
        title: 'CrossPath',
        meta: 'Side project',
        featured: true,
        summary:
            'A grid puzzle game where numbered nodes expand until every cell is covered. Written on a 12-hour road trip.',
        description:
            "A puzzle game built in Processing, based on Linedoku's CrossPath. You expand numbered nodes across a grid until every cell is covered. I wrote the whole thing on a 12-hour road trip.",
        tags: ['Processing', 'Java'],
        links: [{ label: 'Download', href: 'https://github.com/4iner/CrossPath/releases/tag/initial' }],
    },
    {
        title: 'GUI Chess',
        meta: 'University',
        featured: false,
        summary: 'A graphical chess game built on top of a text-based university assignment.',
        description:
            'Carleton had us build a text-based chess game for an assignment. I finished it and kept going, turning the same logic into a graphical version using Java Swing.',
        tags: ['Java', 'Swing'],
        links: [{ label: 'Download', href: 'https://github.com/4iner/GUI-Chess/releases/tag/initial' }],
    },
];

export default projects;
