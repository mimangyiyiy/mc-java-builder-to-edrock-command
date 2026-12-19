import { McRule } from '../../framework/form';
import { McValidateOn } from '../../framework/types';
import { McSelectOptionInput, McSelectValue } from '../_shared/selectTypes';

declare function __VLS_template(): {
    option?(_: {
        option: Required<import('../..').McSelectOption>;
        selected: boolean;
    }): any;
};
declare const __VLS_component: import('vue').DefineComponent<import('vue').ExtractPropTypes<__VLS_WithDefaults<__VLS_TypePropsToRuntimeProps<{
    modelValue?: McSelectValue;
    options?: McSelectOptionInput[];
    label?: string;
    description?: string;
    hint?: string;
    errorMessages?: string | string[];
    placeholder?: string;
    disabled?: boolean;
    readonly?: boolean;
    required?: boolean;
    rules?: McRule<McSelectValue>[];
    validateOn?: McValidateOn;
    id?: string;
    noFilter?: boolean;
}>, {
    modelValue: null;
    options: () => never[];
    disabled: boolean;
    readonly: boolean;
    required: boolean;
    rules: () => never[];
    noFilter: boolean;
}>>, {
    open: import('vue').Ref<boolean, boolean>;
    close: () => void;
    search: import('vue').Ref<string, string>;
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
    "update:modelValue": (value: McSelectValue) => void;
    change: (value: McSelectValue) => void;
    "update:search": (value: string) => void;
}, string, import('vue').PublicProps, Readonly<import('vue').ExtractPropTypes<__VLS_WithDefaults<__VLS_TypePropsToRuntimeProps<{
    modelValue?: McSelectValue;
    options?: McSelectOptionInput[];
    label?: string;
    description?: string;
    hint?: string;
    errorMessages?: string | string[];
    placeholder?: string;
    disabled?: boolean;
    readonly?: boolean;
    required?: boolean;
    rules?: McRule<McSelectValue>[];
    validateOn?: McValidateOn;
    id?: string;
    noFilter?: boolean;
}>, {
    modelValue: null;
    options: () => never[];
    disabled: boolean;
    readonly: boolean;
    required: boolean;
    rules: () => never[];
    noFilter: boolean;
}>>> & Readonly<{
    onChange?: ((value: McSelectValue) => any) | undefined;
    "onUpdate:modelValue"?: ((value: McSelectValue) => any) | undefined;
    "onUpdate:search"?: ((value: string) => any) | undefined;
}>, {
    required: boolean;
    disabled: boolean;
    modelValue: McSelectValue;
    options: McSelectOptionInput[];
    readonly: boolean;
    rules: McRule<McSelectValue>[];
    noFilter: boolean;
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
