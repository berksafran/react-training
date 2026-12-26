import type { NextConfig } from 'next';
import { fileURLToPath } from 'node:url';

// The app imports the shared team types from the repo root, so Turbopack's root is the repo, not this folder.
const config: NextConfig = {
  // next dev would otherwise write an AGENTS.md into the exercise folder and dirty everyone's git tree.
  agentRules: false,
  turbopack: { root: fileURLToPath(new URL('../../../..', import.meta.url)) },
};

export default config;
