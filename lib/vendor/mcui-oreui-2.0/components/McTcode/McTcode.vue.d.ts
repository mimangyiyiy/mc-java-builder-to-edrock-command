import { McFormatCodeEdition } from '../../utils/formatCodes';

declare const _default: import('vue').DefineComponent<import('vue').ExtractPropTypes<__VLS_WithDefaults<__VLS_TypePropsToRuntimeProps<{
    /** 直接传入带 Minecraft § 格式化代码的文本；未传时读取默认插槽文本 */
    text?: string;
    /** 格式化代码版本；默认按 Java 样式解析 §m/§n */
    edition?: McFormatCodeEdition;
    /** 渲染标签 */
    as?: string;
}>, {
    text: undefined;
    edition: string;
    as: string;
}>>, {}, {}, {}, {}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, {}, string, import('vue').PublicProps, Readonly<import('vue').ExtractPropTypes<__VLS_WithDefaults<__VLS_TypePropsToRuntimeProps<{
    /** 直接传入带 Minecraft § 格式化代码的文本；未传时读取默认插槽文本 */
    text?: string;
    /** 格式化代码版本；默认按 Java 样式解析 §m/§n */
    edition?: McFormatCodeEdition;
    /** 渲染标签 */
    as?: string;
}>, {
    text: undefined;
    edition: string;
    as: string;
}>>> & Readonly<{}>, {
    text: string;
    edition: McFormatCodeEdition;
    as: string;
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
