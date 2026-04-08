import React, { useRef, useState, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const MobileCarousel = ({ children, className = "" }) => {
    const scrollRef = useRef(null);
    const [canScrollLeft, setCanScrollLeft] = useState(false);
    const [canScrollRight, setCanScrollRight] = useState(true);
    const [activeIndex, setActiveIndex] = useState(0);
    const childCount = React.Children.count(children);

    const checkScroll = () => {
        const el = scrollRef.current;
        if (!el) return;
        setCanScrollLeft(el.scrollLeft > 5);
        setCanScrollRight(el.scrollLeft < el.scrollWidth - el.clientWidth - 5);

        if (el.scrollWidth > el.clientWidth) {
            const ratio = el.scrollLeft / (el.scrollWidth - el.clientWidth);
            setActiveIndex(Math.round(ratio * (childCount - 1)));
        }
    };

    useEffect(() => {
        const el = scrollRef.current;
        if (!el) return;
        checkScroll();
        el.addEventListener("scroll", checkScroll, { passive: true });
        window.addEventListener("resize", checkScroll);
        return () => {
            el.removeEventListener("scroll", checkScroll);
            window.removeEventListener("resize", checkScroll);
        };
    }, [childCount]);

    const scroll = (dir) => {
        const el = scrollRef.current;
        if (!el) return;
        const cardWidth = el.firstElementChild?.offsetWidth || 260;
        el.scrollBy({ left: dir * (cardWidth + 16), behavior: "smooth" });
    };

    return (
        <div className={`relative w-full ${className}`}>
            <div
                ref={scrollRef}
                className="grid auto-cols-[calc(100%-2rem)] grid-flow-col gap-4 overflow-x-auto snap-x snap-mandatory scrollbar-hide pb-2"
                style={{ WebkitOverflowScrolling: "touch", scrollbarWidth: "none", msOverflowStyle: "none" }}
            >
                {React.Children.map(children, (child) => (
                    <div className="snap-start">
                        {child}
                    </div>
                ))}
            </div>

            {/* Dots + arrows */}
            <div className="flex items-center justify-center gap-3 mt-4">
                <button
                    onClick={() => scroll(-1)}
                    disabled={!canScrollLeft}
                    className="w-8 h-8 rounded-full bg-white/10 border border-white/10 flex items-center justify-center text-white disabled:opacity-30 transition-opacity"
                >
                    <ChevronLeft className="w-4 h-4" />
                </button>

                <div className="flex items-center gap-1.5">
                    {Array.from({ length: childCount }).map((_, i) => (
                        <div
                            key={i}
                            className={`rounded-full transition-all duration-300 ${
                                i === activeIndex
                                    ? "w-5 h-1.5 bg-blue-500"
                                    : "w-1.5 h-1.5 bg-white/20"
                            }`}
                        />
                    ))}
                </div>

                <button
                    onClick={() => scroll(1)}
                    disabled={!canScrollRight}
                    className="w-8 h-8 rounded-full bg-white/10 border border-white/10 flex items-center justify-center text-white disabled:opacity-30 transition-opacity"
                >
                    <ChevronRight className="w-4 h-4" />
                </button>
            </div>
        </div>
    );
};

export default MobileCarousel;
