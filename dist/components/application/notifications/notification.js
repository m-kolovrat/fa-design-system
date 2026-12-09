"use client";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Alert, Info, Success, Upload } from "fa-icons";
import { Toaster, toast } from "sonner";
import { Avatar } from "../../base/avatar/avatar.js";
import { CloseButton } from "../../base/buttons/close-button.js";
import { ProgressBar } from "../../base/progress-indicators/progress-indicators.js";
import { FeaturedIcon } from "../../foundations/featured-icon/featured-icon.js";
import { cx } from "../../../utils/cx.js";
import { strings } from "../../../utils/strings.js";
const defaultIcons = {
    brand: Info,
    gray: Info,
    error: Alert,
    warning: Alert,
    success: Success,
    progress: Upload,
};
/** A short message about something that just happened: inline, or as a toast through `notify()`. */
export const Notification = ({ type = "brand", title, description, actions, icon, avatarSrc, meta, imageSrc, progress = 0, onClose, closeLabel = strings.close, className, }) => {
    const Icon = icon ?? defaultIcons[type];
    // Figma: gray and progress use the md (40px) light featured icon; the colored types use sm (32px).
    const isGrayIcon = type === "gray" || type === "progress";
    const text = (_jsxs("div", { className: "flex flex-col gap-1 text-sm", children: [_jsxs("p", { className: "flex flex-wrap items-center gap-x-2", children: [_jsx("span", { className: "font-semibold text-primary", children: title }), type === "avatar" && meta && _jsx("span", { className: "text-quaternary", children: meta })] }), description && _jsx("p", { className: "text-secondary", children: description })] }));
    const actionRow = actions && _jsx("div", { className: "flex items-center gap-3", children: actions });
    const closeButton = onClose && _jsx(CloseButton, { size: "sm", slot: null, onPress: onClose, label: closeLabel, className: "absolute top-2 right-2" });
    if (type === "image") {
        return (_jsxs("div", { role: "status", className: cx("relative flex w-full overflow-hidden rounded-xl bg-primary_alt shadow-lg ring-1 ring-secondary_alt ring-inset max-sm:flex-col sm:w-124", className), children: [_jsx("div", { className: "shrink-0 bg-secondary max-sm:h-40 sm:w-40", children: imageSrc && _jsx("img", { src: imageSrc, alt: "", className: "size-full object-cover" }) }), _jsxs("div", { className: cx("flex min-w-0 flex-1 flex-col gap-3 p-4 sm:pl-5", onClose && "pr-12"), children: [text, actionRow] }), closeButton] }));
    }
    return (_jsxs("div", { role: "status", className: cx("relative flex w-full gap-4 rounded-xl bg-primary_alt p-4 shadow-lg ring-1 ring-secondary_alt ring-inset sm:w-100", className), children: [_jsxs("div", { className: cx("flex min-w-0 flex-1 gap-4 max-sm:flex-col", onClose && type !== "progress" && "pr-8"), children: [Icon && type !== "none" && type !== "avatar" && (_jsx(FeaturedIcon, { icon: Icon, color: isGrayIcon ? "gray" : type, theme: "light", size: isGrayIcon ? "md" : "sm" })), type === "avatar" && _jsx(Avatar, { src: avatarSrc, size: "md", status: "online", alt: "" }), _jsxs("div", { className: cx("flex min-w-0 flex-1 flex-col", type === "progress" ? "gap-4" : "gap-3"), children: [_jsx("div", { className: cx(type === "progress" && onClose && "pr-8"), children: text }), type === "progress" && _jsx(ProgressBar, { value: progress, labelPosition: "bottom" }), actionRow] })] }), closeButton] }));
};
/** Mount once (e.g. in the app layout) to show notifications from `notify()`. */
export const NotificationToaster = () => _jsx(Toaster, { position: "top-right", offset: 24, mobileOffset: 8 });
/**
 * Shows a `Notification` as a toast. The close button dismisses it.
 * @returns the toast id, for `toast.dismiss(id)`.
 */
export const notify = (props, options) => toast.custom((id) => _jsx(Notification, { ...props, onClose: () => toast.dismiss(id) }), { duration: options?.duration ?? 6000 });
