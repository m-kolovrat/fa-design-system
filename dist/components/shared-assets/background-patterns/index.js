"use client";
import { jsx as _jsx } from "react/jsx-runtime";
import { cx } from "../../../utils/cx.js";
import { Circle } from "./circle.js";
import { Grid } from "./grid.js";
import { GridCheck } from "./grid-check.js";
import { Square } from "./square.js";
const patterns = {
    circle: Circle,
    square: Square,
    grid: Grid,
    "grid-check": GridCheck,
};
export const BackgroundPattern = (props) => {
    const { pattern } = props;
    const Pattern = patterns[pattern];
    return _jsx(Pattern, { ...props, size: props.size, className: cx("pointer-events-none", props.className) });
};
