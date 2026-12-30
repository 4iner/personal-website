import * as React from 'react';
import Layout from '../components/Layout';
import Seo from '../components/seo';
import styled from '../components/styled';
import { MOBILE, pageColumn, PageHeader, TagList } from '../components/ui';
import skills from '../data/skills';

const Grid = styled('div')`
    ${pageColumn}
    padding-bottom: 96px;
    display: flex;
    flex-wrap: wrap;
    gap: 24px;

    section {
        flex: 1 1 420px;
        min-width: 0;
        display: flex;
        flex-direction: column;
        gap: 18px;
        padding: 32px;
        background: ${props => props.theme.color.surface};
        border: 1px solid ${props => props.theme.color.border};
        border-top: 2px solid ${props => props.theme.color.accent};
        border-radius: 16px;
    }

    h2 {
        margin: 0;
        font-size: 26px;
        font-weight: 600;
    }

    ul.points {
        margin: 0;
        padding-left: 20px;
        color: ${props => props.theme.color.textSecondary};

        li {
            margin: 0 0 8px;
            padding-left: 4px;
        }

        li::marker {
            color: ${props => props.theme.color.accent};
        }
    }

    ${MOBILE} {
        section {
            flex-basis: 100%;
            padding: 24px;
        }
    }
`;

export function Head({ location }) {
    return <Seo title="Skills" pathname={location.pathname} />;
}

const slug = text => `skill-${text.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`;

const SkillsPage = () => (
    <Layout>
        <PageHeader eyebrow="Skills" title="What I work with">
            The tools I reach for, grouped by where they sit in the stack, and what I've done with them.
        </PageHeader>

        <Grid>
            {skills.map(skill => (
                <section key={skill.group} aria-labelledby={slug(skill.group)}>
                    <h2 id={slug(skill.group)}>{skill.group}</h2>
                    <TagList tags={skill.items} label={`${skill.group} tools`} />
                    <ul className="points">
                        {skill.points.map(point => (
                            <li key={point}>{point}</li>
                        ))}
                    </ul>
                </section>
            ))}
        </Grid>
    </Layout>
);

export default SkillsPage;
