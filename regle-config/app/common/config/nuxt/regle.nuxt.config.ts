import { defineRegleConfig } from '@regle/core'
import { defineRegleNuxtPlugin } from '@regle/nuxt/setup'

export default defineRegleNuxtPlugin(() => {
    return defineRegleConfig({
        shortcuts: {
            fields: {
                $isRequired: (field) => !!field.$rules.required?.$active,
            },
        },
    })
})
