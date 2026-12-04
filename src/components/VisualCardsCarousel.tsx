import { useEffect, useRef, useState } from "react";
import { CONFIG } from "../config";
import { SmartImage } from "./SmartImage";

export function VisualCardsCarousel() {
  const firstGroupRef = useRef<HTMLDivElement>(null);
  const [durationSeconds, setDurationSeconds] = useState<number>(76);

  useEffect(() => {
    const groupEl = firstGroupRef.current;
    if (!groupEl) return;

    const updateDuration = () => {
      const width = groupEl.getBoundingClientRect().width;
      if (width > 0) {
        // Mantém velocidade constante de aproximadamente 30px por segundo
        setDurationSeconds(Number((width / 30).toFixed(2)));
      }
    };

    updateDuration();

    const observer = new ResizeObserver(() => {
      updateDuration();
    });
    observer.observe(groupEl);

    return () => observer.disconnect();
  }, []);

  const cards = CONFIG.imagens.fichasCarrossel;

  const renderGroup = (isDuplicate: boolean) => (
    <div
      ref={isDuplicate ? undefined : firstGroupRef}
      className="carousel-group"
      aria-hidden={isDuplicate ? true : undefined}
    >
      {cards.map((url, idx) => (
        <div key={`${isDuplicate ? "dup" : "main"}-${idx}`} className="carousel-item">
          <SmartImage
            src={url}
            alt={isDuplicate ? "" : `Ficha visual ${idx + 1} do Mapa da Aprovação — Nova CPA`}
            placeholderLabel={`Ficha ${String(idx + 1).padStart(2, "0")}`}
            aspectClassName="aspect-[210/297]"
            className="h-full w-full object-contain"
            width={220}
            height={311}
            loading="lazy"
            decoding="async"
          />
        </div>
      ))}
    </div>
  );

  return (
    <section
      aria-label="Demonstração das fichas visuais"
      className="section-lazy w-full bg-[#10253E] py-[32px] md:py-[54px]"
    >
      <div className="mx-auto max-w-[1100px] px-4 md:px-6">
        <h2 className="font-heading mx-auto mb-6 max-w-[760px] text-center text-[22px] md:text-[30px] font-extrabold uppercase leading-[1.15] text-white">
          VEJA COMO ESTUDAR OS ASSUNTOS DA NOVA CPA COM EXPLICAÇÕES VISUAIS E EXEMPLOS RESOLVIDOS
        </h2>
      </div>

      <div className="carousel-viewport">
        <div
          className="carousel-track"
          style={{ animationDuration: `${durationSeconds}s` }}
        >
          {renderGroup(false)}
          {renderGroup(true)}
        </div>
      </div>
    </section>
  );
}
