export const THEME_STORAGE_KEY = 'portfolio-theme';
export const DEFAULT_THEME = 'dark' as const;
export const THEMES = ['light', 'dark'] as const;
export type Theme = (typeof THEMES)[number];

// Rendered once from the server root layout so the correct class is applied
// before React hydrates. Keeping this out of client components avoids React's
// "Encountered a script tag while rendering React component" error.
export const THEME_INIT_SCRIPT = `(function(){try{var d=document.documentElement,c=d.classList,t=localStorage.getItem('${THEME_STORAGE_KEY}');c.remove('light','dark');if(t!=='light'&&t!=='dark')t='${DEFAULT_THEME}';c.add(t);d.style.colorScheme=t;}catch(e){d.classList.add('${DEFAULT_THEME}');d.style.colorScheme='${DEFAULT_THEME}';}})();`;
