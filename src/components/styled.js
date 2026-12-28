import { createStyled, createTheme } from '@mui/system';


const defaultThemeObj = {
    color: {
        // Main colors
        primary: '#74EBD5',      
        secondary: '#70ACE6',    
        
        // Contrasting colors for header
        contrastPrimary: '#2d2d2d',    // Dark gray
        contrastSecondary: '#1a1a1a',  // Darker gray
        
        // Accent colors
        accent: '#FF6B6B',       // Coral red for highlights
        accentLight: '#FF8787',  // Lighter coral for hover states
        
        // Page surfaces (homepage redesign)
        bg: '#121212',
        surface: '#1A1A1A',
        surfaceRaised: '#242424',
        border: '#262626',
        borderStrong: '#3A3A3A',

        // Text colors
        textMuted: '#A8A8A8',     // 8:1 on bg; labels and secondary links
        textSecondary: '#C8C8C8', // body copy on bg
        text: '#333333',         // Dark gray for main text
        textLight: '#ffffff'      // White text for dark backgrounds
    },
    size: {
        spacing: {
            border: 2,
            small: 5,
        },
        text: {
            small: 7.5,
            medium: 10,
            large: 15,
        },
        borderRadius: {
            small: '4px',
            medium: '8px',
            large: '12px'
        },
        mobile: {
            minWidth: '280px',
            maxWidth: '100%',
            contentMaxWidth: 'calc(100% - 48px)', // 48px accounts for 24px margin on each side
            breakpoint: '768px'
        }
    },
};

const defaultTheme = createTheme(defaultThemeObj);

const styled = createStyled({ defaultTheme: defaultTheme });

export default styled;
