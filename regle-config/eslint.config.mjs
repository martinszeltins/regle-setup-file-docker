// @ts-check
import withNuxt from './.nuxt/eslint.config.mjs'
import pinia from 'eslint-plugin-pinia'

/** @type {import('eslint').ESLint.Plugin} */
const piniaPlugin = { rules: pinia.rules }

export default withNuxt(
    {
        ignores: ['*.d.ts', '.nuxt', '.idea', '.output', 'app/common/shared/types/graphql/graphql.ts', 'eslint.config.mjs'],
    },
    {
        files: ['**/*.{ts,vue}'],
        plugins: {
            pinia: piniaPlugin,
        },
        rules: {
            // Console & debugging
            'no-console': ['error'],

            // Pinia
            'pinia/never-export-initialized-store': ['error'],
            'pinia/no-duplicate-store-ids': ['error'],
            'pinia/no-return-global-properties': ['error'],
            'pinia/no-store-to-refs-in-store': ['error'],
            'pinia/prefer-single-store-per-file': ['warn'],
            'pinia/prefer-use-store-naming-convention': ['warn'],
            'pinia/require-setup-store-properties-export': ['warn'],

            // Vue - Template
            'vue/html-indent': ['error', 4],
            'vue/mustache-interpolation-spacing': ['error'],
            'vue/no-multiple-template-root': ['error'],
            'vue/html-comment-content-spacing': ['error'],
            'vue/no-lifecycle-after-await': ['error'],
            'vue/html-closing-bracket-newline': ['off'],
            'vue/multiline-html-element-content-newline': ['off'],
            'vue/html-self-closing': ['off'],
            'vue/no-v-html': ['off'],
            'vue/singleline-html-element-content-newline': ['off'],
            'vue/attributes-order': ['off'],
            'vue/max-attributes-per-line': ['off'],
            'vue/html-closing-bracket-spacing': ['off'],

            // Vue - Script
            'vue/script-indent': ['error', 4, { baseIndent: 1, switchCase: 1 }],
            'vue/component-api-style': ['error'],
            'vue/component-name-in-template-casing': ['error'],
            'vue/define-emits-declaration': ['error'],
            'vue/define-props-declaration': ['error'],
            'vue/enforce-style-attribute': ['error', { allow: ['plain'] }],
            'vue/no-unused-emit-declarations': ['error'],
            'vue/no-unused-properties': ['error'],
            'vue/prefer-use-template-ref': ['error'],
            'vue/require-emit-validator': ['error'],
            'vue/multi-word-component-names': ['off'],
            'vue/require-default-prop': ['off'],
            'vue/no-mutating-props': ['error', { shallowOnly: true }],

            // TypeScript
            '@typescript-eslint/no-unused-vars': ['error', {
                args: 'all',
                argsIgnorePattern: '_|__|___|emit',
                caughtErrors: 'all',
                caughtErrorsIgnorePattern: '_|__|___|emit',
                destructuredArrayIgnorePattern: '_|__|___|emit',
                varsIgnorePattern: '_|__|___|emit',
                ignoreRestSiblings: true,
            }],
            '@typescript-eslint/no-dynamic-delete': ['off'],
            '@typescript-eslint/no-invalid-void-type': ['off'],

            // Stylistic (using @stylistic prefix for Nuxt 4)
            '@stylistic/indent': ['error', 4],
            '@stylistic/indent-binary-ops': ['error', 4],
            '@stylistic/linebreak-style': ['error', 'unix'],
            '@stylistic/quotes': ['error', 'single'],
            '@stylistic/brace-style': ['off'],
            '@stylistic/arrow-spacing': ['error'],
            '@stylistic/arrow-parens': ['off'],
            '@stylistic/operator-linebreak': ['off'],
            '@stylistic/comma-spacing': ['error'],
            '@stylistic/block-spacing': ['error'],
            '@stylistic/rest-spread-spacing': ['error', 'never'],
            '@stylistic/array-bracket-spacing': ['off'],
            '@stylistic/spaced-comment': ['error', 'always'],
            '@stylistic/space-before-blocks': ['error', 'always'],
            '@stylistic/keyword-spacing': ['error', { before: true, after: true }],
            '@stylistic/semi': ['error', 'never'],
            '@stylistic/comma-dangle': ['error', 'always-multiline'],
            '@stylistic/no-trailing-spaces': ['off'],
            '@stylistic/no-multi-spaces': ['off'],
            '@stylistic/key-spacing': ['off'],
            '@stylistic/space-before-function-paren': ['off'],
            '@stylistic/padded-blocks': ['off'],

            // General
            'eqeqeq': ['error'],
            'no-import-assign': ['off'],
            'no-useless-catch': ['off'],
            'require-await': ['error'],
            'no-var': ['error'],
            'prefer-const': ['error'],
            'prefer-template': ['error'],
            'no-lonely-if': ['error'],
            'no-empty-function': ['error'],
            'capitalized-comments': ['error'],
            'camelcase': ['error', { properties: 'never' }],
            'no-useless-escape': ['off'],
            'no-undef': ['off'],

            // Nuxt specific
            'nuxt/nuxt-config-keys-order': 'off',
        },
    },
    {
        files: ['**/*.vue'],
        rules: {
            '@stylistic/indent': 'off',
        },
    },
)
