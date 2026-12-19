
export type McStepperValue = string | number;
export interface McStepperItem {
    title: string;
    value: McStepperValue;
    optional?: boolean;
    editable?: boolean;
    disabled?: boolean;
}
declare function next(): void;
declare function previous(): void;
declare function __VLS_template(): {
    default?(_: {
        item: McStepperItem;
        index: number;
    }): any;
    actions?(_: {
        item: McStepperItem | undefined;
        index: number;
        next: typeof next;
        previous: typeof previous;
    }): any;
};
declare const __VLS_component: import('vue').DefineComponent<import('vue').ExtractPropTypes<__VLS_WithDefaults<__VLS_TypePropsToRuntimeProps<{
    items: McStepperItem[];
    modelValue?: McStepperValue;
    linear?: boolean;
}>, {
    modelValue: string;
    linear: boolean;
}>>, {}, {}, {}, {}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, {
    "update:modelValue": (value: McStepperValue) => void;
    change: (value: McStepperValue) => void;
}, string, import('vue').PublicProps, Readonly<import('vue').ExtractPropTypes<__VLS_WithDefaults<__VLS_TypePropsToRuntimeProps<{
    items: McStepperItem[];
    modelValue?: McStepperValue;
    linear?: boolean;
}>, {
    modelValue: string;
    linear: boolean;
}>>> & Readonly<{
    onChange?: ((value: McStepperValue) => any) | undefined;
    "onUpdate:modelValue"?: ((value: McStepperValue) => any) | undefined;
}>, {
    modelValue: McStepperValue;
    linear: boolean;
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
