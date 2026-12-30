import * as React from 'react';
import { StaticImage } from 'gatsby-plugin-image';
import styled from '../components/styled';
import Layout from '../components/Layout';
import Seo from '../components/seo';
import ContactForm from '../components/ContactForm';
import { MOBILE, pageColumn, AccentRoute } from '../components/ui';

const Intro = styled('header')`
    ${pageColumn}
    padding-top: 80px;
    padding-bottom: 64px;
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 40px 56px;

    .copy {
        flex: 999 1 480px;
        min-width: 0;
        display: flex;
        flex-direction: column;
        gap: 16px;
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
        font-size: 52px;
        line-height: 1.08;
        letter-spacing: -0.025em;
    }

    .lede {
        margin: 0;
        font-size: 19px;
        line-height: 1.6;
        color: ${props => props.theme.color.textSecondary};
        max-width: 600px;
    }

    .photo-frame {
        flex: 0 0 auto;
        width: 240px;
        height: 288px;
        border-radius: 20px;
        border: 1px solid ${props => props.theme.color.border};
        overflow: hidden;
        isolation: isolate;
    }

    ${MOBILE} {
        padding-top: 48px;
        padding-bottom: 40px;

        h1 {
            font-size: 38px;
        }

        .lede {
            font-size: 17px;
        }

        .photo-frame {
            order: -1;
            width: 140px;
            height: 168px;
            border-radius: 16px;
        }
    }
`;

const Details = styled('div')`
    ${pageColumn}
    display: flex;
    flex-wrap: wrap;
    gap: 0 56px;

    section {
        flex: 1 1 420px;
        min-width: 0;
        padding: 32px 0;
        border-top: 1px solid ${props => props.theme.color.border};
    }

    h2 {
        margin: 0 0 12px;
        font-size: 22px;
        font-weight: 600;
    }

    p {
        margin: 0 0 12px;
        color: ${props => props.theme.color.textSecondary};
    }

    ul {
        margin: 0;
        padding-left: 20px;
        color: ${props => props.theme.color.textSecondary};

        li {
            margin: 0 0 6px;
            padding-left: 4px;
        }

        li::marker {
            color: ${props => props.theme.color.accent};
        }
    }
`;

const ContactSection = styled('div')`
    ${pageColumn}
    padding-top: 64px;
    padding-bottom: 96px;
`;

export function Head({ location }) {
    return <Seo title="About Me" pathname={location.pathname} />;
}

const AboutPage = () => (
    <Layout>
        <Intro>
            <div className="copy">
                <p className="eyebrow">About</p>
                <h1>Hi, I&apos;m Mustafa.</h1>
                <p className="lede">
                    A software developer based in Ottawa, working in the industry since 2018. Mostly
                    full-stack, and happiest when I understand the problem before writing any code.
                </p>
            </div>
            <div className="photo-frame">
                <StaticImage
                    src="../images/me.jpg"
                    alt="Mustafa Ameen"
                    width={240}
                    height={288}
                    objectPosition="center 20%"
                    style={{ width: '100%', height: '100%' }}
                />
            </div>
        </Intro>

        <Details>
            <section>
                <h2>Background</h2>
                <p>
                    Studied Software Engineering at Carleton. Since then I&apos;ve worked in integrations
                    consulting, enterprise backup software, telecom, and now energy modelling. Mostly
                    full-stack work across all of it.
                </p>
                <AccentRoute to="/work-experience/">See my work history →</AccentRoute>
            </section>

            <section>
                <h2>What I value</h2>
                <p>
                    Readable code and software that does what users actually expect. I ask a lot of
                    questions before building something.
                </p>
                <AccentRoute to="/skills/">See what I work with →</AccentRoute>
            </section>

            <section>
                <h2>Education</h2>
                <p>BSc, Software Engineering, Carleton University</p>
            </section>

            <section>
                <h2>Outside of work</h2>
                <ul>
                    <li>Skiing</li>
                    <li>Teaching and mentoring</li>
                    <li>Traveling</li>
                </ul>
            </section>
        </Details>

        <ContactSection>
            <ContactForm />
        </ContactSection>
    </Layout>
);

export default AboutPage;
