import * as React from 'react';
import { StaticImage } from 'gatsby-plugin-image';
import Layout from '../components/Layout';
import Seo from '../components/seo';
import styled from '../components/styled';
import {
    MOBILE,
    pageColumn,
    external,
    ButtonLink,
    ButtonRoute,
    MutedLink,
    AccentLink,
    AccentRoute,
    ExternalIcon,
    DownloadIcon,
    TagList,
    Section,
} from '../components/ui';
import experience from '../data/experience';
import projects from '../data/projects';
import skills from '../data/skills';

const STATS = [
    { value: '2018', label: 'building software professionally' },
    { value: '30+', label: 'HR system integrations shipped' },
    { value: '~40%', label: 'faster modelling jobs on the cloud' },
    { value: '6× smaller', label: 'runner image after moving it from Windows to Linux' },
];

// The homepage timeline shows the four most recent roles; the Work page has them all.
const JOBS = experience.slice(0, 4);
const FEATURED = projects.filter(project => project.featured);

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
        margin: 0;
        font-family: var(--font-display);
        font-size: 36px;
        font-weight: 700;
        letter-spacing: -0.02em;
        line-height: 1.3;
    }

    dt {
        font-weight: 400;
        font-size: 15px;
        color: ${props => props.theme.color.textMuted};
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

    a {
        margin-top: 4px;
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
                <AccentRoute to="/work-experience/">Full work history →</AccentRoute>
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
                <AccentRoute to="/projects/">All projects →</AccentRoute>
            </div>
            <Cards>
                {FEATURED.map(project => (
                    <article key={project.title}>
                        <span className="meta">{project.meta}</span>
                        <h3>{project.title}</h3>
                        <p>{project.summary}</p>
                        <TagList tags={project.tags} />
                        <AccentLink href={project.links[0].href} {...external}>
                            {project.links[0].label} <ExternalIcon />
                        </AccentLink>
                    </article>
                ))}
            </Cards>
        </Section>

        <Section aria-labelledby="skills-title">
            <div className="section-head">
                <h2 id="skills-title">What I work with</h2>
                <AccentRoute to="/skills/">More on skills →</AccentRoute>
            </div>
            <SkillGroups>
                {skills.map(skill => (
                    <div key={skill.group}>
                        <h3>{skill.group}</h3>
                        <p>{skill.items.join(', ')}</p>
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
