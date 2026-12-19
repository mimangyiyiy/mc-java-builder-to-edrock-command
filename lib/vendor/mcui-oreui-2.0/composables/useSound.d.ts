export type { McSoundType } from '../framework/types';
export declare function useSound(): {
    enabled: import('vue').Ref<boolean | undefined, boolean | undefined>;
    play: (type: import('./useSound').McSoundType) => void;
    playSound: (type: import('./useSound').McSoundType) => void;
    playVariant: (variant: "primary" | "normal" | "error" | "plain") => void;
    playSoundType: (variant: "primary" | "normal" | "error" | "plain") => void;
    setEnabled: (enabled: boolean) => void;
    setSoundEnabled: (enabled: boolean) => void;
};
