import { McListValue } from '../_shared/listTypes';

export type { McListItemProps, McListValue } from '../_shared/listTypes';
declare const _default: import('vue').DefineComponent<import('vue').ExtractPropTypes<__VLS_WithDefaults<__VLS_TypePropsToRuntimeProps<{
    modelValue?: McListValue | McListValue[];
    /** 选择模式：不设置则为纯展示列表，single（单选）| multiple（多选） */
    mode?: "single" | "multiple" | "";
    /** 单选模式下是否显示单选框指示器 */
    showRadio?: boolean;
}>, {
    modelValue: string;
    mode: string;
    showRadio: boolean;
}>>, {}, {}, {}, {}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, {
    "update:modelValue": (v: McListValue | McListValue[]) => void;
    change: (v: McListValue | McListValue[]) => void;
}, string, import('vue').PublicProps, Readonly<import('vue').ExtractPropTypes<__VLS_WithDefaults<__VLS_TypePropsToRuntimeProps<{
    modelValue?: McListValue | McListValue[];
    /** 选择模式：不设置则为纯展示列表，single（单选）| multiple（多选） */
    mode?: "single" | "multiple" | "";
    /** 单选模式下是否显示单选框指示器 */
    showRadio?: boolean;
}>, {
    modelValue: string;
    mode: string;
    showRadio: boolean;
}>>> & Readonly<{
    onChange?: ((v: McListValue | McListValue[]) => any) | undefined;
    "onUpdate:modelValue"?: ((v: McListValue | McListValue[]) => any) | undefined;
}>, {
    mode: "single" | "multiple" | "";
    modelValue: McListValue | McListValue[];
    showRadio: boolean;
}, {}, {}, {}, string, import('vue').ComponentProvideOptions, true, {}, any>;
export default _default;
type __VLS_NonUndefinedable<T> = T extends undefined ? never : T;
type __VLS_TypePropsToRuntimeProps<T> = {
    [K in keyof T]-?: {} extends Pick<T, K> ? {
        type: import('vue').PropType<__VLS_NonUndefinedable<T[K]>>;
    } : {
        type: import('vue').PropType<T[K]>;
        required: true;
    };
};
type __VLS_WithDefaults<P, D> = {
    [K in keyof Pick<P, keyof P>]: K extends keyof D ? __VLS_Prettify<P[K] & {
        default: D[K];
    }> : P[K];
};
type __VLS_Prettify<T> = {
    [K in keyof T]: T[K];
} & {};
