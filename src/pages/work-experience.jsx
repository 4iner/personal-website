import * as React from 'react';
import Layout from '../components/Layout';
import Seo from '../components/seo';
import styled from '../components/styled';
import { MOBILE, pageColumn, ButtonLink, DownloadIcon, PageHeader, TagList } from '../components/ui';
import experience from '../data/experience';

const Timeline = styled('ol')`
    ${pageColumn}
    list-style: none;
    margin-top: 0;
    margin-bottom: 0;
    padding-bottom: 32px;

    > li {
        display: flex;
        flex-wrap: wrap;
        gap: 12px 40px;
        margin: 0;
        padding: 40px 0;
        border-top: 1px solid ${props => props.theme.color.border};
    }

    .period {
        flex: 0 0 180px;
        font-size: 15px;
        color: ${props => props.theme.color.textMuted};
        padding-top: 4px;
    }

    .body {
        flex: 1 1 560px;
        min-width: 0;
        display: flex;
        flex-direction: column;
        gap: 14px;
    }

    .title {
        display: flex;
        flex-wrap: wrap;
        align-items: baseline;
        gap: 4px 12px;
    }

    h2 {
        margin: 0;
        font-size: 26px;
        font-weight: 600;
    }

    .role {
        font-size: 16px;
        color: ${props => props.theme.color.textMuted};
    }

    .summary {
        margin: 0;
        color: ${props => props.theme.color.textSecondary};
    }

    .bullets {
        margin: 0;
        padding-left: 20px;
        list-style: disc;
        max-width: 720px;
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
        > li {
            padding: 32px 0;
        }

        h2 {
            font-size: 22px;
        }
    }
`;

const Footer = styled('div')`
    ${pageColumn}
    padding-top: 16px;
    padding-bottom: 96px;
`;

export function Head({ location }) {
    return <Seo title="Work Experience" pathname={location.pathname} />;
}

const WorkExperiencePage = () => (
    <Layout>
        <PageHeader eyebrow="Work" title="Where I've worked">
            Full-stack work since 2018, from data pipelines and HR integrations to enterprise backup and
            energy modelling.
        </PageHeader>

        <Timeline>
            {experience.map(job => (
                <li key={job.company}>
                    <div className="period">{job.period}</div>
                    <div className="body">
                        <div className="title">
                            <h2>{job.company}</h2>
                            <span className="role">{job.role}</span>
                        </div>
                        <p className="summary">{job.summary}</p>
                        <ul className="bullets">
                            {job.bullets.map(bullet => (
                                <li key={bullet}>{bullet}</li>
                            ))}
                        </ul>
                        <TagList tags={job.stack} label="Stack" />
                    </div>
                </li>
            ))}
        </Timeline>

        <Footer>
            <ButtonLink className="primary" href="/Resume.pdf" download>
                <DownloadIcon />
                Download resume
            </ButtonLink>
        </Footer>
    </Layout>
);

export default WorkExperiencePage;
