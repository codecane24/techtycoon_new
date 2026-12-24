import type { Config } from 'tailwindcss';
const config: Config = { content: ['./app/**/*.{js,ts,jsx,tsx}', './components/**/*.{js,ts,jsx,tsx}'], theme: { extend: { colors: { ink: '#080d19', panel: '#111a2b', brand: '#6957ee', aqua: '#49d6d0' } } }, plugins: [] };
export default config;
