import * as React from 'react';
import { Link } from 'gatsby';
import { StaticImage } from 'gatsby-plugin-image';
import Layout from '../components/Layout';
import Seo from '../components/seo';
import styled from '../components/styled';

const MOBILE = props => `@media (max-width: ${props.theme.size.mobile.breakpoint})`;

const STATS = [
    { value: '2018', label: 'building software professionally' },
    { value: '30+', label: 'HR system integrations shipped' },
    { value: '~40%', label: 'faster modelling jobs on the cloud' },
    { value: '6× smaller', label: 'runner image after moving it from Windows to Linux' },
];

const JOBS = [
    {
        period: 'Oct 2025 – Present',
        company: 'Posterity Group',
        role: 'Full-Stack Developer',
        highlight:
            'Moved the modelling runner from a Windows-only VM to Linux and built a web UI to run models in the cloud, cutting job times by about 40%.',
    },
    {
        period: '2022 – 2025',
        company: 'Superna',
        role: 'Full-Stack Developer',
        highlight:
            'Shipped 21 features across the Java/GraphQL and React stack of GoldenCopy, and wrote its Python integration testing framework.',
    },
    {
        period: '2020 – 2022',
        company: 'Modulus Data',
        role: 'Integration Developer & Consultant',
        highlight:
            'Built 30+ HR integrations across ADP, Oracle HCM and BambooHR, and a testing framework that saved about a week and a half per project.',
    },
    {
        period: '2019',
        company: 'Amdocs',
        role: 'Software Engineering Intern',
        highlight:
            'Set up Kubernetes backup and recovery for a Spring Boot telecom platform and wrote its Helm charts.',
    },
];

const PROJECTS = [
    {
        meta: '2020 · Freelance',
        title: 'Clinic CRM',
        summary:
            'Patient and appointment management for a local clinic, with JWT auth and a static S3 frontend.',
        tags: ['React', 'Spring Boot', 'SQL', 'AWS'],
        cta: 'Live demo',
        href: 'https://clinic-app.mufasa.ca',
    },
    {
        meta: 'Ongoing',
        title: 'This website',
        summary:
            'A place to practise component design and UX decisions from scratch. Deployed to S3 and CloudFront from CI.',
        tags: ['Gatsby', 'React', 'AWS'],
        cta: 'View source',
        href: 'https://github.com/4iner/personal-website',
    },
    {
        meta: 'Side project',
        title: 'CrossPath',
        summary:
            'A grid puzzle game where numbered nodes expand until every cell is covered. Written on a 12-hour road trip.',
        tags: ['Processing', 'Java'],
        cta: 'Download',
        href: 'https://github.com/4iner/CrossPath/releases/tag/initial',
    },
];

const SKILLS = [
    { group: 'Backend', items: 'Java, Spring Boot, GraphQL, NestJS, Go, C# / .NET' },
    { group: 'Frontend', items: 'React, Redux, Next.js, responsive UI' },
    { group: 'Cloud & DevOps', items: 'AWS, Docker, Kubernetes, Helm' },
    { group: 'Data & integration', items: 'Python, SQL, Apache NiFi, Groovy, ADP, Oracle HCM' },
];

// Centered page column shared by every section.
const pageColumn = `
    max-width: var(--size-page);
    margin: 0 auto;
    padding-left: 24px;
    padding-right: 24px;
`;

const Hero = styled('section')`
    ${pageColumn}
    padding-top: 96px;
    padding-bottom: 72px;
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 48px 56px;

    .copy {
        flex: 999 1 520px;
        min-width: 0;
        display: flex;
        flex-direction: column;
        gap: 24px;
    }

    .eyebrow {
        margin: 0;
        font-size: 15px;
        font-weight: 600;
        letter-spacing: 0.02em;
        color: ${props => props.theme.color.accent};
    }

    h1 {
        margin: 0;
        font-size: 60px;
        line-height: 1.05;
        letter-spacing: -0.025em;
        max-width: 680px;
    }

    .lede {
        margin: 0;
        font-size: 19px;
        line-height: 1.6;
        color: ${props => props.theme.color.textSecondary};
        max-width: 600px;
    }

    .actions {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 12px 16px;
        margin-top: 8px;
    }

    .socials {
        display: flex;
        gap: 20px;
        margin-left: 8px;
        font-size: 15px;
    }

    .photo {
        flex: 1 1 280px;
        display: flex;
        justify-content: center;
    }

    .photo-frame {
        width: 300px;
        height: 360px;
        border-radius: 20px;
        border: 1px solid ${props => props.theme.color.border};
        overflow: hidden;
        isolation: isolate;
    }

    ${MOBILE} {
        padding-top: 48px;
        padding-bottom: 48px;

        h1 {
            font-size: 40px;
        }

        .lede {
            font-size: 17px;
        }

        .photo {
            order: -1;
            justify-content: flex-start;
        }

        .photo-frame {
            width: 140px;
            height: 168px;
            border-radius: 16px;
        }

        .socials {
            margin-left: 0;
        }
    }
`;

const buttonCss = theme => `
    display: inline-flex;
    align-items: center;
    gap: 8px;
    min-height: 48px;
    padding: 0 22px;
    border-radius: 10px;
    font-weight: 600;
    font-size: 16px;
    transition: background-color 0.15s ease, border-color 0.15s ease;

    &.primary {
        background: ${theme.color.accent};
        color: #141414;

        &:hover {
            background: ${theme.color.accentLight};
            color: #141414;
        }
    }

    &.secondary {
        border: 1px solid ${theme.color.borderStrong};
        color: ${theme.color.textLight};

        &:hover {
            border-color: ${theme.color.accent};
            color: ${theme.color.textLight};
        }
    }
`;

const ButtonLink = styled('a')`
    ${props => buttonCss(props.theme)}
`;

const ButtonRoute = styled(Link)`
    ${props => buttonCss(props.theme)}
`;

const MutedLink = styled('a')`
    color: ${props => props.theme.color.textMuted};
    font-weight: 500;

    &:hover {
        color: ${props => props.theme.color.textLight};
    }
`;

const Stats = styled('section')`
    border-top: 1px solid ${props => props.theme.color.border};
    border-bottom: 1px solid ${props => props.theme.color.border};

    dl {
        max-width: var(--size-page);
        margin: 0 auto;
        padding: 36px 24px;
        display: flex;
        flex-wrap: wrap;
        gap: 24px 48px;
    }

    div {
        flex: 1 1 200px;
        display: flex;
        flex-direction: column;
    }

    /* Value above its label, while the markup keeps dt before dd. */
    dd {
        order: -1;
    }

    dt {
        font-weight: 400;
        font-size: 15px;
        color: ${props => props.theme.color.textMuted};
    }

    dd {
        margin: 0;
        font-family: var(--font-display);
        font-size: 36px;
        font-weight: 700;
        letter-spacing: -0.02em;
        line-height: 1.3;
    }
`;

const Section = styled('section')`
    ${pageColumn}
    padding-top: 96px;

    .section-head {
        display: flex;
        flex-wrap: wrap;
        align-items: baseline;
        justify-content: space-between;
        gap: 12px;
        margin-bottom: 32px;
    }

    h2 {
        margin: 0;
        font-size: 36px;
    }

    .more {
        font-size: 15px;
        font-weight: 600;
        color: ${props => props.theme.color.accent};

        &:hover {
            color: ${props => props.theme.color.accentLight};
        }
    }

    ${MOBILE} {
        padding-top: 64px;

        h2 {
            font-size: 28px;
        }
    }
`;

const Timeline = styled('ol')`
    list-style: none;
    margin: 0;
    padding: 0;

    li {
        display: flex;
        flex-wrap: wrap;
        gap: 8px 40px;
        margin: 0;
        padding: 28px 0;
        border-top: 1px solid ${props => props.theme.color.border};
    }

    .period {
        flex: 0 0 180px;
        font-size: 15px;
        color: ${props => props.theme.color.textMuted};
        padding-top: 3px;
    }

    .body {
        flex: 1 1 520px;
        min-width: 0;
    }

    .title {
        display: flex;
        flex-wrap: wrap;
        align-items: baseline;
        gap: 4px 12px;
    }

    h3 {
        margin: 0;
        font-size: 22px;
        font-weight: 600;
    }

    .role {
        font-size: 15px;
        color: ${props => props.theme.color.textMuted};
    }

    p {
        margin: 8px 0 0;
        color: ${props => props.theme.color.textSecondary};
    }
`;

const Cards = styled('div')`
    display: flex;
    flex-wrap: wrap;
    gap: 24px;

    article {
        flex: 1 1 300px;
        min-width: 0;
        display: flex;
        flex-direction: column;
        gap: 14px;
        padding: 28px;
        background: ${props => props.theme.color.surface};
        border: 1px solid ${props => props.theme.color.border};
        border-radius: 16px;
    }

    .meta {
        font-size: 13px;
        color: ${props => props.theme.color.textMuted};
    }

    h3 {
        margin: 0;
        font-size: 22px;
        font-weight: 600;
    }

    p {
        margin: 0;
        flex-grow: 1;
        font-size: 15px;
        color: ${props => props.theme.color.textSecondary};
    }

    ul {
        list-style: none;
        margin: 0;
        padding: 0;
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
    }

    li {
        margin: 0;
        font-size: 13px;
        padding: 4px 10px;
        border-radius: 999px;
        background: ${props => props.theme.color.surfaceRaised};
        color: ${props => props.theme.color.textSecondary};
    }

    .cta {
        margin-top: 4px;
        font-size: 15px;
        font-weight: 600;
        color: ${props => props.theme.color.accent};

        &:hover {
            color: ${props => props.theme.color.accentLight};
        }
    }
`;

const SkillGroups = styled('div')`
    display: flex;
    flex-wrap: wrap;
    gap: 32px 40px;

    div {
        flex: 1 1 220px;
        min-width: 0;
        border-top: 2px solid ${props => props.theme.color.accent};
        padding-top: 16px;
    }

    h3 {
        margin: 0 0 10px;
        font-family: var(--font-sans);
        font-size: 16px;
        font-weight: 600;
        letter-spacing: 0;
    }

    p {
        margin: 0;
        font-size: 15px;
        line-height: 1.8;
        color: ${props => props.theme.color.textSecondary};
    }
`;

const Contact = styled('section')`
    ${pageColumn}
    padding-top: 112px;
    padding-bottom: 96px;

    .panel {
        background: ${props => props.theme.color.surface};
        border: 1px solid ${props => props.theme.color.border};
        border-radius: 20px;
        padding: 56px 48px;
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        justify-content: space-between;
        gap: 28px;
    }

    .text {
        flex: 1 1 420px;
        min-width: 0;
    }

    h2 {
        margin: 0 0 10px;
        font-size: 36px;
    }

    p {
        margin: 0;
        font-size: 17px;
        color: ${props => props.theme.color.textSecondary};
    }

    .actions {
        display: flex;
        flex-wrap: wrap;
        gap: 12px;
    }

    ${MOBILE} {
        padding-top: 72px;
        padding-bottom: 64px;

        .panel {
            padding: 32px 24px;
        }

        h2 {
            font-size: 28px;
        }
    }
`;

const DownloadIcon = () => (
    <svg
        aria-hidden="true"
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round">
        <path d="M12 3v12" />
        <path d="M7 10l5 5 5-5" />
        <path d="M5 21h14" />
    </svg>
);

// Inline icon: the arrow character (U+2197) renders as a colour emoji on Windows.
const ExternalIcon = () => (
    <svg
        aria-hidden="true"
        width="14"
        height="14"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.25"
        strokeLinecap="round"
        strokeLinejoin="round"
        style={{ marginLeft: 4, verticalAlign: '-1px' }}>
        <path d="M7 17L17 7" />
        <path d="M8 7h9v9" />
    </svg>
);

const external = { target: '_blank', rel: 'noopener noreferrer' };

export function Head({ location }) {
    return <Seo title="Home" pathname={location.pathname} />;
}

const IndexPage = () => (
    <Layout>
        <Hero aria-labelledby="hero-title">
            <div className="copy">
                <p className="eyebrow">Full-stack developer · Ottawa</p>
                <h1 id="hero-title">I build software that does what people actually expect.</h1>
                <p className="lede">
                    Currently at Posterity Group, building energy-modelling tools with React, NestJS, Go and
                    Python. Before that: enterprise backup at Superna and HR integrations at Modulus Data.
                </p>
                <div className="actions">
                    <ButtonLink className="primary" href="/Resume.pdf" download>
                        <DownloadIcon />
                        Download resume
                    </ButtonLink>
                    <ButtonRoute className="secondary" to="/about/#contact">
                        Get in touch
                    </ButtonRoute>
                    <div className="socials">
                        <MutedLink href="https://github.com/4iner" {...external}>
                            GitHub <ExternalIcon />
                        </MutedLink>
                        <MutedLink href="https://linkedin.com/in/mustafer" {...external}>
                            LinkedIn <ExternalIcon />
                        </MutedLink>
                    </div>
                </div>
            </div>
            <div className="photo">
                <div className="photo-frame">
                    <StaticImage
                        src="../images/me.jpg"
                        alt="Mustafa Ameen"
                        width={300}
                        height={360}
                        objectPosition="center 20%"
                        loading="eager"
                        style={{ width: '100%', height: '100%' }}
                    />
                </div>
            </div>
        </Hero>

        <Stats aria-label="At a glance">
            <dl>
                {STATS.map(stat => (
                    <div key={stat.value}>
                        <dt>{stat.label}</dt>
                        <dd>{stat.value}</dd>
                    </div>
                ))}
            </dl>
        </Stats>

        <Section aria-labelledby="work-title">
            <div className="section-head">
                <h2 id="work-title">Experience</h2>
                <Link className="more" to="/work-experience/">
                    Full work history →
                </Link>
            </div>
            <Timeline>
                {JOBS.map(job => (
                    <li key={job.company}>
                        <div className="period">{job.period}</div>
                        <div className="body">
                            <div className="title">
                                <h3>{job.company}</h3>
                                <span className="role">{job.role}</span>
                            </div>
                            <p>{job.highlight}</p>
                        </div>
                    </li>
                ))}
            </Timeline>
        </Section>

        <Section aria-labelledby="projects-title">
            <div className="section-head">
                <h2 id="projects-title">Selected projects</h2>
                <Link className="more" to="/projects/">
                    All projects →
                </Link>
            </div>
            <Cards>
                {PROJECTS.map(project => (
                    <article key={project.title}>
                        <span className="meta">{project.meta}</span>
                        <h3>{project.title}</h3>
                        <p>{project.summary}</p>
                        <ul aria-label="Built with">
                            {project.tags.map(tag => (
                                <li key={tag}>{tag}</li>
                            ))}
                        </ul>
                        <a className="cta" href={project.href} {...external}>
                            {project.cta} <ExternalIcon />
                        </a>
                    </article>
                ))}
            </Cards>
        </Section>

        <Section aria-labelledby="skills-title">
            <div className="section-head">
                <h2 id="skills-title">What I work with</h2>
            </div>
            <SkillGroups>
                {SKILLS.map(skill => (
                    <div key={skill.group}>
                        <h3>{skill.group}</h3>
                        <p>{skill.items}</p>
                    </div>
                ))}
            </SkillGroups>
        </Section>

        <Contact aria-labelledby="contact-title">
            <div className="panel">
                <div className="text">
                    <h2 id="contact-title">Have a role or project in mind?</h2>
                    <p>I ask a lot of questions before building something. Send me yours.</p>
                </div>
                <div className="actions">
                    <ButtonRoute className="primary" to="/about/#contact">
                        Send a message
                    </ButtonRoute>
                    <ButtonLink className="secondary" href="https://linkedin.com/in/mustafer" {...external}>
                        LinkedIn <ExternalIcon />
                    </ButtonLink>
                </div>
            </div>
        </Contact>
    </Layout>
);

export default IndexPage;
