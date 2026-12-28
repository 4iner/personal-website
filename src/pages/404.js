import * as React from 'react';
import { Link } from 'gatsby';
import Layout from '../components/Layout';
import Seo from '../components/seo';
import styled from '../components/styled';

const NotFound = styled('section')`
    max-width: var(--size-page);
    margin: 0 auto;
    padding: 120px 24px;

    h1 {
        margin: 0 0 16px;
        font-size: 48px;
    }

    p {
        margin: 0 0 32px;
        font-size: 18px;
        color: ${props => props.theme.color.textSecondary};
    }

    a {
        display: inline-flex;
        align-items: center;
        min-height: 48px;
        padding: 0 22px;
        border-radius: 10px;
        background: ${props => props.theme.color.accent};
        color: #141414;
        font-weight: 600;

        &:hover {
            background: ${props => props.theme.color.accentLight};
            color: #141414;
        }
    }
`;

export function Head({ location }) {
    return <Seo title="404: Not found" pathname={location.pathname} />;
}

const NotFoundPage = () => (
    <Layout>
        <NotFound>
            <h1>Page not found</h1>
            <p>That page doesn&apos;t exist, or it moved.</p>
            <Link to="/">Back to the homepage</Link>
        </NotFound>
    </Layout>
);

export default NotFoundPage;
