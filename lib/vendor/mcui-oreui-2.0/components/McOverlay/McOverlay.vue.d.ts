import { McOverlayLocation } from '../../framework/overlay';

declare function updatePosition(): void;
declare function close(): void;
declare function toggle(event?: Event): void;
declare function openFrom(source?: Event | HTMLElement): void;
declare function closeWithoutRestore(): void;
declare function __VLS_template(): {
    activator?(_: {
        props: {
            'aria-expanded': string;
            'aria-haspopup': string;
            onClick: typeof toggle;
        };
        isActive: boolean;
        toggle: typeof toggle;
        open: typeof openFrom;
    }): any;
    default?(_: {
        close: typeof close;
        updateLocation: typeof updatePosition;
    }): any;
};
declare const __VLS_component: import('vue').DefineComponent<import('vue').ExtractPropTypes<__VLS_WithDefaults<__VLS_TypePropsToRuntimeProps<{
    modelValue?: boolean;
    teleport?: string | HTMLElement | false;
    locationStrategy?: "static" | "connected";
    location?: McOverlayLocation;
    offset?: number | [number, number];
    boundaryPadding?: number;
    matchWidth?: boolean;
    scrollStrategy?: "block" | "close" | "reposition" | "none";
    focusStrategy?: "trap" | "restore" | "none";
    closeOnOverlay?: boolean;
    closeOnEscape?: boolean;
    persistent?: boolean;
    scrim?: boolean | string;
    transition?: string;
}>, {
    modelValue: boolean;
    teleport: string;
    locationStrategy: string;
    location: string;
    offset: number;
    boundaryPadding: number;
    matchWidth: boolean;
    scrollStrategy: string;
    focusStrategy: string;
    closeOnOverlay: boolean;
    closeOnEscape: boolean;
    persistent: boolean;
    scrim: boolean;
    transition: string;
}>>, {
    content: import('vue').Ref<HTMLElement | null, HTMLElement | null>;
    activator: import('vue').Ref<HTMLElement | null, HTMLElement | null>;
    updatePosition: typeof updatePosition;
    close: typeof close;
    closeWithoutRestore: typeof closeWithoutRestore;
    open: typeof openFrom;
    toggle: typeof toggle;
}, {}, {}, {}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, {
    "update:modelValue": (value: boolean) => void;
    open: () => void;
    close: () => void;
    afterEnter: () => void;
}, string, import('vue').PublicProps, Readonly<import('vue').ExtractPropTypes<__VLS_WithDefaults<__VLS_TypePropsToRuntimeProps<{
    modelValue?: boolean;
    teleport?: string | HTMLElement | false;
    locationStrategy?: "static" | "connected";
    location?: McOverlayLocation;
    offset?: number | [number, number];
    boundaryPadding?: number;
    matchWidth?: boolean;
    scrollStrategy?: "block" | "close" | "reposition" | "none";
    focusStrategy?: "trap" | "restore" | "none";
    closeOnOverlay?: boolean;
    closeOnEscape?: boolean;
    persistent?: boolean;
    scrim?: boolean | string;
    transition?: string;
}>, {
    modelValue: boolean;
    teleport: string;
    locationStrategy: string;
    location: string;
    offset: number;
    boundaryPadding: number;
    matchWidth: boolean;
    scrollStrategy: string;
    focusStrategy: string;
    closeOnOverlay: boolean;
    closeOnEscape: boolean;
    persistent: boolean;
    scrim: boolean;
    transition: string;
}>>> & Readonly<{
    onOpen?: (() => any) | undefined;
    onClose?: (() => any) | undefined;
    "onUpdate:modelValue"?: ((value: boolean) => any) | undefined;
    onAfterEnter?: (() => any) | undefined;
}>, {
    scrim: boolean | string;
    transition: string;
    modelValue: boolean;
    teleport: string | HTMLElement | false;
    locationStrategy: "static" | "connected";
    location: McOverlayLocation;
    offset: number | [number, number];
    boundaryPadding: number;
    matchWidth: boolean;
    scrollStrategy: "block" | "close" | "reposition" | "none";
    focusStrategy: "trap" | "restore" | "none";
    closeOnOverlay: boolean;
    closeOnEscape: boolean;
    persistent: boolean;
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
