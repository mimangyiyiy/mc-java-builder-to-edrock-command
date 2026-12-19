import { McIconInstance } from '../framework/icons';
import { McIconDefinition, McIconValue } from '../framework/types';

export type { McIconDefinition, McIconType } from '../framework/types';
export type McIconName = string;
export declare function setActiveMcIcons(instance: McIconInstance | undefined): void;
export declare function registerMcIcons(icons: Record<string, McIconValue>, setName?: string): void;
export declare function getMcIcon(name: string | undefined | null): McIconDefinition | undefined;
export declare function hasMcIcon(name: string | undefined | null): boolean;
export declare const mcIconNames: string[];
export declare const mcNormalIconNames: string[];
export declare const mcKeyIconNames: string[];
export declare const mcXIconNames: string[];
