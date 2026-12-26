// A small Vite plugin that runs React Compiler (babel-plugin-react-compiler) before the React plugin.
// @vitejs/plugin-react 6 no longer runs Babel itself; this keeps the day 5 setup to packages already installed.
// Usage: plugins: [reactCompiler({ include: /03-compiler\// }), react()]
import { transformAsync } from '@babel/core';

/**
 * @param {{ include?: RegExp }} [options] only files whose path matches are compiled (default: every .jsx/.tsx)
 * @returns {import('vite').Plugin}
 */
export function reactCompiler({ include } = {}) {
  return {
    name: 'react-compiler',
    enforce: 'pre',
    async transform(code, id) {
      const path = id.split('?')[0];
      if (!/\.[jt]sx$/.test(path) || path.includes('/node_modules/')) return null;
      if (include && !include.test(path)) return null;
      const result = await transformAsync(code, {
        filename: path,
        babelrc: false,
        configFile: false,
        // Keep TypeScript and JSX as they are: the React plugin strips them afterwards.
        parserOpts: { plugins: ['jsx', 'typescript'] },
        plugins: [['babel-plugin-react-compiler', {}]],
        sourceMaps: true,
      });
      return result?.code ? { code: result.code, map: result.map } : null;
    },
  };
}
