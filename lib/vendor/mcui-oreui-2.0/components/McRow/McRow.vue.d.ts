
export type McGridAlign = 'start' | 'center' | 'end' | 'baseline' | 'stretch';
export type McGridJustify = 'start' | 'center' | 'end' | 'space-around' | 'space-between' | 'space-evenly';
declare function __VLS_template(): {
    default?(_: {}): any;
};
declare const __VLS_component: import('vue').DefineComponent<import('vue').ExtractPropTypes<__VLS_WithDefaults<__VLS_TypePropsToRuntimeProps<{
    /** 渲染的 HTML 标签 */
    tag?: string;
    /** 更紧凑的 8px gutter */
    dense?: boolean;
    /** 移除列间距 */
    noGutters?: boolean;
    align?: McGridAlign;
    alignSm?: McGridAlign;
    alignMd?: McGridAlign;
    alignLg?: McGridAlign;
    alignXl?: McGridAlign;
    alignXxl?: McGridAlign;
    justify?: McGridJustify;
    justifySm?: McGridJustify;
    justifyMd?: McGridJustify;
    justifyLg?: McGridJustify;
    justifyXl?: McGridJustify;
    justifyXxl?: McGridJustify;
}>, {
    tag: string;
    dense: boolean;
    noGutters: boolean;
}>>, {}, {}, {}, {}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, {}, string, import('vue').PublicProps, Readonly<import('vue').ExtractPropTypes<__VLS_WithDefaults<__VLS_TypePropsToRuntimeProps<{
    /** 渲染的 HTML 标签 */
    tag?: string;
    /** 更紧凑的 8px gutter */
    dense?: boolean;
    /** 移除列间距 */
    noGutters?: boolean;
    align?: McGridAlign;
    alignSm?: McGridAlign;
    alignMd?: McGridAlign;
    alignLg?: McGridAlign;
    alignXl?: McGridAlign;
    alignXxl?: McGridAlign;
    justify?: McGridJustify;
    justifySm?: McGridJustify;
    justifyMd?: McGridJustify;
    justifyLg?: McGridJustify;
    justifyXl?: McGridJustify;
    justifyXxl?: McGridJustify;
}>, {
    tag: string;
    dense: boolean;
    noGutters: boolean;
}>>> & Readonly<{}>, {
    tag: string;
    dense: boolean;
    noGutters: boolean;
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
