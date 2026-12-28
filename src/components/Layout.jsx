import * as React from 'react';
import PropTypes from 'prop-types';
import { useStaticQuery, graphql } from 'gatsby';
import styled from './styled';
import Header from './Header';
import './layout.css';

const Page = styled('div')`
    min-height: 100vh;
    display: flex;
    flex-direction: column;
    background: ${props => props.theme.color.bg};
`;

const Main = styled('main')`
    flex: 1 0 auto;
    width: 100%;
`;

const Footer = styled('footer')`
    border-top: 1px solid ${props => props.theme.color.border};

    .footer-inner {
        max-width: var(--size-page);
        margin: 0 auto;
        padding: 28px 24px;
        display: flex;
        flex-wrap: wrap;
        justify-content: space-between;
        gap: 12px 24px;
        font-size: 14px;
        color: ${props => props.theme.color.textMuted};
    }

    nav {
        display: flex;
        flex-wrap: wrap;
        gap: 8px 24px;
    }

    a {
        color: ${props => props.theme.color.textMuted};
        font-weight: 400;

        &:hover {
            color: ${props => props.theme.color.textLight};
        }
    }
`;

const Layout = ({ children }) => {
    const data = useStaticQuery(graphql`
        query SiteTitleQuery {
            site {
                siteMetadata {
                    title
                }
            }
        }
    `);
    const siteTitle = data.site.siteMetadata?.title || `Mustafa Ameen`;

    return (
        <Page>
            <Header siteTitle={siteTitle} />
            <Main>{children}</Main>
            <Footer>
                <div className="footer-inner">
                    <span>
                        © {new Date().getFullYear()} {siteTitle} · Ottawa
                    </span>
                    <nav aria-label="Footer">
                        <a href="https://github.com/4iner" target="_blank" rel="noopener noreferrer">
                            GitHub
                        </a>
                        <a href="https://linkedin.com/in/mustafer" target="_blank" rel="noopener noreferrer">
                            LinkedIn
                        </a>
                        <a href="/Resume.pdf" download>
                            Resume (PDF)
                        </a>
                    </nav>
                </div>
            </Footer>
        </Page>
    );
};

Layout.propTypes = {
    children: PropTypes.node.isRequired,
};

export default Layout;
