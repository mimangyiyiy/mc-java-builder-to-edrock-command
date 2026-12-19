
declare function __VLS_template(): {
    default?(_: {
        item: unknown;
        index: number;
    }): any;
};
declare const __VLS_component: import('vue').DefineComponent<import('vue').ExtractPropTypes<__VLS_WithDefaults<__VLS_TypePropsToRuntimeProps<{
    items: unknown[];
    itemHeight: number;
    height: number | string;
    overscan?: number;
    itemKey?: string | ((item: unknown, index: number) => unknown);
}>, {
    overscan: number;
    itemKey: string;
}>>, {
    start: import('vue').ComputedRef<number>;
    end: import('vue').ComputedRef<number>;
    scrollTop: import('vue').Ref<number, number>;
}, {}, {}, {}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, {}, string, import('vue').PublicProps, Readonly<import('vue').ExtractPropTypes<__VLS_WithDefaults<__VLS_TypePropsToRuntimeProps<{
    items: unknown[];
    itemHeight: number;
    height: number | string;
    overscan?: number;
    itemKey?: string | ((item: unknown, index: number) => unknown);
}>, {
    overscan: number;
    itemKey: string;
}>>> & Readonly<{}>, {
    itemKey: string | ((item: unknown, index: number) => unknown);
    overscan: number;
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
