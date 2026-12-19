import { Component, Plugin } from 'vue';
import { McDefaultsInstance } from './defaults';
import { McDisplayInstance } from './display';
import { McFormInstance } from './form';
import { McIconInstance } from './icons';
import { McLocaleInstance } from './locale';
import { McOverlayInstance } from './overlay';
import { McPopInstance } from './pop';
import { McSoundInstance } from './sounds';
import { McThemeInstance, McUIOptions } from './types';

export type McComponentRegistry = Record<string, Component>;
export interface McUIServices {
    theme: McThemeInstance;
    defaults: McDefaultsInstance;
    locale: McLocaleInstance;
    display: McDisplayInstance;
    icons: McIconInstance;
    sounds: McSoundInstance;
    overlay: McOverlayInstance;
    form: McFormInstance;
    pop: McPopInstance;
}
export type McUIPlugin = Plugin & {
    readonly services: Readonly<McUIServices>;
};
export declare function createMcUIPlugin(options: McUIOptions, components: McComponentRegistry): McUIPlugin;
