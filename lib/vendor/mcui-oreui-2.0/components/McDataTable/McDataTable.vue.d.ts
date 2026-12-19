
export interface McDataTableHeader {
    title: string;
    key: string;
    sortable?: boolean;
    align?: 'start' | 'center' | 'end';
    width?: number | string;
}
export interface McDataTableSort {
    key: string;
    order: 'asc' | 'desc';
}
export interface McDataTableOptions {
    page: number;
    itemsPerPage: number;
    sortBy: McDataTableSort[];
    search: string;
}
export type McDataTableItem = Record<string, unknown>;
export type McDataTableLoadingHeight = number | `${number}px` | `${number}l` | `${number}L`;
declare function __VLS_template(): {
    loading?(_: {}): any;
    "no-data"?(_: {}): any;
};
declare const __VLS_component: import('vue').DefineComponent<import('vue').ExtractPropTypes<__VLS_WithDefaults<__VLS_TypePropsToRuntimeProps<{
    headers: McDataTableHeader[];
    items: McDataTableItem[];
    options?: McDataTableOptions;
    itemKey?: string | ((item: McDataTableItem) => unknown);
    itemsPerPageOptions?: number[];
    mode?: "client" | "server";
    itemsLength?: number;
    loading?: boolean;
    loadingHeight?: McDataTableLoadingHeight;
    loadingAutoHeight?: boolean;
    noDataText?: string;
    showSelect?: boolean;
    modelValue?: unknown[];
    multiSort?: boolean;
}>, {
    options: () => {
        page: number;
        itemsPerPage: number;
        sortBy: never[];
        search: string;
    };
    itemKey: string;
    itemsPerPageOptions: () => number[];
    mode: string;
    itemsLength: number;
    loading: boolean;
    loadingAutoHeight: boolean;
    showSelect: boolean;
    modelValue: () => never[];
    multiSort: boolean;
}>>, {}, {}, {}, {}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, {
    "update:options": (value: McDataTableOptions) => void;
    "update:modelValue": (value: unknown[]) => void;
    change: (value: unknown[]) => void;
}, string, import('vue').PublicProps, Readonly<import('vue').ExtractPropTypes<__VLS_WithDefaults<__VLS_TypePropsToRuntimeProps<{
    headers: McDataTableHeader[];
    items: McDataTableItem[];
    options?: McDataTableOptions;
    itemKey?: string | ((item: McDataTableItem) => unknown);
    itemsPerPageOptions?: number[];
    mode?: "client" | "server";
    itemsLength?: number;
    loading?: boolean;
    loadingHeight?: McDataTableLoadingHeight;
    loadingAutoHeight?: boolean;
    noDataText?: string;
    showSelect?: boolean;
    modelValue?: unknown[];
    multiSort?: boolean;
}>, {
    options: () => {
        page: number;
        itemsPerPage: number;
        sortBy: never[];
        search: string;
    };
    itemKey: string;
    itemsPerPageOptions: () => number[];
    mode: string;
    itemsLength: number;
    loading: boolean;
    loadingAutoHeight: boolean;
    showSelect: boolean;
    modelValue: () => never[];
    multiSort: boolean;
}>>> & Readonly<{
    onChange?: ((value: unknown[]) => any) | undefined;
    "onUpdate:modelValue"?: ((value: unknown[]) => any) | undefined;
    "onUpdate:options"?: ((value: McDataTableOptions) => any) | undefined;
}>, {
    loading: boolean;
    mode: "client" | "server";
    modelValue: unknown[];
    options: McDataTableOptions;
    itemKey: string | ((item: McDataTableItem) => unknown);
    itemsPerPageOptions: number[];
    itemsLength: number;
    loadingAutoHeight: boolean;
    showSelect: boolean;
    multiSort: boolean;
}, {}, {}, {}, string, import('vue').ComponentProvideOptions, true, {}, any>;
declare const _default: __VLS_WithTemplateSlots<typeof __VLS_component, ReturnType<typeof __VLS_template>>;
export default _default;
type __VLS_NonUndefinedable<T> = T extends undefined ? never : T;
type __VLS_TypePropsToRuntimeProps<T> = {
    [K in keyof T]-?: {} extends Pick<T, K> ? {
        type: import('vue').PropType<__VLS_NonUndefinedable<T[K]>>;
    } : {
        type: import('vue').PropType<T[K]>;
        required: true;
    };
};
type __VLS_WithDefaults<P, D> = {
    [K in keyof Pick<P, keyof P>]: K extends keyof D ? __VLS_Prettify<P[K] & {
        default: D[K];
    }> : P[K];
};
type __VLS_Prettify<T> = {
    [K in keyof T]: T[K];
} & {};
type __VLS_WithTemplateSlots<T, S> = T & {
    new (): {
        $slots: S;
    };
};
