import { jsx as _jsx } from "react/jsx-runtime";
import { ChevronRight } from "fa-icons";
import { Button } from "../../base/buttons/button.js";
import { cx, sortCx } from "../../../utils/cx.js";
export const styles = sortCx({
    common: {
        // Figma Card footer: a divider, then 20px top and bottom; 16px sides on mobile, 24px from md (as the header).
        root: "flex items-center border-t border-secondary px-4 py-5 md:px-6",
    },
});
/** The footer of a card: a md Link gray button with a trailing chevron, under a divider. */
export const CardFooter = ({ children, href, onPress, className }) => (_jsx("div", { className: cx(styles.common.root, className), children: href ? (_jsx(Button, { color: "link-gray", size: "md", iconTrailing: ChevronRight, href: href, children: children })) : (_jsx(Button, { color: "link-gray", size: "md", iconTrailing: ChevronRight, onPress: onPress, children: children })) }));
