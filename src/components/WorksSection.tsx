import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import useEmblaCarousel from "embla-carousel-react";
import { ChevronLeft, ChevronRight, MoveHorizontal, X } from "lucide-react";
import { designWorks, type DesignWork } from "@/data/designWorks";
import VideoShowcaseSection from "./VideoShowcaseSection";
import { usePreferences } from "@/lib/preferences";

const WorksSection = () => {
  const { t, language } = usePreferences();
  const [selectedWork, setSelectedWork] = useState<DesignWork | null>(null);
  const [previewSize, setPreviewSize] = useState<{ width: number; height: number } | null>(null);
  const [showCarouselHint, setShowCarouselHint] = useState(false);
  const [showAll, setShowAll] = useState(false);
  const carouselPointerStartX = useRef<number | null>(null);
  const [galleryRef, galleryApi] = useEmblaCarousel({
    align: "start",
    containScroll: "trimSnaps",
    duration: 28,
    loop: false,
    watchDrag: Boolean(selectedWork && selectedWork.images.length > 1),
  });

  useEffect(() => {
    if (!selectedWork || !galleryApi) return;
    galleryApi.reInit();
    galleryApi.scrollTo(0, true);
  }, [selectedWork, galleryApi]);

  useEffect(() => {
    if (!selectedWork) {
      setPreviewSize(null);
      return;
    }

    let cancelled = false;
    const image = new Image();
    image.onload = () => {
      if (cancelled) return;
      const maxWidth = Math.min(window.innerWidth * 0.88, 640);
      const maxHeight = window.innerHeight * 0.7;
      const scale = Math.min(maxWidth / image.naturalWidth, maxHeight / image.naturalHeight, 1);
      setPreviewSize({
        width: Math.round(image.naturalWidth * scale),
        height: Math.round(image.naturalHeight * scale),
      });
    };
    image.src = selectedWork.images[0];

    return () => {
      cancelled = true;
    };
  }, [selectedWork]);

  useEffect(() => {
    if (!selectedWork) return;
    const previousHtmlOverflow = document.documentElement.style.overflow;
    const previousBodyOverflow = document.body.style.overflow;
    document.documentElement.style.overflow = "hidden";
    document.body.style.overflow = "hidden";
    window.dispatchEvent(new CustomEvent("portfolio:scroll-lock", { detail: true }));

    return () => {
      document.documentElement.style.overflow = previousHtmlOverflow;
      document.body.style.overflow = previousBodyOverflow;
      window.dispatchEvent(new CustomEvent("portfolio:scroll-lock", { detail: false }));
    };
  }, [selectedWork]);

  const openWork = (work: DesignWork) => {
    setPreviewSize(null);
    setShowCarouselHint(work.type === "carrossel");
    carouselPointerStartX.current = null;
    setSelectedWork(work);
  };

  const moveDesign = (direction: number) => {
    if (!selectedWork) return;
    const currentIndex = designWorks.findIndex((work) => work.id === selectedWork.id);
    const nextIndex = (currentIndex + direction + designWorks.length) % designWorks.length;
    openWork(designWorks[nextIndex]);
  };

  return (
    <section id="works" className="relative py-16 md:py-24">
      <div className="section-container">
        <VideoShowcaseSection />

        <div className="design-showcase">
          <div className="showcase-heading">
            <div>
              <h2>{language === "en-US" ? <>Design <mark>showcase</mark></> : <>Vitrine de <mark>Design</mark></>}</h2>
            </div>
          </div>
          <div className="design-mosaic">
            {designWorks.slice(0, showAll ? designWorks.length : 5).map((work) => (
              <button data-sound key={work.id} onClick={() => openWork(work)} className="design-tile group">
                <img src={work.thumbnail} alt={work.title} loading="lazy" className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
              </button>
            ))}
          </div>
          {designWorks.length > 5 && <div className="design-more">
            <button type="button" data-sound onClick={() => setShowAll(!showAll)}>
              {showAll ? (language === "en-US" ? "Show less" : "Ver menos") : (language === "en-US" ? "View more designs" : "Ver mais designs")}
              <ChevronRight size={17}/>
            </button>
          </div>}
        </div>
      </div>

      {selectedWork && (
        <div className="fixed inset-0 z-[100] flex flex-col items-center justify-center gap-4 bg-black/90 p-3 backdrop-blur-sm" onMouseDown={(event) => event.target === event.currentTarget && setSelectedWork(null)}>
          {previewSize && (
            <div className="design-lightbox relative overflow-hidden border border-white/10 bg-black shadow-2xl" style={{ width: previewSize.width, height: previewSize.height }}>
              <button type="button" aria-label={t("Fechar imagem")} onClick={() => setSelectedWork(null)} className="absolute right-2 top-2 z-20 grid h-10 w-10 place-items-center rounded-full bg-black/65 text-white backdrop-blur-sm transition hover:bg-black/85"><X className="h-5 w-5" /></button>
              <div
                ref={galleryRef}
                className={`gallery-preview-track h-full overflow-hidden ${selectedWork.images.length > 1 ? "cursor-grab active:cursor-grabbing" : "cursor-default"}`}
                onPointerDown={(event) => {
                  if (selectedWork.type === "carrossel") carouselPointerStartX.current = event.clientX;
                }}
                onPointerMove={(event) => {
                  if (carouselPointerStartX.current === null) return;
                  if (Math.abs(event.clientX - carouselPointerStartX.current) > 10) {
                    setShowCarouselHint(false);
                    carouselPointerStartX.current = null;
                  }
                }}
                onPointerUp={() => { carouselPointerStartX.current = null; }}
                onPointerCancel={() => { carouselPointerStartX.current = null; }}
              >
                <div className="flex h-full touch-pan-y">
                  {selectedWork.images.map((image, index) => (
                    <div key={image} className="flex h-full min-w-0 flex-[0_0_100%] items-center justify-center">
                      <img src={image} alt={`${selectedWork.title} ${index + 1}`} className="h-full w-full select-none object-contain" draggable={false} />
                    </div>
                  ))}
                </div>
              </div>
              <AnimatePresence>
                {selectedWork.type === "carrossel" && showCarouselHint && (
                  <motion.div
                    initial={{ opacity: 0, x: 28, y: "-50%", scale: 0.72 }}
                    animate={{
                      opacity: 1,
                      x: 0,
                      y: "-50%",
                      scale: [1, 1.045, 1],
                      boxShadow: [
                        "0 18px 45px -18px rgba(99,102,241,.55)",
                        "0 22px 58px -12px rgba(99,102,241,.9)",
                        "0 18px 45px -18px rgba(99,102,241,.55)",
                      ],
                    }}
                    exit={{ opacity: 0, x: 22, y: "-50%", scale: 0.86 }}
                    transition={{
                      opacity: { duration: 0.28 },
                      x: { type: "spring", stiffness: 260, damping: 20 },
                      scale: { delay: 0.35, duration: 1.8, repeat: Infinity, ease: "easeInOut" },
                      boxShadow: { delay: 0.35, duration: 1.8, repeat: Infinity, ease: "easeInOut" },
                    }}
                    className="pointer-events-none absolute right-3 top-1/2 z-10 flex max-w-36 flex-col items-center gap-1.5 rounded-2xl border border-white/35 bg-gradient-to-br from-primary/95 to-sky-800/95 px-4 py-3 text-center text-white backdrop-blur-xl"
                  >
                    <motion.div animate={{ x: [-3, 3, -3] }} transition={{ duration: 1.15, repeat: Infinity, ease: "easeInOut" }}>
                      <MoveHorizontal className="h-6 w-6" />
                    </motion.div>
                    <span className="text-[10px] font-extrabold uppercase tracking-[0.14em]">{t("Post interativo")}</span>
                    <span className="text-[11px] font-medium leading-4 text-white/85">{t("Arraste para o lado")}</span>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          )}
          <div className="flex w-full max-w-xl items-center justify-between gap-3">
            <button type="button" onClick={() => moveDesign(-1)} className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-black/50 px-4 py-2.5 text-sm font-medium text-white backdrop-blur transition hover:border-white/40 hover:bg-white/10">
              <ChevronLeft className="h-4 w-4" />
              {t("Design anterior")}
            </button>
            <button type="button" onClick={() => moveDesign(1)} className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-black/50 px-4 py-2.5 text-sm font-medium text-white backdrop-blur transition hover:border-white/40 hover:bg-white/10">
              {t("Próximo design")}
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}
    </section>
  );
};

export default WorksSection;
