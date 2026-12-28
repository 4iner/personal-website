import * as React from 'react';
import PropTypes from 'prop-types';
import { Link } from 'gatsby';
import styled from './styled';

// Trailing slashes match Gatsby's URLs, so Link marks the current page with aria-current.
const NAV_ITEMS = [
    { to: '/', label: 'Home' },
    { to: '/work-experience/', label: 'Work' },
    { to: '/projects/', label: 'Projects' },
    { to: '/skills/', label: 'Skills' },
    { to: '/about/', label: 'About' },
];

const MOBILE = props => `@media (max-width: ${props.theme.size.mobile.breakpoint})`;

const Bar = styled('header')`
    position: sticky;
    top: 0;
    z-index: 1000;
    background: ${props => props.theme.color.bg}F2;
    backdrop-filter: blur(8px);
    border-bottom: 1px solid ${props => props.theme.color.border};

    .inner {
        max-width: var(--size-page);
        margin: 0 auto;
        padding: 16px 24px;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 24px;
    }

    .wordmark {
        font-family: var(--font-display);
        font-weight: 700;
        font-size: 20px;
        letter-spacing: -0.01em;
        color: ${props => props.theme.color.textLight};
        white-space: nowrap;
    }

    nav {
        display: flex;
        align-items: center;
        gap: 28px;
        font-size: 15px;
    }

    .nav-link {
        color: ${props => props.theme.color.textMuted};
        font-weight: 500;
        padding: 6px 0;
        border-bottom: 2px solid transparent;

        &:hover {
            color: ${props => props.theme.color.textLight};
        }

        &[aria-current='page'] {
            color: ${props => props.theme.color.textLight};
            font-weight: 600;
            border-bottom-color: ${props => props.theme.color.accent};
        }
    }

    .resume {
        color: ${props => props.theme.color.textLight};
        font-weight: 600;
        padding: 9px 16px;
        border: 1px solid ${props => props.theme.color.borderStrong};
        border-radius: 8px;

        &:hover {
            border-color: ${props => props.theme.color.accent};
            color: ${props => props.theme.color.textLight};
        }
    }

    .menu-toggle {
        display: none;
        width: 44px;
        height: 44px;
        margin-right: -10px;
        background: none;
        border: none;
        color: ${props => props.theme.color.textLight};
        cursor: pointer;
        align-items: center;
        justify-content: center;
    }

    ${MOBILE} {
        .menu-toggle {
            display: flex;
        }

        nav {
            display: none;
            position: absolute;
            top: 100%;
            left: 0;
            right: 0;
            flex-direction: column;
            align-items: stretch;
            gap: 0;
            padding: 8px 24px 24px;
            background: ${props => props.theme.color.bg};
            border-bottom: 1px solid ${props => props.theme.color.border};
            box-shadow: 0 12px 24px rgba(0, 0, 0, 0.4);
        }

        &.open nav {
            display: flex;
        }

        .nav-link {
            padding: 14px 0;
            font-size: 17px;
            border-bottom: 1px solid ${props => props.theme.color.border};

            &[aria-current='page'] {
                border-bottom-color: ${props => props.theme.color.border};
                color: ${props => props.theme.color.accent};
            }
        }

        .resume {
            margin-top: 16px;
            text-align: center;
            padding: 12px 16px;
        }
    }
`;

const Backdrop = styled('div')`
    position: fixed;
    inset: 0;
    z-index: 999;
    background: rgba(0, 0, 0, 0.5);
`;

const MenuIcon = ({ open }) => (
    <svg
        aria-hidden="true"
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round">
        {open ? (
            <>
                <path d="M6 6l12 12" />
                <path d="M18 6L6 18" />
            </>
        ) : (
            <>
                <path d="M4 7h16" />
                <path d="M4 12h16" />
                <path d="M4 17h16" />
            </>
        )}
    </svg>
);

const Header = ({ siteTitle }) => {
    const [isMenuOpen, setIsMenuOpen] = React.useState(false);

    React.useEffect(() => {
        if (!isMenuOpen) return undefined;
        const onKeyDown = e => {
            if (e.key === 'Escape') setIsMenuOpen(false);
        };
        document.addEventListener('keydown', onKeyDown);
        return () => document.removeEventListener('keydown', onKeyDown);
    }, [isMenuOpen]);

    const close = () => setIsMenuOpen(false);

    return (
        <>
            {isMenuOpen && <Backdrop aria-hidden="true" onClick={close} />}
            <Bar className={isMenuOpen ? 'open' : ''}>
                <div className="inner">
                    <Link to="/" className="wordmark">
                        {siteTitle}
                    </Link>
                    <button
                        type="button"
                        className="menu-toggle"
                        aria-expanded={isMenuOpen}
                        aria-controls="site-nav"
                        aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
                        onClick={() => setIsMenuOpen(open => !open)}>
                        <MenuIcon open={isMenuOpen} />
                    </button>
                    <nav id="site-nav" aria-label="Main">
                        {NAV_ITEMS.map(item => (
                            <Link key={item.to} to={item.to} className="nav-link" onClick={close}>
                                {item.label}
                            </Link>
                        ))}
                        <a href="/Resume.pdf" download className="resume">
                            Resume
                        </a>
                    </nav>
                </div>
            </Bar>
        </>
    );
};

Header.propTypes = {
    siteTitle: PropTypes.string.isRequired,
};

export default Header;
