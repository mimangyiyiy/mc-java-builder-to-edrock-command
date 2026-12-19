
declare function __VLS_template(): {
    default?(_: {
        offsets: import('../..').McLayoutOffsets;
    }): any;
};
declare const __VLS_component: import('vue').DefineComponent<{}, {
    register: (input: import('../../framework/layout').McLayoutItemInput) => () => void;
    offsets: import('vue').ComputedRef<import('../..').McLayoutOffsets>;
}, {}, {}, {}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, {}, string, import('vue').PublicProps, Readonly<{}> & Readonly<{}>, {}, {}, {}, {}, string, import('vue').ComponentProvideOptions, true, {}, any>;
declare const _default: __VLS_WithTemplateSlots<typeof __VLS_component, ReturnType<typeof __VLS_template>>;
export default _default;
type __VLS_WithTemplateSlots<T, S> = T & {
    new (): {
        $slots: S;
    };
};
