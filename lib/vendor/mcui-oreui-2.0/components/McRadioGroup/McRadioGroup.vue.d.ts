import { McRule } from '../../framework/form';
import { McValidateOn } from '../../framework/types';
import { McRadioValue } from '../McRadio';

export interface McRadioOption {
    label: string;
    value: McRadioValue;
    disabled?: boolean;
}
declare function __VLS_template(): {
    default?(_: {}): any;
};
declare const __VLS_component: import('vue').DefineComponent<import('vue').ExtractPropTypes<__VLS_WithDefaults<__VLS_TypePropsToRuntimeProps<{
    modelValue?: McRadioValue;
    options?: McRadioOption[];
    direction?: "horizontal" | "vertical";
    disabled?: boolean;
    readonly?: boolean;
    required?: boolean;
    label?: string;
    description?: string;
    hint?: string;
    errorMessages?: string | string[];
    validateOn?: McValidateOn;
    rules?: McRule<McRadioValue>[];
    id?: string;
    name?: string;
}>, {
    modelValue: string;
    options: () => never[];
    direction: string;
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
    "update:modelValue": (value: McRadioValue) => void;
    change: (value: McRadioValue) => void;
}, string, import('vue').PublicProps, Readonly<import('vue').ExtractPropTypes<__VLS_WithDefaults<__VLS_TypePropsToRuntimeProps<{
    modelValue?: McRadioValue;
    options?: McRadioOption[];
    direction?: "horizontal" | "vertical";
    disabled?: boolean;
    readonly?: boolean;
    required?: boolean;
    label?: string;
    description?: string;
    hint?: string;
    errorMessages?: string | string[];
    validateOn?: McValidateOn;
    rules?: McRule<McRadioValue>[];
    id?: string;
    name?: string;
}>, {
    modelValue: string;
    options: () => never[];
    direction: string;
    disabled: boolean;
    readonly: boolean;
    required: boolean;
    rules: () => never[];
}>>> & Readonly<{
    onChange?: ((value: McRadioValue) => any) | undefined;
    "onUpdate:modelValue"?: ((value: McRadioValue) => any) | undefined;
}>, {
    required: boolean;
    disabled: boolean;
    modelValue: McRadioValue;
    options: McRadioOption[];
    readonly: boolean;
    rules: McRule<McRadioValue>[];
    direction: "horizontal" | "vertical";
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
