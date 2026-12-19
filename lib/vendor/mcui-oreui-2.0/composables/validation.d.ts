import { MaybeRefOrGetter } from 'vue';
import { McRule } from '../framework/form';
import { McValidateOn } from '../framework/types';

export interface McValidationOptions<T> {
    id?: string;
    value: MaybeRefOrGetter<T>;
    initialValue?: T;
    rules?: MaybeRefOrGetter<McRule<T>[] | undefined>;
    required?: MaybeRefOrGetter<boolean | undefined>;
    disabled?: MaybeRefOrGetter<boolean | undefined>;
    errorMessages?: MaybeRefOrGetter<string | string[] | undefined>;
    validateOn?: MaybeRefOrGetter<McValidateOn | undefined>;
    requiredMessage?: string;
    register?: boolean;
    emitReset: (value: T) => void;
}
export declare function useMcValidation<T>(options: McValidationOptions<T>): {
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
};
