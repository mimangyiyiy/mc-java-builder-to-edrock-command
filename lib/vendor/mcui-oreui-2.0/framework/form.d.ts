import { ComputedRef, InjectionKey, Ref } from 'vue';
import { McValidateOn } from './types';

export type McValidationResult = true | false | string;
export type McRule<T = unknown> = (value: T) => McValidationResult | Promise<McValidationResult>;
export interface McFormFieldInstance {
    id: string;
    validate: () => Promise<boolean>;
    reset: () => void;
    resetValidation: () => void;
    errorMessages: Readonly<Ref<string[]>>;
    validating: Readonly<Ref<boolean>>;
    dirty: Readonly<Ref<boolean>>;
}
export interface McFormInstance {
    register: (field: McFormFieldInstance) => void;
    unregister: (id: string) => void;
    validate: () => Promise<{
        valid: boolean;
        errors: string[];
    }>;
    reset: () => void;
    resetValidation: () => void;
    valid: ComputedRef<boolean>;
    validating: ComputedRef<boolean>;
    dirty: ComputedRef<boolean>;
    errors: ComputedRef<string[]>;
    validateOn: Ref<McValidateOn>;
    fastFail: Ref<boolean>;
    dispose: () => void;
}
export declare const mcFormKey: InjectionKey<McFormInstance>;
export declare function createMcForm(options?: {
    validateOn?: McValidateOn;
    fastFail?: boolean;
}): McFormInstance;
export declare function useMcForm(): McFormInstance | null;
