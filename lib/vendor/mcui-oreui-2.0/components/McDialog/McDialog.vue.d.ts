
declare function __VLS_template(): {
    activator?(_: {
        props: {
            'aria-expanded': string;
            'aria-haspopup': string;
            onClick: (event?: Event) => void;
        };
        isActive: boolean;
        toggle: (event?: Event) => void;
        open: (source?: Event | HTMLElement) => void;
    }): any;
    title?(_: {}): any;
    default?(_: {
        close: () => void;
    }): any;
    actions?(_: {
        close: () => void;
    }): any;
};
declare const __VLS_component: import('vue').DefineComponent<import('vue').ExtractPropTypes<__VLS_WithDefaults<__VLS_TypePropsToRuntimeProps<{
    modelValue?: boolean;
    title?: string;
    teleport?: string | HTMLElement | false;
    closeOnOverlay?: boolean;
    closeOnEscape?: boolean;
    persistent?: boolean;
    showClose?: boolean;
    width?: number | string;
}>, {
    modelValue: boolean;
    teleport: string;
    closeOnOverlay: boolean;
    closeOnEscape: boolean;
    persistent: boolean;
    showClose: boolean;
    width: number;
}>>, {}, {}, {}, {}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, {
    "update:modelValue": (value: boolean) => void;
    close: () => void;
}, string, import('vue').PublicProps, Readonly<import('vue').ExtractPropTypes<__VLS_WithDefaults<__VLS_TypePropsToRuntimeProps<{
    modelValue?: boolean;
    title?: string;
    teleport?: string | HTMLElement | false;
    closeOnOverlay?: boolean;
    closeOnEscape?: boolean;
    persistent?: boolean;
    showClose?: boolean;
    width?: number | string;
}>, {
    modelValue: boolean;
    teleport: string;
    closeOnOverlay: boolean;
    closeOnEscape: boolean;
    persistent: boolean;
    showClose: boolean;
    width: number;
}>>> & Readonly<{
    onClose?: (() => any) | undefined;
    "onUpdate:modelValue"?: ((value: boolean) => any) | undefined;
}>, {
    width: number | string;
    modelValue: boolean;
    teleport: string | HTMLElement | false;
    closeOnOverlay: boolean;
    closeOnEscape: boolean;
    persistent: boolean;
    showClose: boolean;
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
