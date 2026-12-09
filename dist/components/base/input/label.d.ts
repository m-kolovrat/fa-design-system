import type { ReactNode, Ref } from "react";
import type { LabelProps as AriaLabelProps } from "react-aria-components";
export interface LabelProps extends AriaLabelProps {
    /** The label text */
    children: ReactNode;
    /** Colors the `*` red (inside a field it follows the field's state) */
    isInvalid?: boolean;
    /** Adds the `*` required indicator */
    isRequired?: boolean;
    /** Adds a help icon with this tooltip after the label */
    tooltip?: string;
    /** The tooltip's second line */
    tooltipDescription?: string;
    /**
     * Accessible name for the help icon button that opens the tooltip.
     * @default the `tooltip` text
     */
    tooltipLabel?: string;
    /** Ref to the `<label>` */
    ref?: Ref<HTMLLabelElement>;
}
/** The field label, for composing a custom React Aria field; it links up through React Aria slots. */
export declare const Label: {
    ({ isInvalid, isRequired, tooltip, tooltipDescription, tooltipLabel, className, ...props }: LabelProps): import("react").JSX.Element;
    displayName: string;
};
