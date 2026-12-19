export type McFormatCodeTokenType = 'text' | 'color' | 'format' | 'reset' | 'unknown';
export type McFormatCodeEdition = 'java' | 'bedrock';
export interface McFormatCodeToken {
    type: McFormatCodeTokenType;
    code?: string;
    value: string;
}
export interface McFormattingState {
    color?: string;
    bold: boolean;
    italic: boolean;
    underline: boolean;
    strikethrough: boolean;
    obfuscated: boolean;
}
export interface McFormattedTextSegment extends McFormattingState {
    text: string;
}
export interface McFormatCodeColor {
    code: string;
    name: string;
    label: string;
    foreground: string;
    background: string;
    bedrockOnly?: boolean;
    upcomingBedrock?: boolean;
    formatConflict?: boolean;
}
export interface McFormatCodeStyle {
    code: string;
    name: string;
    label: string;
    bedrock: boolean;
    java: boolean;
}
export declare const MC_FORMAT_CODE_COLORS: Record<string, McFormatCodeColor>;
export declare const MC_FORMAT_CODE_STYLES: Record<string, McFormatCodeStyle>;
export declare const createMcFormattingState: () => McFormattingState;
export declare function parseMcFormatCodes(input: string, edition?: McFormatCodeEdition): McFormatCodeToken[];
export declare function renderMcFormatCodes(input: string, edition?: McFormatCodeEdition): McFormattedTextSegment[];
export declare function stripMcFormatCodes(input: string): string;
