import type { SVGProps } from "react";
export interface Props extends SVGProps<SVGSVGElement> {
    size?: number;
}
declare const Layers: ({ size, ...props }: Props) => import("react").JSX.Element;
export default Layers;
