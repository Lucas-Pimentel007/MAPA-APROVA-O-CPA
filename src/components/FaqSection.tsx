import { useState } from "react";
import { FAQ_ITEMS } from "../data/landingData";
import { scrollToPlans } from "../utils/utm";
import { CtaButton } from "./CtaButton";
import { ChevronDownIcon } from "./Icons";

export function FaqSection() {
  const [openIndices, setOpenIndices] = useState<Record<number, boolean>>({});

  const toggleItem = (index: number) => {
    setOpenIndices((prev) => ({
      ...prev,
      [index]: !prev[index],
    }));
  };

  return (
    <section
      aria-labelledby="faq-heading"
      className="section-lazy w-full bg-[#193453] py-[32px] md:py-[54px]"
    >
      <div className="mx-auto max-w-[760px] px-4 md:px-6">
        <h2
          id="faq-heading"
          className="font-heading text-center text-[22px] md:text-[32px] font-extrabold uppercase leading-[1.15] text-white"
        >
          PERGUNTAS FREQUENTES
        </h2>

        <p className="mt-2 text-center text-[14px] md:text-[16px] text-white">
          Tire suas principais dúvidas sobre o material.
        </p>

        <div className="mt-6 flex flex-col gap-[8px]">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = Boolean(openIndices[idx]);
            const panelId = `faq-panel-${idx}`;
            const buttonId = `faq-button-${idx}`;

            return (
              <div
                key={item.question}
                className="overflow-hidden rounded-[6px] bg-white text-[#10253E]"
              >
                <button
                  id={buttonId}
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => toggleItem(idx)}
                  className="flex w-full cursor-pointer items-center justify-between gap-3 px-4 py-3.5 text-left text-[14px] md:text-[15px] font-semibold leading-[1.4] text-[#10253E] transition-colors duration-150 hover:bg-[#F6F6F6] focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#193453]"
                >
                  <span>{item.question}</span>
                  <ChevronDownIcon
                    className={`h-5 w-5 shrink-0 text-[#10253E] transition-transform duration-150 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  hidden={!isOpen}
                  className="border-t border-[#D7DDE5]/70 px-4 py-3 text-[14px] leading-[1.5] text-[#10253E]"
                >
                  {item.answer}
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-7 flex justify-center">
          <CtaButton onClick={scrollToPlans}>
            SIM, QUERO ME PREPARAR PARA A NOVA CPA!
          </CtaButton>
        </div>

        <p className="mt-4 text-center text-[12px] md:text-[13px] text-[#CBD5E1]">
          Material preparatório independente, sem vínculo oficial com a ANBIMA.
        </p>
      </div>
    </section>
  );
}
