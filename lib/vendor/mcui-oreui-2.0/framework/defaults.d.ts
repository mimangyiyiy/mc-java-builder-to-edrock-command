import { InjectionKey } from 'vue';
import { McDefaultsOptions } from './types';

export interface McDefaultsInstance {
    options: McDefaultsOptions;
    parent?: McDefaultsInstance;
    get: <T>(component: string, prop: string, value?: T) => T | undefined;
    component: (name: string) => Record<string, unknown>;
}
export declare const mcDefaultsKey: InjectionKey<McDefaultsInstance>;
export declare function createMcDefaults(options?: McDefaultsOptions, parent?: McDefaultsInstance): McDefaultsInstance;
export declare function useMcDefaults(componentName?: string): McDefaultsInstance | Record<string, unknown>;
/** Applies Defaults to arbitrary descendant VNodes, including components rendered through slots. */
export declare function applyMcDefaults(nodes: unknown, defaults: McDefaultsInstance): unknown[];
