import { InjectionKey } from 'vue';

export type McOverlayLocation = 'top' | 'top start' | 'top end' | 'bottom' | 'bottom start' | 'bottom end' | 'start' | 'start top' | 'start bottom' | 'end' | 'end top' | 'end bottom';
export interface McConnectedPositionOptions {
    activator: Pick<DOMRect, 'top' | 'right' | 'bottom' | 'left' | 'width' | 'height'>;
    content: {
        width: number;
        height: number;
    };
    viewport: {
        width: number;
        height: number;
    };
    location?: McOverlayLocation;
    offset?: number | [number, number];
    padding?: number;
    rtl?: boolean;
}
export interface McConnectedPosition {
    top: number;
    left: number;
    location: McOverlayLocation;
}
export declare function calculateConnectedPosition(options: McConnectedPositionOptions): McConnectedPosition;
export interface McOverlayEntry {
    id: symbol;
    zIndex: number;
    close: () => void;
}
export interface McOverlayInstance {
    stack: McOverlayEntry[];
    register: (close: () => void) => McOverlayEntry;
    unregister: (id: symbol) => void;
    isTop: (id: symbol) => boolean;
    closeTop: () => void;
    lockScroll: () => void;
    unlockScroll: () => void;
    mount: () => void;
    unmount: () => void;
    dispose: () => void;
}
export declare const mcOverlayKey: InjectionKey<McOverlayInstance>;
export declare function createMcOverlay(): McOverlayInstance;
export declare function useMcOverlay(): McOverlayInstance;
