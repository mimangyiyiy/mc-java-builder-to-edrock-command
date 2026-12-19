import { DeepReadonly, InjectionKey, Ref } from 'vue';
import { McSoundInstance } from './sounds';

export interface McPopItem {
    readonly id: number;
    readonly message: string;
    readonly styleClass?: string;
    readonly show: boolean;
}
export interface McPopInstance {
    readonly state: DeepReadonly<Ref<McPopItem[]>>;
    show: (message: string, duration?: number, styleClass?: string) => number;
    dismiss: (id: number) => void;
    clear: () => void;
    dispose: () => void;
}
export declare const mcPopKey: InjectionKey<McPopInstance>;
export declare function createMcPop(sounds?: McSoundInstance): McPopInstance;
export declare function useMcPop(): McPopInstance;
