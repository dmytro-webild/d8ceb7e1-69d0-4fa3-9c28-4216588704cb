import { motion, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import CardWheelSlider from "@/components/animation/CardWheelSlider";
import ScrambleLabel from "@/components/kit/ScrambleLabel";
import { useKitMotion } from "@/components/kit/kitMotion";
import Media from "@/components/kit/Media";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type Member = { name: string; role?: string; imageSrc: string; imageAlt?: string };

type TeamPixelPortraitsProps = {
  number?: string;
  title?: string;
  label?: string;
  items?: Member[];
  className?: string;
};

const PEXELS = (id: number) => `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=900`;

const DEFAULT_ITEMS: Member[] = [
  { name: "Lucia Ferreira", role: "Managing Partner", imageSrc: PEXELS(1239291) },
  { name: "Jonas Reid", role: "General Partner", imageSrc: PEXELS(220453) },
  { name: "Mara Voss", role: "Partner", imageSrc: PEXELS(1036623) },
  { name: "Marco Sousa", role: "Principal", imageSrc: PEXELS(6605421) },
];

const GLYPHS = " .:*+<>/oO#";
const PLUS = [0, 1, 0, 1, 1, 1, 0, 1, 0];
const LEFT = [0, 1, 0, 1, 0, 0, 0, 1, 0];
const RIGHT = [0, 1, 0, 0, 0, 1, 0, 1, 0];

const Pixels = ({ cells, className }: { cells: number[]; className?: string }) => (
  <div aria-hidden="true" className={cn("grid size-3 shrink-0 grid-cols-3 gap-px", className)}>
    {cells.map((on, index) => (
      <div key={index} className={on ? "bg-accent" : ""} />
    ))}
  </div>
);

const TeamPixelPortraits = ({ number = "06", title = "Team", label = "SEC-06", items = DEFAULT_ITEMS, className }: TeamPixelPortraitsProps) => {
  const reduce = useReducedMotion();
  const kit = useKitMotion();

  return (
    <section aria-label={title} className={cn("relative pb-[calc(var(--section-space)*0.78)] pt-[var(--section-space)] text-foreground", className)}>
      <div className="mx-auto w-[var(--container)]">
        <div className="flex flex-col items-center text-center">
          <ScrambleLabel
            text={number}
            chars={GLYPHS}
            duration={0.5}
            className="text-[length:var(--text-h3)] leading-none text-accent"
          />
          <div className="relative mt-[0.5rem] w-full py-[0.35em] text-[length:var(--text-h1)]">
            <motion.div
              aria-hidden="true"
              initial={reduce ? false : { scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, ease: kit.ease }}
              className="absolute inset-x-0 top-0 h-px origin-center bg-border"
            />
            <div className="overflow-hidden pb-[0.15em] -mb-[0.15em]">
              <motion.h2
                initial={reduce ? false : { y: "100%" }}
                whileInView={{ y: "0%" }}
                viewport={{ once: true }}
                transition={{ duration: kit.base, ease: kit.ease, delay: 0.3 }}
                className="text-balance uppercase leading-[var(--heading-leading)] tracking-[var(--heading-tracking)]"
              >
                {title}
              </motion.h2>
            </div>
            <motion.div
              aria-hidden="true"
              initial={reduce ? false : { scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, ease: kit.ease }}
              className="absolute inset-x-0 bottom-0 h-px origin-center bg-border"
            />
            {label && (
              <ScrambleLabel
                text={label}
                chars={GLYPHS}
                duration={0.5}
                className="absolute bottom-[0.3rem] left-0 hidden whitespace-nowrap text-[length:var(--text-label)] uppercase leading-none tracking-[var(--label-tracking)] text-muted-foreground lg:block"
              />
            )}
          </div>
        </div>
      </div>

      <CardWheelSlider
        items={items.map((item) => ({ title: item.name, description: item.role ?? "", imageSrc: item.imageSrc }))}
        className="mt-[clamp(1.5rem,3vw,3rem)] gap-[var(--wheel-gap)] pb-0 pt-0 [--team-card:clamp(14rem,22vw,19rem)] [--wheel-gap:calc(var(--team-card)*0.21+1.25rem)] md:[--wheel-gap:calc(var(--team-card)*0.33+2.5rem)] [mask-image:linear-gradient(to_right,transparent,black_4%,black_96%,transparent),linear-gradient(to_bottom,black_calc(100%_+_0.5rem_-_var(--wheel-gap)),transparent_calc(100%_-_0.25rem)),linear-gradient(to_right,transparent_calc(50%_-_10rem),black_calc(50%_-_9.5rem),black_calc(50%_+_9.5rem),transparent_calc(50%_+_10rem))] [mask-composite:intersect,add] [mask-position:0_0,0_0,0_100%] [mask-repeat:no-repeat] [mask-size:100%_100%,100%_calc(100%_-_2.625rem),100%_2.625rem] md:pb-0 md:pt-[clamp(1rem,2vw,2rem)] md:[mask-image:linear-gradient(to_right,transparent,black_4%,black_96%,transparent),linear-gradient(to_bottom,black_calc(100%_+_0.5rem_-_var(--wheel-gap)),transparent_calc(100%_-_0.25rem)),linear-gradient(to_right,transparent_calc(50%_-_10rem),black_calc(50%_-_9.5rem),black_calc(50%_+_9.5rem),transparent_calc(50%_+_10rem))]"
        maskControls
        introStagger={0.03}
        introStart="top bottom"
        controlsDelay={0.25}
        renderItem={(index) => {
          const item = items[index];
          return (
            <div className="kit-card w-[var(--team-card)] p-[clamp(0.75rem,1.2vw,1rem)]">
              <div className="relative aspect-[3/4] w-full overflow-hidden bg-background">
                <Media src={item.imageSrc} alt={item.imageAlt ?? item.name} draggable={false} loading="eager" decoding="async" className="absolute inset-0 size-full object-cover" />
                <Pixels cells={PLUS} className="absolute right-3 top-3" />
                <div className="absolute inset-x-[clamp(0.5rem,0.8vw,0.75rem)] bottom-[clamp(0.5rem,0.8vw,0.75rem)] flex flex-col gap-1 bg-card p-[clamp(0.75rem,1.2vw,1rem)]">
                  <div className="bg-card">
                    <h3 className="text-[length:var(--text-body)] uppercase leading-[1.05] tracking-[var(--heading-tracking)] text-card-foreground [overflow-wrap:anywhere]">{item.name}</h3>
                  </div>
                  {item.role && (
                    <div className="bg-card">
                      <p className="text-[length:var(--text-small)] uppercase leading-[1.1] text-muted-foreground">{item.role}</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          );
        }}
        renderControls={({ prev, next, goTo, active, count }) => (
          <>
            <button type="button" aria-label="Previous" onClick={prev} className="relative grid size-[2.125rem] place-items-center bg-card">
              <Pixels cells={LEFT} />
            </button>
            <div className="relative flex flex-wrap items-center justify-center gap-2">
              {Array.from({ length: count }, (_, index) => (
                <button
                  key={index}
                  type="button"
                  aria-label={`Go to ${index + 1}`}
                  aria-current={index === active}
                  onClick={() => goTo(index)}
                  className={cn("size-3 border border-accent transition-colors duration-300", index === active ? "bg-accent" : "bg-transparent")}
                />
              ))}
            </div>
            <button type="button" aria-label="Next" onClick={next} className="relative grid size-[2.125rem] place-items-center bg-card">
              <Pixels cells={RIGHT} />
            </button>
          </>
        )}
      />
    </section>
  );
};

export default TeamPixelPortraits;
