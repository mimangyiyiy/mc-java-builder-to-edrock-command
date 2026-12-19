import { ComputedRef, InjectionKey, Ref } from 'vue';
import { McBreakpointName, McDisplayOptions } from './types';

declare const defaultThresholds: {
    sm: number;
    md: number;
    lg: number;
    xl: number;
    xxl: number;
};
export interface McDisplayInstance {
    width: Ref<number>;
    height: Ref<number>;
    name: ComputedRef<McBreakpointName>;
    mobile: ComputedRef<boolean>;
    xs: ComputedRef<boolean>;
    sm: ComputedRef<boolean>;
    md: ComputedRef<boolean>;
    lg: ComputedRef<boolean>;
    xl: ComputedRef<boolean>;
    xxl: ComputedRef<boolean>;
    smAndUp: ComputedRef<boolean>;
    mdAndUp: ComputedRef<boolean>;
    lgAndUp: ComputedRef<boolean>;
    xlAndUp: ComputedRef<boolean>;
    smAndDown: ComputedRef<boolean>;
    mdAndDown: ComputedRef<boolean>;
    lgAndDown: ComputedRef<boolean>;
    xlAndDown: ComputedRef<boolean>;
    thresholds: Readonly<typeof defaultThresholds>;
    update: () => void;
    mount: () => void;
    unmount: () => void;
    dispose: () => void;
}
export declare const mcDisplayKey: InjectionKey<McDisplayInstance>;
export declare function createMcDisplay(options?: McDisplayOptions): McDisplayInstance;
export declare function useMcDisplay(): McDisplayInstance;
export {};
