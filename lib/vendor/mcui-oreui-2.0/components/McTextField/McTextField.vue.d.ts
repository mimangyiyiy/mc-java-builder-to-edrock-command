import { McRule } from '../../framework/form';
import { McValidateOn } from '../../framework/types';

type FilterType = 'text' | 'all' | 'number' | 'letter' | 'operator' | 'base' | 'none';
declare const _default: import('vue').DefineComponent<import('vue').ExtractPropTypes<__VLS_WithDefaults<__VLS_TypePropsToRuntimeProps<{
    modelValue?: string;
    filter?: FilterType;
    type?: string;
    hint?: string;
    label?: string;
    description?: string;
    disabled?: boolean;
    readonly?: boolean;
    required?: boolean;
    rules?: McRule<string>[];
    errorMessages?: string | string[];
    validateOn?: McValidateOn;
    id?: string;
}>, {
    modelValue: string;
    filter: string;
    type: string;
    disabled: boolean;
    readonly: boolean;
    required: boolean;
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
    "update:modelValue": (value: string) => void;
    change: (value: string) => void;
    "invalid-input": () => void;
}, string, import('vue').PublicProps, Readonly<import('vue').ExtractPropTypes<__VLS_WithDefaults<__VLS_TypePropsToRuntimeProps<{
    modelValue?: string;
    filter?: FilterType;
    type?: string;
    hint?: string;
    label?: string;
    description?: string;
    disabled?: boolean;
    readonly?: boolean;
    required?: boolean;
    rules?: McRule<string>[];
    errorMessages?: string | string[];
    validateOn?: McValidateOn;
    id?: string;
}>, {
    modelValue: string;
    filter: string;
    type: string;
    disabled: boolean;
    readonly: boolean;
    required: boolean;
    rules: () => never[];
}>>> & Readonly<{
    onChange?: ((value: string) => any) | undefined;
    "onUpdate:modelValue"?: ((value: string) => any) | undefined;
    "onInvalid-input"?: (() => any) | undefined;
}>, {
    required: boolean;
    filter: FilterType;
    type: string;
    disabled: boolean;
    modelValue: string;
    readonly: boolean;
    rules: McRule<string>[];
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
