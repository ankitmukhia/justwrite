// This script runs before React hydration to prevent theme flicker
// It reads the persisted theme from localStorage and applies CSS variables immediately

export function ThemeScript() {
  const themeScript = `
(function() {
  try {
    var stored = localStorage.getItem('theme-store');
    if (!stored) return;
    
    var parsed = JSON.parse(stored);
    var state = parsed.state;
    if (!state || !state.themeState) return;
    
    var themeState = state.themeState;
    var cssVars = themeState.cssVars;
    var mode = themeState.currentMode || 'light';
    
    // Merge theme, light/dark mode vars
    var vars = Object.assign({}, cssVars.theme || {}, cssVars[mode] || {});
    
    var root = document.documentElement;
    for (var key in vars) {
      if (vars.hasOwnProperty(key)) {
        root.style.setProperty('--' + key, vars[key]);
      }
    }
    
    // Apply dark class if needed
    if (mode === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  } catch (e) {
    // Silently fail - theme will be applied after hydration
  }
})();
`;

  return (
    <script
      dangerouslySetInnerHTML={{ __html: themeScript }}
      suppressHydrationWarning
    />
  );
}
