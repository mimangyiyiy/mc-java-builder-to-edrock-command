import { McRule } from '../../framework/form';
import { McValidateOn } from '../../framework/types';

declare const _default: import('vue').DefineComponent<import('vue').ExtractPropTypes<__VLS_WithDefaults<__VLS_TypePropsToRuntimeProps<{
    modelValue?: number;
    min?: number;
    max?: number;
    step?: number;
    disabled?: boolean;
    readonly?: boolean;
    required?: boolean;
    vertical?: boolean;
    label?: string;
    description?: string;
    showValue?: boolean;
    color?: string;
    hint?: string;
    errorMessages?: string | string[];
    validateOn?: McValidateOn;
    rules?: McRule<number>[];
    id?: string;
}>, {
    modelValue: number;
    min: number;
    max: number;
    step: number;
    disabled: boolean;
    readonly: boolean;
    required: boolean;
    vertical: boolean;
    showValue: boolean;
    rules: () => never[];
}>>, {
    id: string;
    errorMessages: import('vue').ComputedRef<string[]>;
    errorMessage: import('vue').ComputedRef<string>;
    valid: import('vue').ComputedRef<boolean | null>;
    validating: import('vue').Ref<boolean, boolean>;
    dirty: import('vue').Ref<boolean, boolean>;
    validate: () => Promise<boolean>;
    reset: () => void;
    resetValidation: () => void;
    onInput: () => void;
    onBlur: () => void;
}, {}, {}, {}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, {
    "update:modelValue": (value: number) => void;
    change: (value: number) => void;
}, string, import('vue').PublicProps, Readonly<import('vue').ExtractPropTypes<__VLS_WithDefaults<__VLS_TypePropsToRuntimeProps<{
    modelValue?: number;
    min?: number;
    max?: number;
    step?: number;
    disabled?: boolean;
    readonly?: boolean;
    required?: boolean;
    vertical?: boolean;
    label?: string;
    description?: string;
    showValue?: boolean;
    color?: string;
    hint?: string;
    errorMessages?: string | string[];
    validateOn?: McValidateOn;
    rules?: McRule<number>[];
    id?: string;
}>, {
    modelValue: number;
    min: number;
    max: number;
    step: number;
    disabled: boolean;
    readonly: boolean;
    required: boolean;
    vertical: boolean;
    showValue: boolean;
    rules: () => never[];
}>>> & Readonly<{
    onChange?: ((value: number) => any) | undefined;
    "onUpdate:modelValue"?: ((value: number) => any) | undefined;
}>, {
    required: boolean;
    disabled: boolean;
    max: number;
    modelValue: number;
    step: number;
    vertical: boolean;
    readonly: boolean;
    rules: McRule<number>[];
    min: number;
    showValue: boolean;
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
