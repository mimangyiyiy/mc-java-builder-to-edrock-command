import { ComputedRef, HTMLAttributes } from 'vue';

type McHTMLAttributes = HTMLAttributes & Record<string, unknown>;
export interface McRoutedAttrs {
    rootAttrs: ComputedRef<McHTMLAttributes>;
    controlAttrs: ComputedRef<McHTMLAttributes>;
}
/**
 * Wrapper components keep layout/debugging attributes on their outer element,
 * while native, ARIA, and interaction attributes reach the semantic control.
 */
export declare function useMcRoutedAttrs(): McRoutedAttrs;
export {};
