import { reactRouter } from '@react-router/dev/vite';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'vite';
import tsconfigPaths from 'vite-tsconfig-paths';

export default defineConfig({
	plugins: [tailwindcss(), !process.env['VITEST'] && reactRouter(), tsconfigPaths()],
	server: { port: 4200 },
	test: {
		environment: 'jsdom',
		globals: true,
		include: ['src/**/*.spec.{ts,tsx}'],
		// Runs under the Node test runner (pnpm codes:test).
		exclude: ['src/tools/**', 'node_modules/**'],
	},
} as never);
