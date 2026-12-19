
export type McTabValue = string | number;
export interface McButtonTabItem {
    label: string;
    value: McTabValue;
    disabled?: boolean;
    /** 自定义背景色（如 #ff6b35），传递给内部 McButton */
    color?: string;
}
declare function __VLS_template(): {
    default?(_: {
        active: McTabValue;
    }): any;
};
declare const __VLS_component: import('vue').DefineComponent<import('vue').ExtractPropTypes<__VLS_WithDefaults<__VLS_TypePropsToRuntimeProps<{
    /** 当前激活项 v-model */
    modelValue?: McTabValue;
    /** 标签项 */
    items?: McButtonTabItem[];
    /** 左上角标题 */
    title?: string;
}>, {
    modelValue: string;
    items: () => never[];
}>>, {}, {}, {}, {}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, {
    "update:modelValue": (v: McTabValue) => void;
    change: (v: McTabValue) => void;
}, string, import('vue').PublicProps, Readonly<import('vue').ExtractPropTypes<__VLS_WithDefaults<__VLS_TypePropsToRuntimeProps<{
    /** 当前激活项 v-model */
    modelValue?: McTabValue;
    /** 标签项 */
    items?: McButtonTabItem[];
    /** 左上角标题 */
    title?: string;
}>, {
    modelValue: string;
    items: () => never[];
}>>> & Readonly<{
    onChange?: ((v: McTabValue) => any) | undefined;
    "onUpdate:modelValue"?: ((v: McTabValue) => any) | undefined;
}>, {
    modelValue: McTabValue;
    items: McButtonTabItem[];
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
