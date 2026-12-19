export type McSelectValue = string | number | boolean | null;
export interface McSelectOption {
    title?: string;
    label?: string;
    value: McSelectValue;
    disabled?: boolean;
}
export type McSelectOptionInput = McSelectValue | McSelectOption;
export declare function normalizeSelectOption(option: McSelectOptionInput): Required<McSelectOption>;
