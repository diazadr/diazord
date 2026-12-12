"use client";

import { motion } from "framer-motion";
import { useEffect, useState, useCallback } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { Code2, Cpu, Smartphone, Settings, Database, Globe } from "lucide-react";
import { useTranslations } from "next-intl";
import SectionHeading from "./ui/SectionHeading";
import { CHAMFER, CHAMFER_ICON } from "./ui/ChamferCard";

const icons = [Code2, Cpu, Smartphone, Settings, Database, Globe];

export default function CallToAction() {
  const t = useTranslations("cta");
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: false, align: "start" });
  const [activeIndex, setActiveIndex] = useState(0);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setActiveIndex(emblaApi.selectedScrollSnap());
  }, [emblaApi, setActiveIndex]);

  useEffect(() => {
    if (!emblaApi) return;
    onSelect();
    emblaApi.on("select", onSelect);
    emblaApi.on("reInit", onSelect);
  }, [emblaApi, onSelect]);

  const snapTo = (index: number) => {
    if (emblaApi) emblaApi.scrollTo(index);
  };

  return (
    <section id="solutions" className="py-28 md:py-36 bg-white dark:bg-slate-900 overflow-hidden">
      <div className="max-w-[1536px] mx-auto px-6 md:px-12">
        <SectionHeading title={t("title")} subtitle={t("subtitle")} />

        <div className="relative">
          <div className="overflow-hidden" ref={emblaRef}>
            <div className="flex gap-8 cursor-grab active:cursor-grabbing">
              {(t.raw("items") as Array<any>).map((item, i) => {
              const Icon = icons[i % icons.length];

              return (
                <motion.div
                  key={i}
                  className="min-w-[360px] md:min-w-[440px] bg-blue-950/10 p-[1px] shadow-sm flex flex-col select-none"
                  style={{ clipPath: CHAMFER }}
                  whileHover={{
                    y: -8,
                    boxShadow: "0 20px 50px rgba(23,37,84,0.1)",
                    transition: { duration: 0.25 },
                  }}
                >
                  <div className="bg-white dark:bg-slate-800 p-10 md:p-12 flex flex-col flex-grow" style={{ clipPath: CHAMFER }}>
                    <div className="w-16 h-16 bg-blue-950 flex items-center justify-center text-white mb-7" style={{ clipPath: CHAMFER_ICON }}>
                      <Icon size={30} />
                    </div>
                    <h3 className="font-bold font-heading text-blue-950 dark:text-white text-xl md:text-2xl mb-4">
                      {item.title}
                    </h3>
                    <p className="text-lg text-gray-500 dark:text-slate-400 leading-relaxed flex-grow">
                      {item.description}
                    </p>
                    <div className="mt-5 flex items-center gap-2">
                      <div className="h-0.5 flex-1 bg-slate-100 dark:bg-slate-700 rounded-full overflow-hidden">
                        <motion.div
                          className="h-full bg-[#194581] rounded-full"
                          initial={{ width: 0 }}
                          whileInView={{ width: "100%" }}
                          viewport={{ once: false }}
                          transition={{ duration: 1, delay: i * 0.15 }}
                        />
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
            </div>
          </div>

          <div className="flex items-center justify-center gap-2 mt-8">
            {(t.raw("items") as Array<any>).map((_, i) => (
              <button
                key={i}
                onClick={() => snapTo(i)}
                className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                  activeIndex === i
                    ? "w-8 bg-blue-950"
                    : "w-2 bg-blue-950/20 hover:bg-blue-950/40"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
