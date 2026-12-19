
export type McTabValue = string | number;
export interface McTabItem {
    label: string;
    value: McTabValue;
    disabled?: boolean;
}
declare function __VLS_template(): {
    default?(_: {
        active: McTabValue;
        item: McTabItem;
    }): any;
};
declare const __VLS_component: import('vue').DefineComponent<import('vue').ExtractPropTypes<__VLS_WithDefaults<__VLS_TypePropsToRuntimeProps<{
    modelValue?: McTabValue;
    items?: McTabItem[];
    direction?: "horizontal" | "vertical";
    activation?: "automatic" | "manual";
}>, {
    modelValue: string;
    items: () => never[];
    direction: string;
    activation: string;
}>>, {}, {}, {}, {}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, {
    "update:modelValue": (value: McTabValue) => void;
    change: (value: McTabValue) => void;
}, string, import('vue').PublicProps, Readonly<import('vue').ExtractPropTypes<__VLS_WithDefaults<__VLS_TypePropsToRuntimeProps<{
    modelValue?: McTabValue;
    items?: McTabItem[];
    direction?: "horizontal" | "vertical";
    activation?: "automatic" | "manual";
}>, {
    modelValue: string;
    items: () => never[];
    direction: string;
    activation: string;
}>>> & Readonly<{
    onChange?: ((value: McTabValue) => any) | undefined;
    "onUpdate:modelValue"?: ((value: McTabValue) => any) | undefined;
}>, {
    modelValue: McTabValue;
    items: McTabItem[];
    direction: "horizontal" | "vertical";
    activation: "automatic" | "manual";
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
