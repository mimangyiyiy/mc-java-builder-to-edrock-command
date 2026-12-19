import { McValidateOn } from '../../framework/types';

declare function validate(): Promise<{
    valid: boolean;
    errors: string[];
}>;
declare function reset(): void;
declare function resetValidation(): void;
declare function __VLS_template(): {
    default?(_: {
        valid: boolean;
        validating: boolean;
        dirty: boolean;
        errors: string[];
        validate: typeof validate;
        reset: typeof reset;
        resetValidation: typeof resetValidation;
    }): any;
};
declare const __VLS_component: import('vue').DefineComponent<import('vue').ExtractPropTypes<__VLS_WithDefaults<__VLS_TypePropsToRuntimeProps<{
    modelValue?: boolean;
    validateOn?: McValidateOn;
    fastFail?: boolean;
    disabled?: boolean;
}>, {
    modelValue: boolean;
    validateOn: string;
    fastFail: boolean;
    disabled: boolean;
}>>, {
    validate: typeof validate;
    reset: typeof reset;
    resetValidation: typeof resetValidation;
    valid: import('vue').ComputedRef<boolean>;
    validating: import('vue').ComputedRef<boolean>;
    dirty: import('vue').ComputedRef<boolean>;
    errors: import('vue').ComputedRef<string[]>;
}, {}, {}, {}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, {
    submit: (result: {
        valid: boolean;
        errors: string[];
    }) => void;
    "update:modelValue": (value: boolean) => void;
    "update:validating": (value: boolean) => void;
    "update:dirty": (value: boolean) => void;
}, string, import('vue').PublicProps, Readonly<import('vue').ExtractPropTypes<__VLS_WithDefaults<__VLS_TypePropsToRuntimeProps<{
    modelValue?: boolean;
    validateOn?: McValidateOn;
    fastFail?: boolean;
    disabled?: boolean;
}>, {
    modelValue: boolean;
    validateOn: string;
    fastFail: boolean;
    disabled: boolean;
}>>> & Readonly<{
    onSubmit?: ((result: {
        valid: boolean;
        errors: string[];
    }) => any) | undefined;
    "onUpdate:modelValue"?: ((value: boolean) => any) | undefined;
    "onUpdate:validating"?: ((value: boolean) => any) | undefined;
    "onUpdate:dirty"?: ((value: boolean) => any) | undefined;
}>, {
    disabled: boolean;
    modelValue: boolean;
    validateOn: McValidateOn;
    fastFail: boolean;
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
