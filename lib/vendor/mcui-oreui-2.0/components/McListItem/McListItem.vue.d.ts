import { McListItemProps, McListValue } from '../_shared/listTypes';

declare function __VLS_template(): Readonly<{
    left?: (props: {
        item: McListItemProps;
    }) => unknown;
    right?: (props: {
        item: McListItemProps;
    }) => unknown;
}> & {
    left?: (props: {
        item: McListItemProps;
    }) => unknown;
    right?: (props: {
        item: McListItemProps;
    }) => unknown;
};
declare const __VLS_component: import('vue').DefineComponent<import('vue').ExtractPropTypes<__VLS_WithDefaults<__VLS_TypePropsToRuntimeProps<{
    label: string;
    value: McListValue;
    disabled?: boolean;
    /** 是否显示鼠标悬浮、按下、焦点等点击响应样式，默认 true */
    interactive?: boolean;
    /** 左侧图标名称 */
    icon?: string;
    /** 右侧图标名称 */
    iconRight?: string;
    /** 该项的副标题说明 */
    subtitle?: string;
}>, {
    disabled: boolean;
    interactive: boolean;
}>>, {}, {}, {}, {}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, {}, string, import('vue').PublicProps, Readonly<import('vue').ExtractPropTypes<__VLS_WithDefaults<__VLS_TypePropsToRuntimeProps<{
    label: string;
    value: McListValue;
    disabled?: boolean;
    /** 是否显示鼠标悬浮、按下、焦点等点击响应样式，默认 true */
    interactive?: boolean;
    /** 左侧图标名称 */
    icon?: string;
    /** 右侧图标名称 */
    iconRight?: string;
    /** 该项的副标题说明 */
    subtitle?: string;
}>, {
    disabled: boolean;
    interactive: boolean;
}>>> & Readonly<{}>, {
    disabled: boolean;
    interactive: boolean;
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
