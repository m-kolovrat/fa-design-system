"use client";
import { jsx as _jsx } from "react/jsx-runtime";
import { BoxIllustration } from "./box.js";
import { CloudIllustration } from "./cloud.js";
import { CreditCardIllustration } from "./credit-card.js";
import { DocumentsIllustration } from "./documents.js";
const types = {
    box: BoxIllustration,
    cloud: CloudIllustration,
    documents: DocumentsIllustration,
    "credit-card": CreditCardIllustration,
};
export const Illustration = (props) => {
    const { type } = props;
    const Component = types[type];
    return _jsx(Component, { ...props });
};
