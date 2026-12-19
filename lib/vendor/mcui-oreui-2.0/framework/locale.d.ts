import { ComputedRef, InjectionKey, Ref } from 'vue';
import { McLocaleMessages, McLocaleOptions } from './types';

export declare const defaultMcMessages: Record<string, McLocaleMessages>;
export interface McLocaleInstance {
    locale: Ref<string>;
    fallback: string;
    messages: Record<string, McLocaleMessages>;
    isRtl: ComputedRef<boolean>;
    dir: ComputedRef<'ltr' | 'rtl'>;
    t: (key: string, params?: Record<string, string | number>) => string;
    setLocale: (locale: string) => void;
}
export declare const mcLocaleKey: InjectionKey<McLocaleInstance>;
export declare function createMcLocale(options?: McLocaleOptions, parent?: McLocaleInstance): McLocaleInstance;
export declare function useMcLocale(): McLocaleInstance;
