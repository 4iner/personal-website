import * as React from 'react';
import Layout from '../components/Layout';
import Seo from '../components/seo';
import styled from '../components/styled';
import { MOBILE, pageColumn, external, ButtonLink, ExternalIcon, PageHeader, TagList } from '../components/ui';
import projects from '../data/projects';

const Grid = styled('div')`
    ${pageColumn}
    padding-bottom: 96px;
    display: flex;
    flex-wrap: wrap;
    gap: 24px;

    article {
        flex: 1 1 420px;
        min-width: 0;
        display: flex;
        flex-direction: column;
        gap: 16px;
        padding: 32px;
        background: ${props => props.theme.color.surface};
        border: 1px solid ${props => props.theme.color.border};
        border-radius: 16px;
    }

    .meta {
        font-size: 13px;
        color: ${props => props.theme.color.textMuted};
    }

    h2 {
        margin: 0;
        font-size: 26px;
        font-weight: 600;
    }

    .description {
        margin: 0;
        flex-grow: 1;
        color: ${props => props.theme.color.textSecondary};
    }

    .note {
        margin: 0;
        font-size: 14px;
        color: ${props => props.theme.color.textMuted};
        padding: 10px 14px;
        border-radius: 8px;
        background: ${props => props.theme.color.bg};
    }

    .links {
        display: flex;
        flex-wrap: wrap;
        gap: 12px;
        margin-top: 4px;
    }

    ${MOBILE} {
        article {
            flex-basis: 100%;
            padding: 24px;
        }
    }
`;

export function Head({ location }) {
    return <Seo title="Projects" pathname={location.pathname} />;
}

const ProjectsPage = () => (
    <Layout>
        <PageHeader eyebrow="Projects" title="Things I've built">
            Freelance work, side projects and the occasional assignment that got out of hand.
        </PageHeader>

        <Grid>
            {projects.map(project => (
                <article key={project.title}>
                    <span className="meta">{project.meta}</span>
                    <h2>{project.title}</h2>
                    <p className="description">{project.description}</p>
                    <TagList tags={project.tags} />
                    {project.note && <p className="note">{project.note}</p>}
                    <div className="links">
                        {project.links.map(link => (
                            <ButtonLink key={link.href} className="secondary" href={link.href} {...external}>
                                {link.label} <ExternalIcon />
                            </ButtonLink>
                        ))}
                    </div>
                </article>
            ))}
        </Grid>
    </Layout>
);

export default ProjectsPage;
