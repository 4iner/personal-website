import * as React from 'react';
import { Link } from 'gatsby';
import Layout from '../components/Layout';
import Seo from '../components/seo';
import styled from '../components/styled';

const PageContainer = styled('div')`
    display: flex;
    flex-direction: column;
    padding: 20px 20px 40px;
`;

const HeroSection = styled('div')`
    display: flex;
    flex-direction: column;
    align-items: center;
    text-align: center;
    padding: 40px 20px 24px;
`;

const Title = styled('h1')`
    font-size: 2.75rem;
    margin-bottom: 1rem;
    color: ${props => props.theme.color.textLight};
    background: linear-gradient(
        45deg,
        ${props => props.theme.color.accent},
        ${props => props.theme.color.textLight}
    );
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    line-height: 1.2;
    padding: 0;
    max-width: 600px;

    @media (max-width: ${props => props.theme.size.mobile.breakpoint}) {
        font-size: 2rem;
    }
`;

const Subtitle = styled('p')`
    color: ${props => props.theme.color.textLight}CC;
    font-size: 1.1rem;
    margin: 0;
    max-width: 600px;
`;

const CardList = styled('nav')`
    width: 100%;
    max-width: 800px;
    margin: 0 auto;
    padding: 0 20px;
    animation: fadeUp 0.45s cubic-bezier(0.4, 0, 0.2, 1);

    @keyframes fadeUp {
        from {
            opacity: 0;
            transform: translateY(20px);
        }
        to {
            opacity: 1;
            transform: none;
        }
    }

    @media (prefers-reduced-motion: reduce) {
        animation: none;
    }
`;

const Card = styled(Link)`
    display: block;
    text-decoration: none;
    background: ${props => props.theme.color.contrastPrimary}95;
    border: 2px solid ${props => props.theme.color.accent}40;
    border-radius: ${props => props.theme.size.borderRadius.medium};
    padding: 1.75rem 2rem;
    margin: 0.75rem 0;
    transition: transform 0.2s ease, background-color 0.2s ease;

    &:hover,
    &:focus-visible {
        transform: translateY(-2px);
        background: ${props => props.theme.color.contrastSecondary}95;
    }

    &:active {
        transform: translateY(0);
    }

    h2 {
        color: ${props => props.theme.color.accent};
        margin: 0 0 1rem;
        display: flex;
        align-items: center;
    }

    p {
        color: ${props => props.theme.color.textLight};
        opacity: 0.9;
        margin: 0;
    }
`;

const Emoji = styled('span')`
    font-size: 2rem;
    margin-right: 1rem;
    display: inline-block;
`;

const SECTIONS = [
    {
        title: 'Projects Showcase',
        description:
            "Dive into my portfolio of projects! From web applications to creative experiments, discover the solutions I've built. Each project comes with its own story and technical journey.",
        link: '/projects',
        emoji: '🚀',
    },
    {
        title: 'Professional Journey',
        description:
            "Explore my career path and professional experiences. See how I've grown as a developer and the impact I've made in different roles.",
        link: '/work-experience',
        emoji: '💼',
    },
    {
        title: 'Technical Skills',
        description:
            "Check out my technical toolkit! An interactive showcase of the technologies and skills I've mastered. Play with the 3D carousel to explore different technologies.",
        link: '/skills',
        emoji: '🛠',
    },
];

export function Head({ location }) {
    return <Seo title="Home" pathname={location.pathname} />;
}

const IndexPage = () => (
    <Layout>
        <PageContainer>
            <HeroSection>
                <Title>Welcome to My Digital Space</Title>
                <Subtitle>Software developer in Ottawa. Have a look around.</Subtitle>
            </HeroSection>

            <CardList aria-label="Site sections">
                {SECTIONS.map(section => (
                    <Card key={section.link} to={section.link}>
                        <h2>
                            <Emoji aria-hidden="true">{section.emoji}</Emoji>
                            {section.title}
                        </h2>
                        <p>{section.description}</p>
                    </Card>
                ))}
            </CardList>
        </PageContainer>
    </Layout>
);

export default IndexPage;
