import type { ComponentPropsWithRef, FC, ReactNode } from "react";
export interface EmptyStateProps extends Omit<ComponentPropsWithRef<"div">, "title"> {
    /** Icon inside the featured icon. Figma's default is `check-circle`; pass the one that fits the state. */
    icon?: FC<{
        className?: string;
    }>;
    /** Figma "Featured icon". @default true */
    showIcon?: boolean;
    /** What is empty or what went wrong, in one line. */
    title: ReactNode;
    /** Why, and what the reader can do next. */
    description?: ReactNode;
    /** Figma "Secondary button": usually `<Button size="md" color="secondary">`. Leave out to hide it. */
    secondaryAction?: ReactNode;
    /** Figma "Primary button": usually `<Button size="md">`. Leave out to hide it. */
    primaryAction?: ReactNode;
}
/** Figma: States → `Empty state`. Gray featured icon, title, description and up to two actions. */
export declare const EmptyState: (props: EmptyStateProps) => import("react").JSX.Element;
export type ErrorStateProps = EmptyStateProps;
/** Figma: States → `Error state`. Same layout as `EmptyState`, with an error-colored featured icon. */
export declare const ErrorState: (props: ErrorStateProps) => import("react").JSX.Element;
