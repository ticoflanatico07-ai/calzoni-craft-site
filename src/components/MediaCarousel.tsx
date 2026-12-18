import { useEffect, useRef, useState, type ReactNode } from "react";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious, type CarouselApi } from "@/components/ui/carousel";

export default function MediaCarousel({ label, children }: { label: string; children: ReactNode[] }) {
  const [api, setApi] = useState<CarouselApi>();
  const [paused, setPaused] = useState(false);
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!api || paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let visible = false;
    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; });
    if (root.current) observer.observe(root.current);
    const timer = window.setInterval(() => { if (visible) api.scrollNext(); }, 4000);
    return () => { observer.disconnect(); window.clearInterval(timer); };
  }, [api, paused]);

  return (
    <div ref={root} onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} onFocusCapture={() => setPaused(true)} onBlurCapture={() => setPaused(false)} onTouchStart={() => setPaused(true)}>
      <Carousel opts={{ align: "start", loop: true }} setApi={setApi} aria-label={label} className="min-w-0">
        <CarouselContent>
          {children.map((child, index) => <CarouselItem key={index} className="basis-[90%] sm:basis-1/2 lg:basis-1/3">{child}</CarouselItem>)}
        </CarouselContent>
        <div className="mt-5 flex justify-center gap-3">
          <CarouselPrevious className="static translate-x-0 translate-y-0 h-11 w-11" aria-label={`Anterior: ${label}`} title="Anterior" />
          <CarouselNext className="static translate-x-0 translate-y-0 h-11 w-11" aria-label={`Próximo: ${label}`} title="Próximo" />
        </div>
      </Carousel>
    </div>
  );
}