import { McRule } from '../../framework/form';
import { McValidateOn } from '../../framework/types';

declare function __VLS_template(): {
    default?(_: {}): any;
};
declare const __VLS_component: import('vue').DefineComponent<import('vue').ExtractPropTypes<__VLS_WithDefaults<__VLS_TypePropsToRuntimeProps<{
    modelValue?: boolean;
    disabled?: boolean;
    readonly?: boolean;
    indeterminate?: boolean;
    label?: string;
    name?: string;
    id?: string;
    required?: boolean;
    color?: string;
    hint?: string;
    description?: string;
    rules?: McRule<boolean>[];
    errorMessages?: string | string[];
    validateOn?: McValidateOn;
}>, {
    modelValue: boolean;
    disabled: boolean;
    readonly: boolean;
    indeterminate: boolean;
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
    "update:modelValue": (value: boolean) => void;
    change: (value: boolean) => void;
}, string, import('vue').PublicProps, Readonly<import('vue').ExtractPropTypes<__VLS_WithDefaults<__VLS_TypePropsToRuntimeProps<{
    modelValue?: boolean;
    disabled?: boolean;
    readonly?: boolean;
    indeterminate?: boolean;
    label?: string;
    name?: string;
    id?: string;
    required?: boolean;
    color?: string;
    hint?: string;
    description?: string;
    rules?: McRule<boolean>[];
    errorMessages?: string | string[];
    validateOn?: McValidateOn;
}>, {
    modelValue: boolean;
    disabled: boolean;
    readonly: boolean;
    indeterminate: boolean;
    required: boolean;
    rules: () => never[];
}>>> & Readonly<{
    onChange?: ((value: boolean) => any) | undefined;
    "onUpdate:modelValue"?: ((value: boolean) => any) | undefined;
}>, {
    required: boolean;
    disabled: boolean;
    modelValue: boolean;
    readonly: boolean;
    rules: McRule<boolean>[];
    indeterminate: boolean;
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
