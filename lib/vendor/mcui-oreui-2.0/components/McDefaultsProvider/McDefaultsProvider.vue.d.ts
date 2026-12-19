import { PropType, VNode } from 'vue';
import { McDefaultsOptions } from '../../framework/types';

declare const _default: import('vue').DefineComponent<import('vue').ExtractPropTypes<{
    defaults: {
        type: PropType<McDefaultsOptions>;
        default: () => {};
    };
    tag: {
        type: StringConstructor;
        default: string;
    };
}>, () => VNode<import('vue').RendererNode, import('vue').RendererElement, {
    [key: string]: any;
}>, {}, {}, {}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, {}, string, import('vue').PublicProps, Readonly<import('vue').ExtractPropTypes<{
    defaults: {
        type: PropType<McDefaultsOptions>;
        default: () => {};
    };
    tag: {
        type: StringConstructor;
        default: string;
    };
}>> & Readonly<{}>, {
    tag: string;
    defaults: McDefaultsOptions;
}, {}, {}, {}, string, import('vue').ComponentProvideOptions, true, {}, any>;
export default _default;
