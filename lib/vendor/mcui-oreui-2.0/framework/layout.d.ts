import { ComputedRef, InjectionKey, MaybeRefOrGetter } from 'vue';

export type McLayoutPosition = 'top' | 'bottom' | 'start' | 'end';
export interface McLayoutItemInput {
    position: MaybeRefOrGetter<McLayoutPosition>;
    size: MaybeRefOrGetter<number>;
    order?: MaybeRefOrGetter<number>;
    active?: MaybeRefOrGetter<boolean>;
}
export interface McLayoutOffsets {
    top: number;
    bottom: number;
    start: number;
    end: number;
}
export interface McLayoutInstance {
    register: (input: McLayoutItemInput) => () => void;
    offsets: ComputedRef<McLayoutOffsets>;
}
export declare const mcLayoutKey: InjectionKey<McLayoutInstance | null>;
export declare function createMcLayout(): McLayoutInstance;
export declare function useMcLayout(): McLayoutInstance | null;
