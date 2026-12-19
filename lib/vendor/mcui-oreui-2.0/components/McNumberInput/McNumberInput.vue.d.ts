import { McRule } from '../../framework/form';
import { McValidateOn } from '../../framework/types';

declare function commit(): void;
declare const _default: import('vue').DefineComponent<import('vue').ExtractPropTypes<__VLS_WithDefaults<__VLS_TypePropsToRuntimeProps<{
    modelValue?: number | null;
    min?: number;
    max?: number;
    step?: number;
    disabled?: boolean;
    readonly?: boolean;
    required?: boolean;
    label?: string;
    hint?: string;
    description?: string;
    id?: string;
    placeholder?: string;
    rules?: McRule<number | null>[];
    errorMessages?: string | string[];
    validateOn?: McValidateOn;
}>, {
    modelValue: null;
    min: number;
    max: number;
    step: number;
    disabled: boolean;
    readonly: boolean;
    required: boolean;
    rules: () => never[];
}>>, {
    commit: typeof commit;
    increment: () => void;
    decrement: () => void;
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
    "update:modelValue": (value: number | null) => void;
    change: (value: number | null) => void;
}, string, import('vue').PublicProps, Readonly<import('vue').ExtractPropTypes<__VLS_WithDefaults<__VLS_TypePropsToRuntimeProps<{
    modelValue?: number | null;
    min?: number;
    max?: number;
    step?: number;
    disabled?: boolean;
    readonly?: boolean;
    required?: boolean;
    label?: string;
    hint?: string;
    description?: string;
    id?: string;
    placeholder?: string;
    rules?: McRule<number | null>[];
    errorMessages?: string | string[];
    validateOn?: McValidateOn;
}>, {
    modelValue: null;
    min: number;
    max: number;
    step: number;
    disabled: boolean;
    readonly: boolean;
    required: boolean;
    rules: () => never[];
}>>> & Readonly<{
    onChange?: ((value: number | null) => any) | undefined;
    "onUpdate:modelValue"?: ((value: number | null) => any) | undefined;
}>, {
    required: boolean;
    disabled: boolean;
    max: number;
    modelValue: number | null;
    step: number;
    readonly: boolean;
    rules: McRule<number | null>[];
    min: number;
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
