import { InjectionKey } from 'vue';
import { McIconDefinition, McIconOptions, McIconSet, McIconValue } from './types';

export interface McIconInstance {
    defaultSet: string;
    aliases: Record<string, string>;
    sets: Record<string, McIconSet>;
    get: (name?: string | null) => McIconValue | undefined;
    register: (setName: string, icons: Record<string, McIconValue>) => void;
    names: (setName?: string) => string[];
}
export declare const mcIconsKey: InjectionKey<McIconInstance>;
export declare function assertSafeMcIconDefinition(value: unknown): asserts value is McIconDefinition;
export declare function createMcIcons(options?: McIconOptions): McIconInstance;
export declare const defaultMcIcons: McIconInstance;
export declare function useMcIcons(): McIconInstance;
export declare function isMcIconDefinition(value: unknown): value is McIconDefinition;
