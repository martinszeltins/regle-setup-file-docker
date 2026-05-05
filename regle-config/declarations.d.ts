declare module '#app' {
    type HeaderAlign = 'left' | 'right'

    interface HeaderConfig {
        title?: boolean
        align?: HeaderAlign
        search?: boolean
    }

    interface NuxtApp {
        $localePath: (route: keyof RouteNamedMapI18n | string, locale?: Locale) => string
    }

    interface PageMeta {
        heading?: string
        subHeading?: string
        headerComponent?: 'SingleShipmentHeading' | 'ShipmentListTableFilters'
        headerConfig?: HeaderConfig
    }
}
