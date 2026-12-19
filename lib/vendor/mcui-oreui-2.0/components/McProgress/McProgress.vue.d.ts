
export type McProgressVariant = 'normal' | 'success' | 'error';
declare const _default: import('vue').DefineComponent<import('vue').ExtractPropTypes<__VLS_WithDefaults<__VLS_TypePropsToRuntimeProps<{
    /** 当前进度值 */
    value?: number;
    /** 最大值 */
    max?: number;
    /** 左侧说明文本 */
    label?: string;
    /** 是否显示百分比 */
    showValue?: boolean;
    /** 不确定进度 */
    indeterminate?: boolean;
    /** 语义状态 */
    variant?: McProgressVariant;
    /** 自定义进度条颜色，设置后 variant 颜色失效 */
    color?: string;
}>, {
    value: number;
    max: number;
    showValue: boolean;
    indeterminate: boolean;
    variant: string;
}>>, {}, {}, {}, {}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, {}, string, import('vue').PublicProps, Readonly<import('vue').ExtractPropTypes<__VLS_WithDefaults<__VLS_TypePropsToRuntimeProps<{
    /** 当前进度值 */
    value?: number;
    /** 最大值 */
    max?: number;
    /** 左侧说明文本 */
    label?: string;
    /** 是否显示百分比 */
    showValue?: boolean;
    /** 不确定进度 */
    indeterminate?: boolean;
    /** 语义状态 */
    variant?: McProgressVariant;
    /** 自定义进度条颜色，设置后 variant 颜色失效 */
    color?: string;
}>, {
    value: number;
    max: number;
    showValue: boolean;
    indeterminate: boolean;
    variant: string;
}>>> & Readonly<{}>, {
    variant: McProgressVariant;
    value: number;
    max: number;
    indeterminate: boolean;
    showValue: boolean;
}, {}, {}, {}, string, import('vue').ComponentProvideOptions, true, {}, any>;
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
