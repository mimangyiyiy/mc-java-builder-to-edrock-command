
type Pose = 'idle' | 'walk' | 'none';
declare const _default: import('vue').DefineComponent<import('vue').ExtractPropTypes<__VLS_WithDefaults<__VLS_TypePropsToRuntimeProps<{
    /** 皮肤图（URL / dataURL / blob URL）。支持 64×32、64×64、128×128 */
    skin: string;
    /** 是否使用 Slim 体型（Alex，3px 手臂） */
    slim?: boolean;
    /** 单位皮肤像素 = 多少 CSS 像素（影响整体大小），默认 6 */
    scale?: number;
    /** 是否显示第二层（帽子 / 夹克 / 袖子 / 裤腿） */
    showSecondLayer?: boolean;
    /** 姿势：idle 微浮动；walk 行走摆臂腿；none 静止 */
    pose?: Pose;
    /** 是否自动绕 Y 轴旋转 */
    autoRotate?: boolean;
    /** 视角俯仰角（度），>0 从上看 */
    pitch?: number;
    /** 初始 Y 旋转角（度） */
    yaw?: number;
    /** 是否允许拖拽旋转 */
    interactive?: boolean;
    /** 背景颜色（容器） */
    background?: string;
}>, {
    slim: boolean;
    scale: number;
    showSecondLayer: boolean;
    pose: string;
    autoRotate: boolean;
    pitch: number;
    yaw: number;
    interactive: boolean;
    background: string;
}>>, {}, {}, {}, {}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, {
    load: (meta: {
        width: number;
        height: number;
        legacy: boolean;
    }) => void;
    error: (err: string | Event) => void;
}, string, import('vue').PublicProps, Readonly<import('vue').ExtractPropTypes<__VLS_WithDefaults<__VLS_TypePropsToRuntimeProps<{
    /** 皮肤图（URL / dataURL / blob URL）。支持 64×32、64×64、128×128 */
    skin: string;
    /** 是否使用 Slim 体型（Alex，3px 手臂） */
    slim?: boolean;
    /** 单位皮肤像素 = 多少 CSS 像素（影响整体大小），默认 6 */
    scale?: number;
    /** 是否显示第二层（帽子 / 夹克 / 袖子 / 裤腿） */
    showSecondLayer?: boolean;
    /** 姿势：idle 微浮动；walk 行走摆臂腿；none 静止 */
    pose?: Pose;
    /** 是否自动绕 Y 轴旋转 */
    autoRotate?: boolean;
    /** 视角俯仰角（度），>0 从上看 */
    pitch?: number;
    /** 初始 Y 旋转角（度） */
    yaw?: number;
    /** 是否允许拖拽旋转 */
    interactive?: boolean;
    /** 背景颜色（容器） */
    background?: string;
}>, {
    slim: boolean;
    scale: number;
    showSecondLayer: boolean;
    pose: string;
    autoRotate: boolean;
    pitch: number;
    yaw: number;
    interactive: boolean;
    background: string;
}>>> & Readonly<{
    onError?: ((err: string | Event) => any) | undefined;
    onLoad?: ((meta: {
        width: number;
        height: number;
        legacy: boolean;
    }) => any) | undefined;
}>, {
    background: string;
    interactive: boolean;
    slim: boolean;
    scale: number;
    showSecondLayer: boolean;
    pose: Pose;
    autoRotate: boolean;
    pitch: number;
    yaw: number;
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
