"use clie"

import React, { useEffect, useState } from "react";
import { Button } from "../button";
import { ChevronLeft, ChevronRight } from "lucide-react";

type Carousel_Props = {
    children?: React.ReactNode[] | React.ReactNode,
    className?: string,
    autoPlayInterval?: number,
    showIndicators?: boolean,
    showNavigation?: boolean,
    defaultIndex?: number,
    navigationClassName?: string,
    navigationClassNameL?: string,
    navigationClassNameR?: string,
    swipeThreshold?: number,

    nextToastElement?: React.ReactNode,
    prevToastElement?: React.ReactNode,

    autoHidden?: boolean,
}

export function Carousel({children, className, autoPlayInterval, showIndicators = false, showNavigation = false, defaultIndex = 0, navigationClassName, navigationClassNameL, navigationClassNameR, swipeThreshold = 50, nextToastElement, prevToastElement, autoHidden = false}: Carousel_Props) {
    const [i, setI] = useState(defaultIndex);
    const elements = (Array.isArray(children) ? children : [children]).filter(c => !!c);

    useEffect(() => {
        if (autoPlayInterval === undefined) return;
        
        const interval = setInterval(() => {
            setI(c => c + 1);
        }, autoPlayInterval);
        return () => clearInterval(interval);
    }, [elements.length, i, autoPlayInterval]);





    const [tapStartX, setTapStartX] = useState<number | null>(null);
    const [tapCurrentX, setTapCurrentX] = useState<number | null>(null);
    const swiping = tapStartX !== null && tapCurrentX !== null;
    const swipeDelta = swiping ? tapCurrentX - tapStartX : 0;
    const swipeNext = swipeDelta < -swipeThreshold;
    const swipePrev = swipeDelta > swipeThreshold;
    const swipe = swipeNext || swipePrev;
    



    const currentIndex = Math.abs(i % elements.length);
    if (Number.isSafeInteger(currentIndex) && currentIndex !== i) setI(currentIndex);
    
    const navClass = `${navigationClassName} h-full w-1/5 max-w-20 flex items-center justify-center hover:bg-black/50`
    
    return (
        <div
            hidden={elements.length === 0 && autoHidden}
            className={[
                "relative flex",
                className
            ].join(" ")}
        >
            <Button
                hidden={!showNavigation}
                className={`${navigationClassNameL} ${navClass}`}
                onClick={() => setI(c => c - 1)}
            >
                <ChevronLeft />
            </Button>
            <div className="flex-1 relative"
                onTouchStart={(e) => {
                    setTapStartX(e.touches[0].clientX);
                }}
                onTouchMove={(e) => {
                    setTapCurrentX(e.touches[0].clientX);
                }}
                onTouchEnd={() => {
                    if (swipePrev) {
                        setI(c => c - 1);
                    } else if (swipeNext) {
                        setI(c => c + 1);
                    }
                    setTapStartX(null);
                    setTapCurrentX(null);
                }}
            >
                {
                    elements.map((child, index) => (
                        <div key={index}
                            className={[
                                "transition-opacity duration-800 ease-in-out absolute w-full h-full",
                                index === i ? swipe ? "opacity-75" : "opacity-100" : "opacity-0 pointer-events-none"
                            ].join(" ")}
                        >
                            {child}
                        </div>
                    ))
                }
            </div>
            <div className="absolute bottom-0 w-full">
                <span className="flex justify-center w-full">
                    {
                        swipePrev ? prevToastElement ?? <span className="bg-white p-1 px-3 rounded-full">back</span> :
                        swipeNext ? nextToastElement ?? <span className="bg-white p-1 px-3 rounded-full">next</span> :
                        null
                    }
                </span>
                {
                    showIndicators && (
                        <div className="flex justify-center gap-2 py-2">
                            {
                                elements.map((_, index) => (
                                    <span key={index}
                                        className={[
                                            "size-4 rounded-full transition-colors duration-300 ease-in-out border border-black/20",
                                            index === i ? "bg-white" : "bg-white/50"
                                        ].join(" ")}
                                    />
                                ))
                            }
                        </div>
                    )
                }
            </div>
            <Button
                hidden={!showNavigation}
                className={`${navigationClassNameR} ${navClass}`}
                onClick={() => setI(c => c + 1)}
            >
                <ChevronRight />
            </Button>
        </div>
    )
}