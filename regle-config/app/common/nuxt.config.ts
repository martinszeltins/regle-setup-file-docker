/// <reference types="../../.nuxt/nuxt.node.d.ts" />

import { defineNuxtConfig } from 'nuxt/config'

export default defineNuxtConfig({
    telemetry: false,

    modules: [
        '@vueuse/nuxt',
        '@nuxt/ui',
        '@nuxt/image',
        '@nuxt/fonts',
        '@nuxt/eslint',
        '@nuxtjs/i18n',
        '@pinia/nuxt',
        'pinia-plugin-persistedstate/nuxt',
        '@regle/nuxt',
    ],

    regle: {
        setupFile: '~/common/config/nuxt/regle.nuxt.config.ts',
    },

    eslint: {
        config: {
            stylistic: true,
        },
    },

    components: [
        {
            path: '~/common/components',
            pathPrefix: false,
        },
    ],

    imports: {
        dirs: [
            './components/**/*.ts',
            './config/**/*.ts',
            './listeners/**/*.ts',
            './stores/**/*.ts',
            './types/**/*.ts',
            './plugins/**/*.ts',
            './shared/types/**/*.ts',
        ],

        presets: [
            {
                from: '@regle/core',
                imports: ['RegleExternalErrorTree', 'RegleRoot', 'RegleFieldStatus'],
                type: true,
            },
        ],
    },

    typescript: {
        typeCheck: false,
        strict: false,
    },

    experimental: {
        asyncContext: true,
        typedPages: true,
        scanPageMeta: true,
    },

    devtools: {
        enabled: true,
    },

    vite: {
        optimizeDeps: {
            include: [
                '@regle/rules',
                '@regle/core',
            ],
        },
    },

    compatibilityDate: '2026-02-02',
})
