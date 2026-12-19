import { McRule } from '../../framework/form';
import { McValidateOn } from '../../framework/types';

export type McFileInputValue = File | File[] | null;
declare function browse(): void;
declare function clear(): void;
declare const _default: import('vue').DefineComponent<import('vue').ExtractPropTypes<__VLS_WithDefaults<__VLS_TypePropsToRuntimeProps<{
    modelValue?: McFileInputValue;
    multiple?: boolean;
    accept?: string;
    capture?: boolean | "user" | "environment";
    disabled?: boolean;
    readonly?: boolean;
    required?: boolean;
    label?: string;
    hint?: string;
    description?: string;
    id?: string;
    rules?: McRule<McFileInputValue>[];
    errorMessages?: string | string[];
    validateOn?: McValidateOn;
    variant?: "dropzone" | "compact" | "button";
}>, {
    modelValue: null;
    multiple: boolean;
    capture: boolean;
    disabled: boolean;
    readonly: boolean;
    required: boolean;
    variant: string;
    rules: () => never[];
}>>, {
    browse: typeof browse;
    clear: typeof clear;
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
    "update:modelValue": (value: McFileInputValue) => void;
    change: (value: McFileInputValue) => void;
}, string, import('vue').PublicProps, Readonly<import('vue').ExtractPropTypes<__VLS_WithDefaults<__VLS_TypePropsToRuntimeProps<{
    modelValue?: McFileInputValue;
    multiple?: boolean;
    accept?: string;
    capture?: boolean | "user" | "environment";
    disabled?: boolean;
    readonly?: boolean;
    required?: boolean;
    label?: string;
    hint?: string;
    description?: string;
    id?: string;
    rules?: McRule<McFileInputValue>[];
    errorMessages?: string | string[];
    validateOn?: McValidateOn;
    variant?: "dropzone" | "compact" | "button";
}>, {
    modelValue: null;
    multiple: boolean;
    capture: boolean;
    disabled: boolean;
    readonly: boolean;
    required: boolean;
    variant: string;
    rules: () => never[];
}>>> & Readonly<{
    onChange?: ((value: McFileInputValue) => any) | undefined;
    "onUpdate:modelValue"?: ((value: McFileInputValue) => any) | undefined;
}>, {
    required: boolean;
    variant: "dropzone" | "compact" | "button";
    disabled: boolean;
    modelValue: McFileInputValue;
    readonly: boolean;
    rules: McRule<McFileInputValue>[];
    multiple: boolean;
    capture: boolean | "user" | "environment";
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
