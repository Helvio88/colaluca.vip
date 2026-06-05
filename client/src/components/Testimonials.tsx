import React from "react";
import { motion } from "framer-motion";
import { Quote, Star } from "lucide-react";

import {
  type Testimonial,
  getHomeTestimonials,
} from "@/data/testimonials";
import { Card, CardContent } from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from "@/components/ui/carousel";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const QUOTE_CLAMP_THRESHOLD = 220;

function TestimonialCard({ testimonial }: { testimonial: Testimonial }) {
  const showReadMore = testimonial.quote.length > QUOTE_CLAMP_THRESHOLD;

  return (
    <Card className="border-border/40 bg-card/40 hover:border-primary/20 transition-all duration-300 rounded-sm h-full flex flex-col justify-between">
      <CardContent className="p-8 flex flex-col justify-between h-full min-h-[320px] md:min-h-[360px]">
        <div className="flex-1 flex flex-col">
          <div className="flex items-center gap-1 mb-4">
            {[...Array(testimonial.rating)].map((_, i) => (
              <Star key={i} className="w-4 h-4 fill-primary text-primary" />
            ))}
          </div>
          <Quote className="w-8 h-8 text-primary/10 mb-4 shrink-0" />
          <p
            className={cn(
              "text-sm text-muted-foreground font-light leading-relaxed italic mb-4",
              showReadMore && "line-clamp-6",
            )}
          >
            &ldquo;{testimonial.quote}&rdquo;
          </p>
          {showReadMore && (
            <Dialog>
              <DialogTrigger asChild>
                <Button
                  variant="link"
                  className="h-auto p-0 text-xs text-primary font-light self-start"
                >
                  Ler depoimento completo
                </Button>
              </DialogTrigger>
              <DialogContent className="max-h-[85vh] overflow-y-auto">
                <DialogHeader>
                  <DialogTitle>{testimonial.name}</DialogTitle>
                  <DialogDescription>{testimonial.role}</DialogDescription>
                </DialogHeader>
                <p className="text-sm text-muted-foreground font-light leading-relaxed italic">
                  &ldquo;{testimonial.quote}&rdquo;
                </p>
              </DialogContent>
            </Dialog>
          )}
        </div>

        <div className="flex items-center gap-4 border-t border-border/40 pt-6 mt-auto">
          <img
            src={testimonial.image}
            alt={testimonial.name}
            loading="lazy"
            className="w-12 h-12 rounded-full object-cover grayscale hover:grayscale-0 transition-all duration-300 border border-border"
          />
          <div>
            <h4 className="font-serif font-medium text-sm text-foreground">
              {testimonial.name}
            </h4>
            <p className="text-xs text-muted-foreground font-light">
              {testimonial.role}
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

export default function Testimonials() {
  const items = getHomeTestimonials();
  const [api, setApi] = React.useState<CarouselApi>();
  const [current, setCurrent] = React.useState(1);
  const [snapCount, setSnapCount] = React.useState(items.length);
  const [canScroll, setCanScroll] = React.useState(false);
  const [reduceMotion, setReduceMotion] = React.useState(false);

  React.useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduceMotion(mq.matches);
    const handler = () => setReduceMotion(mq.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  React.useEffect(() => {
    if (!api) return;

    const update = () => {
      setCurrent(api.selectedScrollSnap() + 1);
      setSnapCount(api.scrollSnapList().length);
      setCanScroll(api.scrollSnapList().length > 1);
    };

    update();
    api.on("select", update);
    api.on("reInit", update);
    return () => {
      api.off("select", update);
      api.off("reInit", update);
    };
  }, [api, items.length]);

  return (
    <section className="py-24 border-t border-border/50 bg-background">
      <div className="container mx-auto px-4">
        <motion.div
          className="text-center max-w-2xl mx-auto mb-16"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: reduceMotion ? 0 : 0.5 }}
        >
          <span className="text-xs font-semibold tracking-widest text-primary uppercase block mb-3">
            Depoimentos
          </span>
          <h2 className="font-serif text-3xl md:text-4xl font-light tracking-tight mb-4">
            A Opinião de Quem{" "}
            <span className="italic font-normal">Alcançou o Topo</span>
          </h2>
          <p className="text-muted-foreground font-light text-sm md:text-base">
            Veja como transformamos a imagem e a autoconfiança de grandes líderes
            do mercado nacional.
          </p>
        </motion.div>

        <div className="relative max-w-6xl mx-auto px-10 md:px-14">
          <Carousel
            setApi={setApi}
            opts={{
              loop: true,
              align: "start",
              duration: reduceMotion ? 0 : 25,
            }}
            className="w-full"
            aria-label="Depoimentos de clientes"
          >
            <CarouselContent className="-ml-2 md:-ml-4">
              {items.map((testimonial) => (
                <CarouselItem
                  key={testimonial.id}
                  className="pl-2 md:pl-4 basis-full md:basis-1/2 lg:basis-1/3"
                >
                  <TestimonialCard testimonial={testimonial} />
                </CarouselItem>
              ))}
            </CarouselContent>
            {canScroll && (
              <>
                <CarouselPrevious className="border-border/60 bg-background/80 backdrop-blur-sm hover:bg-background" />
                <CarouselNext className="border-border/60 bg-background/80 backdrop-blur-sm hover:bg-background" />
              </>
            )}
          </Carousel>

          {canScroll && (
            <p
              className="text-center text-xs text-muted-foreground font-light tracking-widest mt-8 tabular-nums"
              aria-live="polite"
            >
              {current} / {snapCount}
            </p>
          )}
        </div>
      </div>
    </section>
  );
}