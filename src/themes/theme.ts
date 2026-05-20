export type ColorRole = 'background' | 'surface' | 'surfaceAlt' | 'text' | 'heading' | 'accent' | 'border' | 'muted' | 'success' | 'danger';

export interface ThemePalette {
  background: string;
  surface: string;
  surfaceAlt: string;
  text: string;
  heading: string;
  accent: string;
  border: string;
  muted: string;
  success: string;
  danger: string;
}

export interface ThemeSettings {
  palette: ThemePalette;
  typography: {
    fontFamily: string;
    headingFamily: string;
    baseSize: string;
    lineHeight: string;
  };
  spacing: {
    gutter: string;
    section: string;
    compact: string;
  };
  geometry: {
    radius: string;
    cardRadius: string;
    borderWidth: string;
  };
  shadow: {
    soft: string;
    card: string;
  };
}

export const theme: ThemeSettings = {
  palette: {
    background: '#F7F7F5',
    surface: '#FFFFFF',
    surfaceAlt: '#F0F0EC',
    text: '#2B2B2B',
    heading: '#2B2B2B',
    accent: '#8FA68E',
    border: '#D6D6D1',
    muted: '#7A7A76',
    success: '#6A8F6A',
    danger: '#C64D4D',
  },
  typography: {
    fontFamily: "Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
    headingFamily: "Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
    baseSize: '16px',
    lineHeight: '1.65',
  },
  spacing: {
    gutter: '24px',
    section: '96px',
    compact: '12px',
  },
  geometry: {
    radius: '24px',
    cardRadius: '20px',
    borderWidth: '1px',
  },
  shadow: {
    soft: '0 12px 40px rgba(43, 43, 43, 0.06)',
    card: '0 20px 50px rgba(43, 43, 43, 0.08)',
  },
};

export function applyTheme(settings: ThemeSettings) {
  const root = document.documentElement;
  root.style.setProperty('--color-background', settings.palette.background);
  root.style.setProperty('--color-surface', settings.palette.surface);
  root.style.setProperty('--color-surface-alt', settings.palette.surfaceAlt);
  root.style.setProperty('--color-text', settings.palette.text);
  root.style.setProperty('--color-heading', settings.palette.heading);
  root.style.setProperty('--color-accent', settings.palette.accent);
  root.style.setProperty('--color-border', settings.palette.border);
  root.style.setProperty('--color-muted', settings.palette.muted);
  root.style.setProperty('--color-success', settings.palette.success);
  root.style.setProperty('--color-danger', settings.palette.danger);
  root.style.setProperty('--font-family', settings.typography.fontFamily);
  root.style.setProperty('--heading-family', settings.typography.headingFamily);
  root.style.setProperty('--font-size-base', settings.typography.baseSize);
  root.style.setProperty('--line-height-base', settings.typography.lineHeight);
  root.style.setProperty('--space-1', settings.spacing.compact);
  root.style.setProperty('--space-2', '18px');
  root.style.setProperty('--space-3', settings.spacing.gutter);
  root.style.setProperty('--space-4', '32px');
  root.style.setProperty('--space-5', '48px');
  root.style.setProperty('--space-6', settings.spacing.section);
  root.style.setProperty('--radius-base', settings.geometry.radius);
  root.style.setProperty('--radius-sm', settings.geometry.cardRadius);
  root.style.setProperty('--border-width', settings.geometry.borderWidth);
  root.style.setProperty('--shadow-soft', settings.shadow.soft);
  root.style.setProperty('--shadow-card', settings.shadow.card);
}
