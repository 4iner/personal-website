// Shared building blocks for every page, so the site keeps one visual language.
import * as React from 'react';
import PropTypes from 'prop-types';
import { Link } from 'gatsby';
import styled from './styled';

export const MOBILE = props => `@media (max-width: ${props.theme.size.mobile.breakpoint})`;

// Centered page column shared by every section.
export const pageColumn = `
    max-width: var(--size-page);
    margin: 0 auto;
    padding-left: 24px;
    padding-right: 24px;
`;

export const external = { target: '_blank', rel: 'noopener noreferrer' };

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

/** Button-styled external or file link. Pass className="primary" or "secondary". */
export const ButtonLink = styled('a')`
    ${props => buttonCss(props.theme)}
`;

/** Button-styled internal (Gatsby) link. */
export const ButtonRoute = styled(Link)`
    ${props => buttonCss(props.theme)}
`;

export const MutedLink = styled('a')`
    color: ${props => props.theme.color.textMuted};
    font-weight: 500;

    &:hover {
        color: ${props => props.theme.color.textLight};
    }
`;

const accentLinkCss = theme => `
    font-size: 15px;
    font-weight: 600;
    color: ${theme.color.accent};

    &:hover {
        color: ${theme.color.accentLight};
    }
`;

/** Small accent-coloured text link, e.g. "Live demo ↗". */
export const AccentLink = styled('a')`
    ${props => accentLinkCss(props.theme)}
`;

/** Internal version, e.g. "All projects →". */
export const AccentRoute = styled(Link)`
    ${props => accentLinkCss(props.theme)}
`;

// Inline icon: the arrow character (U+2197) renders as a colour emoji on Windows.
export const ExternalIcon = () => (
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

export const DownloadIcon = () => (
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

const TagListStyled = styled('ul')`
    list-style: none;
    margin: 0;
    padding: 0;
    display: flex;
    flex-wrap: wrap;
    gap: 8px;

    li {
        margin: 0;
        font-size: 13px;
        padding: 4px 10px;
        border-radius: 999px;
        background: ${props => props.theme.color.surfaceRaised};
        color: ${props => props.theme.color.textSecondary};
    }
`;

export const TagList = ({ tags, label = 'Built with' }) => (
    <TagListStyled aria-label={label}>
        {tags.map(tag => (
            <li key={tag}>{tag}</li>
        ))}
    </TagListStyled>
);

TagList.propTypes = {
    tags: PropTypes.arrayOf(PropTypes.string).isRequired,
    label: PropTypes.string,
};

const PageHeaderStyled = styled('header')`
    ${pageColumn}
    padding-top: 80px;
    padding-bottom: 48px;
    display: flex;
    flex-direction: column;
    gap: 16px;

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
        max-width: 640px;
    }

    ${MOBILE} {
        padding-top: 48px;
        padding-bottom: 32px;

        h1 {
            font-size: 38px;
        }

        .lede {
            font-size: 17px;
        }
    }
`;

/** Title block at the top of an inner page. */
export const PageHeader = ({ eyebrow, title, children }) => (
    <PageHeaderStyled>
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <h1>{title}</h1>
        {children && <p className="lede">{children}</p>}
    </PageHeaderStyled>
);

PageHeader.propTypes = {
    eyebrow: PropTypes.string,
    title: PropTypes.string.isRequired,
    children: PropTypes.node,
};

/** A page section in the centered column. */
export const Section = styled('section')`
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

    ${MOBILE} {
        padding-top: 64px;

        h2 {
            font-size: 28px;
        }
    }
`;
