import { InjectionKey } from 'vue';
import { McThemeDefinition, McThemeInstance, McThemeOptions } from './types';

export declare const defaultMcTheme: McThemeDefinition;
export declare const mcThemeKey: InjectionKey<McThemeInstance>;
export declare function createMcTheme(options?: McThemeOptions, parent?: McThemeInstance): McThemeInstance;
export declare function useMcTheme(): McThemeInstance;
