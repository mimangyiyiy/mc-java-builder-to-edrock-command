import { ref, InjectionKey } from 'vue';
import { McSoundAdapter, McSoundOptions, McSoundType } from './types';

export interface McSoundInstance {
    enabled: ReturnType<typeof ref<boolean>>;
    sounds: Partial<Record<McSoundType, string>>;
    adapter: McSoundAdapter;
    play: (type: McSoundType) => void;
    setEnabled: (enabled: boolean) => void;
    dispose: () => void;
}
export declare const mcSoundsKey: InjectionKey<McSoundInstance>;
export declare function createMcSounds(options?: McSoundOptions): McSoundInstance;
export declare function useMcSounds(): McSoundInstance;
