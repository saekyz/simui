// @ts-check
import eslint from '@eslint/js';
import prettier from 'eslint-config-prettier';
import reactHooks from 'eslint-plugin-react-hooks';
import tseslint from 'typescript-eslint';

export default tseslint.config(
	{
		ignores: [
			'build/**',
			'.react-router/**',
			'node_modules/**',
			'public/**',
			'test-results/**',
			'playwright-report/**',
		],
	},
	{
		files: ['**/*.{ts,tsx}'],
		extends: [eslint.configs.recommended, ...tseslint.configs.recommended, prettier],
		plugins: { 'react-hooks': reactHooks },
		rules: {
			'react-hooks/rules-of-hooks': 'error',
			'react-hooks/exhaustive-deps': 'warn',
			'@typescript-eslint/no-unused-vars': ['error', { argsIgnorePattern: '^_', varsIgnorePattern: '^_' }],
			'@typescript-eslint/no-explicit-any': 'warn',
			'no-irregular-whitespace': ['error', { skipStrings: true, skipTemplates: true }],
		},
	},
	{
		files: ['e2e/**', 'playwright.config.ts'],
		rules: { 'react-hooks/rules-of-hooks': 'off' },
	},
);
