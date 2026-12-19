
declare const _default: import('vue').DefineComponent<import('vue').ExtractPropTypes<__VLS_WithDefaults<__VLS_TypePropsToRuntimeProps<{
    /** 图标名称：mc-xxx / mc-key-xxx / mc-x-xxx */
    name?: string;
    /** 自定义 SVG 路径 d 属性值，传入后将像素化渲染 */
    path?: string;
    /** SVG viewBox，配合 path 使用，默认 "0 0 24 24" */
    viewBox?: string;
    /** 图标尺寸：数字按 px；字符串可传 24px / 2em 等 */
    size?: number | string;
    /** 图标颜色（像素化和普通图标均支持） */
    color?: string;
    /** 像素化光栅化分辨率，默认 24（24×24 像素） */
    pixelSize?: number;
}>, {
    viewBox: string;
    size: number;
    pixelSize: number;
}>>, {}, {}, {}, {}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, {}, string, import('vue').PublicProps, Readonly<import('vue').ExtractPropTypes<__VLS_WithDefaults<__VLS_TypePropsToRuntimeProps<{
    /** 图标名称：mc-xxx / mc-key-xxx / mc-x-xxx */
    name?: string;
    /** 自定义 SVG 路径 d 属性值，传入后将像素化渲染 */
    path?: string;
    /** SVG viewBox，配合 path 使用，默认 "0 0 24 24" */
    viewBox?: string;
    /** 图标尺寸：数字按 px；字符串可传 24px / 2em 等 */
    size?: number | string;
    /** 图标颜色（像素化和普通图标均支持） */
    color?: string;
    /** 像素化光栅化分辨率，默认 24（24×24 像素） */
    pixelSize?: number;
}>, {
    viewBox: string;
    size: number;
    pixelSize: number;
}>>> & Readonly<{}>, {
    size: number | string;
    viewBox: string;
    pixelSize: number;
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
