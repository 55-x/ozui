"use client";
import useEmblaCarousel, { type UseEmblaCarouselType } from "embla-carousel-react";
import { createContext, useContext, type ComponentProps } from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
type Api = UseEmblaCarouselType[1];
const Context = createContext<Api | null>(null);
export function Carousel({ children, className, options, ...props }: ComponentProps<"div"> & { options?: Parameters<typeof useEmblaCarousel>[0] }) { const [ref, api] = useEmblaCarousel(options); return <Context.Provider value={api}><div className={cn("relative", className)} {...props}><div ref={ref} className="overflow-hidden"><div className="flex">{children}</div></div></div></Context.Provider>; }
export const CarouselItem = ({ className, ...p }: ComponentProps<"div">) => <div className={cn("min-w-0 flex-[0_0_100%]", className)} {...p} />;
export function CarouselPrevious() { const api = useContext(Context); return <Button aria-label="Previous slide" variant="outline" size="icon" disabled={!api?.canScrollPrev()} onClick={() => api?.scrollPrev()}>‹</Button>; }
export function CarouselNext() { const api = useContext(Context); return <Button aria-label="Next slide" variant="outline" size="icon" disabled={!api?.canScrollNext()} onClick={() => api?.scrollNext()}>›</Button>; }
