
export type McGridColumnValue = boolean | number | string;
export type McGridAlignSelf = 'auto' | 'start' | 'center' | 'end' | 'baseline' | 'stretch';
export type McGridOrderValue = number | string;
declare function __VLS_template(): {
    default?(_: {}): any;
};
declare const __VLS_component: import('vue').DefineComponent<import('vue').ExtractPropTypes<__VLS_WithDefaults<__VLS_TypePropsToRuntimeProps<{
    /** 渲染的 HTML 标签 */
    tag?: string;
    /** 默认断点列宽，1-12 / auto；不传时为等分列 */
    cols?: McGridColumnValue;
    sm?: McGridColumnValue;
    md?: McGridColumnValue;
    lg?: McGridColumnValue;
    xl?: McGridColumnValue;
    xxl?: McGridColumnValue;
    offset?: number | string;
    offsetSm?: number | string;
    offsetMd?: number | string;
    offsetLg?: number | string;
    offsetXl?: number | string;
    offsetXxl?: number | string;
    order?: McGridOrderValue;
    orderSm?: McGridOrderValue;
    orderMd?: McGridOrderValue;
    orderLg?: McGridOrderValue;
    orderXl?: McGridOrderValue;
    orderXxl?: McGridOrderValue;
    alignSelf?: McGridAlignSelf;
    alignSelfSm?: McGridAlignSelf;
    alignSelfMd?: McGridAlignSelf;
    alignSelfLg?: McGridAlignSelf;
    alignSelfXl?: McGridAlignSelf;
    alignSelfXxl?: McGridAlignSelf;
}>, {
    tag: string;
}>>, {}, {}, {}, {}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, {}, string, import('vue').PublicProps, Readonly<import('vue').ExtractPropTypes<__VLS_WithDefaults<__VLS_TypePropsToRuntimeProps<{
    /** 渲染的 HTML 标签 */
    tag?: string;
    /** 默认断点列宽，1-12 / auto；不传时为等分列 */
    cols?: McGridColumnValue;
    sm?: McGridColumnValue;
    md?: McGridColumnValue;
    lg?: McGridColumnValue;
    xl?: McGridColumnValue;
    xxl?: McGridColumnValue;
    offset?: number | string;
    offsetSm?: number | string;
    offsetMd?: number | string;
    offsetLg?: number | string;
    offsetXl?: number | string;
    offsetXxl?: number | string;
    order?: McGridOrderValue;
    orderSm?: McGridOrderValue;
    orderMd?: McGridOrderValue;
    orderLg?: McGridOrderValue;
    orderXl?: McGridOrderValue;
    orderXxl?: McGridOrderValue;
    alignSelf?: McGridAlignSelf;
    alignSelfSm?: McGridAlignSelf;
    alignSelfMd?: McGridAlignSelf;
    alignSelfLg?: McGridAlignSelf;
    alignSelfXl?: McGridAlignSelf;
    alignSelfXxl?: McGridAlignSelf;
}>, {
    tag: string;
}>>> & Readonly<{}>, {
    tag: string;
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
