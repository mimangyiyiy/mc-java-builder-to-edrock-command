import { McOverlayLocation } from '../../framework/overlay';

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
    default?(_: {}): any;
};
declare const __VLS_component: import('vue').DefineComponent<import('vue').ExtractPropTypes<__VLS_WithDefaults<__VLS_TypePropsToRuntimeProps<{
    modelValue?: boolean;
    teleport?: string | HTMLElement | false;
    closeOnContentClick?: boolean;
    location?: McOverlayLocation;
    offset?: number | [number, number];
    minWidth?: number | string;
}>, {
    modelValue: boolean;
    teleport: string;
    closeOnContentClick: boolean;
    location: string;
    offset: number;
    minWidth: number;
}>>, {}, {}, {}, {}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, {
    "update:modelValue": (value: boolean) => void;
}, string, import('vue').PublicProps, Readonly<import('vue').ExtractPropTypes<__VLS_WithDefaults<__VLS_TypePropsToRuntimeProps<{
    modelValue?: boolean;
    teleport?: string | HTMLElement | false;
    closeOnContentClick?: boolean;
    location?: McOverlayLocation;
    offset?: number | [number, number];
    minWidth?: number | string;
}>, {
    modelValue: boolean;
    teleport: string;
    closeOnContentClick: boolean;
    location: string;
    offset: number;
    minWidth: number;
}>>> & Readonly<{
    "onUpdate:modelValue"?: ((value: boolean) => any) | undefined;
}>, {
    modelValue: boolean;
    teleport: string | HTMLElement | false;
    location: McOverlayLocation;
    offset: number | [number, number];
    closeOnContentClick: boolean;
    minWidth: number | string;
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
