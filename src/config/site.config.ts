// Site configuration file for portfolio

type ThemeMode = 'dark' | 'light';

type ThemeColors = {
  background: string;
  cardBg: string;
  text: string;
  textMuted: string;
  accent: string;
  border: string;
  shadow: string;
  projectCardBg?: string;
  projectCardHover?: string;
  buttonBg?: string;
  buttonHover?: string;
};

type PageTheme = {
  mode: ThemeMode;
  colors: {
    dark: ThemeColors;
    light: ThemeColors;
  };
  backgroundImage: string;
};

type PageThemes = {
  about: PageTheme;
  projects: PageTheme;
  contact: PageTheme;
};

export const siteConfig = {
  // Personal Information
  name: "Teertha Debnath",
  title: "Developer",
  email: "teertha@example.com",
  
  // Social Media Links
  socialLinks: {
    gmail: "mailto:teertha@example.com",
    twitter: "https://twitter.com/yourusername",
    github: "https://github.com/yourusername",
    threads: "https://threads.net/@yourusername",
    discord: "https://discord.com/users/youruserid",
    instagram: "https://instagram.com/yourusername",
    facebook: "https://facebook.com/yourusername",
    linkedin: "https://linkedin.com/in/yourusername"
  },

  // Page Themes Configuration
  pageThemes: {
    about: {
      mode: 'dark' as ThemeMode,
      colors: {
        // Dark mode colors
        dark: {
          background: 'rgba(0, 0, 0, 0.85)',
          cardBg: 'rgba(10, 10, 10, 0.95)',
          text: '#ffffff',
          textMuted: '#94a3b8',
          accent: '#3b82f6',
          border: 'rgba(255, 255, 255, 0.1)',
          shadow: 'rgba(0, 0, 0, 0.8)',
        },
        // Light mode colors
        light: {
          background: 'rgba(255, 255, 255, 0.85)',
          cardBg: 'rgba(255, 255, 255, 0.95)',
          text: '#0f172a',
          textMuted: '#64748b',
          accent: '#2563eb',
          border: 'rgba(0, 0, 0, 0.1)',
          shadow: 'rgba(0, 0, 0, 0.1)',
        }
      },
      backgroundImage: '/BG/about.png',
    },
    projects: {
      mode: 'dark' as ThemeMode,
      colors: {
        // Dark mode colors
        dark: {
          background: 'rgba(0, 0, 0, 0.85)',
          cardBg: 'rgba(10, 10, 10, 0.95)',
          text: '#ffffff',
          textMuted: '#94a3b8',
          accent: '#10b981',
          border: 'rgba(255, 255, 255, 0.1)',
          shadow: 'rgba(0, 0, 0, 0.8)',
          projectCardBg: 'rgba(255, 255, 255, 0.03)',
          projectCardHover: 'rgba(255, 255, 255, 0.05)',
        },
        // Light mode colors
        light: {
          background: 'rgba(255, 255, 255, 0.85)',
          cardBg: 'rgba(255, 255, 255, 0.95)',
          text: '#0f172a',
          textMuted: '#64748b',
          accent: '#059669',
          border: 'rgba(0, 0, 0, 0.1)',
          shadow: 'rgba(0, 0, 0, 0.1)',
          projectCardBg: 'rgba(0, 0, 0, 0.02)',
          projectCardHover: 'rgba(0, 0, 0, 0.04)',
        }
      },
      backgroundImage: '/BG/projects.png',
    },
    contact: {
      mode: 'light' as ThemeMode,
      colors: {
        // Dark mode colors
        dark: {
          background: 'rgba(0, 0, 0, 0.85)',
          cardBg: 'rgba(10, 10, 10, 0.95)',
          text: '#ffffff',
          textMuted: '#94a3b8',
          accent: '#a855f7',
          border: 'rgba(255, 255, 255, 0.1)',
          shadow: 'rgba(0, 0, 0, 0.8)',
          buttonBg: 'rgba(255, 255, 255, 0.1)',
          buttonHover: 'rgba(255, 255, 255, 0.15)',
        },
        // Light mode colors
        light: {
          background: 'rgba(255, 255, 255, 0.85)',
          cardBg: 'rgba(255, 255, 255, 0.95)',
          text: '#0f172a',
          textMuted: '#64748b',
          accent: '#9333ea',
          border: 'rgba(255, 255, 255, 0.51)',
          shadow: 'rgba(147, 51, 234, 0.1)',
          buttonBg: 'rgba(0, 0, 0, 0.05)',
          buttonHover: 'rgba(0, 0, 0, 0.1)',
        }
      },
      backgroundImage: '/BG/contact.png',
    }
  } as PageThemes,

  // Get theme colors for a specific page
  getThemeColors(page: keyof PageThemes): ThemeColors {
    const pageTheme = this.pageThemes[page];
    const mode = pageTheme.mode as ThemeMode;
    return pageTheme.colors[mode];
  },

  // Get background image path for a page
  getBackgroundImage(page: keyof PageThemes): string {
    return this.pageThemes[page].backgroundImage;
  }
};

export type SiteConfig = typeof siteConfig;
export default siteConfig;
