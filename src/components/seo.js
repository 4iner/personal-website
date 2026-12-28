import * as React from 'react';
import PropTypes from 'prop-types';
import { useStaticQuery, graphql } from 'gatsby';

function Seo({ description = ``, title, pathname = `/`, children }) {
    const { site } = useStaticQuery(graphql`
        query {
            site {
                siteMetadata {
                    title
                    description
                    author
                    siteUrl
                }
            }
        }
    `);

    const metaDescription = description || site.siteMetadata.description;
    const defaultTitle = site.siteMetadata?.title;
    const siteUrl = (site.siteMetadata?.siteUrl || ``).replace(/\/$/, ``);
    const url = `${siteUrl}${pathname}`;
    const image = `${siteUrl}/me.jpg`;

    return (
        <>
            <title>{defaultTitle ? `${title} / ${defaultTitle}` : title}</title>
            <link rel="canonical" href={url} />
            <meta name="description" content={metaDescription} />
            <meta property="og:title" content={title} />
            <meta property="og:description" content={metaDescription} />
            <meta property="og:type" content="website" />
            <meta property="og:url" content={url} />
            <meta property="og:image" content={image} />
            <meta name="twitter:card" content="summary" />
            <meta name="twitter:creator" content={site.siteMetadata?.author || ``} />
            <meta name="twitter:title" content={title} />
            <meta name="twitter:description" content={metaDescription} />
            <meta name="twitter:image" content={image} />
            {children}
        </>
    );
}

Seo.propTypes = {
    description: PropTypes.string,
    title: PropTypes.string.isRequired,
    pathname: PropTypes.string,
    children: PropTypes.node,
};

export default Seo;
