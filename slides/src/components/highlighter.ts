import { createHighlighterCore, type HighlighterCore } from 'shiki/core';
import { createJavaScriptRegexEngine } from 'shiki/engine/javascript';

export const CODE_THEME = 'github-light-high-contrast';

export type CodeLang = 'ts' | 'tsx' | 'js' | 'json' | 'bash' | 'css' | 'scss';

const LANG_IDS: Record<CodeLang, string> = {
  ts: 'typescript',
  tsx: 'tsx',
  js: 'javascript',
  json: 'json',
  bash: 'shellscript',
  css: 'css',
  scss: 'scss',
};

export const langId = (lang: CodeLang) => LANG_IDS[lang];

// Loaded once for the whole app; components read it with React's use().
export const highlighterPromise: Promise<HighlighterCore> = createHighlighterCore({
  themes: [import('@shikijs/themes/github-light-high-contrast')],
  langs: [
    import('@shikijs/langs/typescript'),
    import('@shikijs/langs/tsx'),
    import('@shikijs/langs/javascript'),
    import('@shikijs/langs/json'),
    import('@shikijs/langs/shellscript'),
    import('@shikijs/langs/css'),
    import('@shikijs/langs/scss'),
  ],
  engine: createJavaScriptRegexEngine(),
});
