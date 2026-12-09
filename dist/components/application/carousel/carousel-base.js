"use client";
import { jsx as _jsx, Fragment as _Fragment } from "react/jsx-runtime";
import { cloneElement, createContext, isValidElement, useCallback, useContext, useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { cx } from "../../../utils/cx.js";
import { strings } from "../../../utils/strings.js";
export const CarouselContext = createContext(null);
export const useCarousel = () => {
    const context = useContext(CarouselContext);
    if (!context) {
        throw new Error("The `useCarousel` hook must be used within a <Carousel />");
    }
    return context;
};
/** `Carousel.Root`: holds the Embla carousel state; everything else goes inside it. */
const CarouselRoot = ({ orientation = "horizontal", opts, setApi, plugins, className, children, ...props }) => {
    const [carouselRef, api] = useEmblaCarousel({
        ...opts,
        axis: orientation === "horizontal" ? "x" : "y",
    }, plugins);
    const [canScrollPrev, setCanScrollPrev] = useState(false);
    const [canScrollNext, setCanScrollNext] = useState(false);
    const [selectedIndex, setSelectedIndex] = useState(0);
    const [scrollSnaps, setScrollSnaps] = useState([]);
    const onInit = useCallback((api) => {
        if (!api)
            return;
        setScrollSnaps(api.scrollSnapList());
    }, []);
    const onSelect = useCallback((api) => {
        if (!api)
            return;
        setCanScrollPrev(api.canScrollPrev());
        setCanScrollNext(api.canScrollNext());
        setSelectedIndex(api.selectedScrollSnap());
    }, []);
    const scrollPrev = useCallback(() => {
        api?.scrollPrev();
    }, [api]);
    const scrollNext = useCallback(() => {
        api?.scrollNext();
    }, [api]);
    const handleKeyDown = useCallback((event) => {
        if (event.key === "ArrowLeft") {
            event.preventDefault();
            scrollPrev();
        }
        else if (event.key === "ArrowRight") {
            event.preventDefault();
            scrollNext();
        }
    }, [scrollPrev, scrollNext]);
    useEffect(() => {
        if (!api || !setApi)
            return;
        setApi(api);
    }, [api, setApi]);
    useEffect(() => {
        if (!api)
            return;
        onInit(api);
        onSelect(api);
        api.on("reInit", onInit);
        api.on("reInit", onSelect);
        api.on("select", onSelect);
        return () => {
            api?.off("select", onSelect);
        };
    }, [api, onInit, onSelect]);
    return (_jsx(CarouselContext.Provider, { value: {
            carouselRef,
            api: api,
            opts,
            orientation: orientation || (opts?.axis === "y" ? "vertical" : "horizontal"),
            scrollPrev,
            scrollNext,
            canScrollPrev,
            canScrollNext,
            selectedIndex,
            scrollSnaps,
        }, children: _jsx("div", { onKeyDownCapture: handleKeyDown, className: cx("relative", className), role: "region", "aria-roledescription": "carousel", ...props, children: children }) }));
};
/** `Carousel.Content`: the scrolling track (set the gap here, e.g. `gap-2`). */
const CarouselContent = ({ className, overflowHidden = true, ...props }) => {
    const { carouselRef, orientation } = useCarousel();
    return (_jsx("div", { ref: carouselRef, className: cx("h-full w-full", overflowHidden && "overflow-hidden"), children: _jsx("div", { className: cx("flex max-h-full", orientation === "horizontal" ? "" : "flex-col", className), ...props }) }));
};
/** `Carousel.Item`: one slide; `basis-full` by default, `basis-1/2 md:basis-1/3` for several per view. */
const CarouselItem = ({ className, ...props }) => {
    return _jsx("div", { role: "group", "aria-roledescription": "slide", className: cx("min-w-0 shrink-0 grow-0 basis-full", className), ...props });
};
const Trigger = ({ className, children, asChild, direction, style, "aria-label": ariaLabel, ...props }) => {
    const { scrollPrev, canScrollNext, scrollNext, canScrollPrev } = useCarousel();
    const isDisabled = direction === "prev" ? !canScrollPrev : !canScrollNext;
    const handleClick = () => {
        if (isDisabled)
            return;
        direction === "prev" ? scrollPrev() : scrollNext();
    };
    const computedClassName = typeof className === "function" ? className({ isDisabled }) : className;
    const defaultAriaLabel = ariaLabel ?? (direction === "prev" ? strings.carousel.previous : strings.carousel.next);
    // If the children is a render prop, we need to pass the necessary props to the render prop.
    if (typeof children === "function") {
        return _jsx(_Fragment, { children: children({ isDisabled, onClick: handleClick }) });
    }
    // If the children is a valid element, we need to clone it and pass the necessary props to the cloned element.
    if (asChild && isValidElement(children)) {
        return cloneElement(children, {
            onClick: handleClick,
            disabled: isDisabled,
            // Keep the child's own label (e.g. a Norwegian one); fall back to the default.
            "aria-label": children.props["aria-label"] ?? defaultAriaLabel,
            style: { ...children.props.style, ...style },
            className: [computedClassName, children.props.className].filter(Boolean).join(" ") || undefined,
        });
    }
    return (_jsx("button", { type: "button", "aria-label": defaultAriaLabel, disabled: isDisabled, className: computedClassName, onClick: handleClick, ...props, children: children }));
};
const CarouselPrevTrigger = (props) => _jsx(Trigger, { ...props, direction: "prev" });
const CarouselNextTrigger = (props) => _jsx(Trigger, { ...props, direction: "next" });
const CarouselIndicator = ({ index, isSelected = false, children, asChild, className, style, "aria-label": ariaLabel }) => {
    const { api, selectedIndex } = useCarousel();
    isSelected = isSelected || selectedIndex === index;
    const handleClick = () => {
        api?.scrollTo(index);
    };
    const computedClassName = typeof className === "function" ? className({ isSelected }) : className;
    const defaultAriaLabel = ariaLabel ?? strings.carousel.goTo(index + 1);
    // If the children is a render prop, we need to pass the necessary props to the render prop.
    if (typeof children === "function") {
        return _jsx(_Fragment, { children: children({ isSelected, onClick: handleClick }) });
    }
    // If the children is a valid element, we need to clone it and pass the necessary props to the cloned element.
    if (asChild && isValidElement(children)) {
        return cloneElement(children, {
            onClick: handleClick,
            "aria-label": children.props["aria-label"] ?? defaultAriaLabel,
            "aria-current": isSelected ? "true" : undefined,
            style: { ...children.props.style, ...style },
            className: [computedClassName, children.props.className].filter(Boolean).join(" ") || undefined,
        });
    }
    return (_jsx("button", { type: "button", "aria-label": defaultAriaLabel, "aria-current": isSelected ? "true" : undefined, className: computedClassName, onClick: handleClick, children: children }));
};
const CarouselIndicatorGroup = ({ children, ...props }) => {
    const { scrollSnaps } = useCarousel();
    // If the children is a render prop, we need to pass the index to the render prop.
    if (typeof children === "function") {
        return _jsx("nav", { ...props, children: scrollSnaps.map((index) => children({ index })) });
    }
    return _jsx("nav", { ...props, children: children });
};
export const Carousel = {
    Root: CarouselRoot,
    Content: CarouselContent,
    Item: CarouselItem,
    PrevTrigger: CarouselPrevTrigger,
    NextTrigger: CarouselNextTrigger,
    IndicatorGroup: CarouselIndicatorGroup,
    Indicator: CarouselIndicator,
};
