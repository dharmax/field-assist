/**
 * Responsibility: Offer editable shortcuts for a scalar form control.
 * Scope: Native input events and accessible choices, independent of form submission.
 */
type Control = HTMLInputElement | HTMLTextAreaElement;
type Scalar = string | number;
type Choice = Scalar | {
    label: string;
    value: Scalar | (() => Scalar);
    hint?: string;
};
export type QuickValues = readonly Choice[] | ((field: Control) => readonly Choice[]);
export declare function assistField(field: Control, choices: QuickValues, initial?: Scalar): {
    refresh: () => void;
    destroy(): void;
};
export {};
