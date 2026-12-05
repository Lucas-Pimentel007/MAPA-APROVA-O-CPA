import { useEffect, useState } from "react";
import { CONFIG } from "../config";
import { CheckIcon } from "./Icons";
import { BASIC_PLAN_BENEFITS, COMPLETE_PLAN_BENEFITS } from "../data/landingData";
import { buildCheckoutUrl } from "../utils/utm";
import { CtaButton } from "./CtaButton";
import { SmartImage } from "./SmartImage";

interface PlansSectionProps {
  onOpenUpgradeModal: (triggerEl: HTMLButtonElement) => void;
}

export function PlansSection({ onOpenUpgradeModal }: PlansSectionProps) {
  const [completeCheckoutUrl, setCompleteCheckoutUrl] = useState<string>(
    CONFIG.checkout.planoCompleto2790
  );

  useEffect(() => {
    setCompleteCheckoutUrl(buildCheckoutUrl(CONFIG.checkout.planoCompleto2790));
  }, []);

  return (
    <section
      id="planos"
      aria-labelledby="planos-heading"
      className="section-lazy w-full bg-[#10253E] py-[32px] md:py-[54px]"
    >
      <div className="mx-auto max-w-[850px] px-4 md:px-6">
        <p className="font-heading text-center text-[12px] font-bold uppercase tracking-[0.06em] text-[#C4F331]">
          OFERTA ESPECIAL
        </p>

        <h2
          id="planos-heading"
          className="font-heading mx-auto mt-2 max-w-[760px] text-center text-[22px] md:text-[32px] font-extrabold uppercase leading-[1.12] text-white"
        >
          ESCOLHA COMO VOCÊ QUER ESTUDAR PARA A NOVA CPA!
        </h2>

        <p className="mt-2.5 text-center text-[13px] md:text-[14px] text-white">
          Acesso imediato • Pagamento seguro • Material digital
        </p>

        <div className="mt-7 flex flex-col items-center justify-center gap-[20px] md:flex-row md:items-start">
          {/* PLANO BÁSICO */}
          <article className="w-full max-w-[380px] rounded-[12px] bg-[#F6F6F6] p-[20px] text-[#10253E] shadow-[0_6px_18px_rgba(0,0,0,0.16)]">
            <h3 className="font-heading text-center text-[20px] md:text-[22px] font-extrabold text-[#10253E]">
              Plano Básico
            </h3>

            <div className="mx-auto mt-3 w-[240px] sm:w-[260px] max-w-full">
              <SmartImage
                src={CONFIG.imagens.planoBasico}
                alt="Mockup do Plano Básico — 60 Fichas Visuais Nova CPA"
                placeholderLabel="Mockup Plano Básico"
                aspectClassName="aspect-square"
                className="aspect-square w-full object-contain"
                width={260}
                height={260}
                loading="lazy"
                decoding="async"
              />
            </div>

            <p className="mt-3 text-center text-[14px] md:text-[15px] text-[#10253E]">
              O material essencial para organizar seus estudos para a Nova CPA.
            </p>

            <ul className="mt-4 space-y-2 text-left text-[14px] font-medium text-[#10253E]">
              {BASIC_PLAN_BENEFITS.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-[#2DC544]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-5 text-center">
              <p className="text-[15px] font-semibold text-[#64748B] line-through">
                R$ 39,90
              </p>
              <p className="font-heading mt-0.5 text-[40px] md:text-[48px] font-black leading-[1.05] text-[#2DC544]">
                R$ 17,90
              </p>
              <p className="mt-1 text-[14px] font-semibold text-[#10253E]">
                ou 3x de R$6,47 no cartão
              </p>
            </div>

            <div className="mt-5">
              <CtaButton
                fullWidth
                onClick={(e) => onOpenUpgradeModal(e.currentTarget)}
              >
                QUERO O PLANO BÁSICO
              </CtaButton>
            </div>
          </article>

          {/* PLANO COMPLETO */}
          <article className="w-full max-w-[380px] overflow-hidden rounded-[12px] border-[3px] border-[#2DC544] bg-white text-[#10253E] shadow-[0_12px_28px_rgba(0,0,0,0.28)]">
            {/* Imagem preenchendo todo o cabeçalho do card */}
            {CONFIG.imagens.planoCompletoTopo ? (
              <div className="w-full border-b-2 border-[#2DC544] bg-[#193453]">
                <SmartImage
                  src={CONFIG.imagens.planoCompletoTopo}
                  alt="Plano Completo"
                  placeholderLabel="Banner Topo Plano Completo"
                  aspectClassName="aspect-auto"
                  className="block h-auto w-full object-cover"
                  loading="lazy"
                  decoding="async"
                />
              </div>
            ) : null}

            <div className="p-[20px]">
              <div className="flex justify-center">
                <span className="font-heading inline-block rounded-full bg-[#EF2626] px-3 py-1 text-[11px] font-bold uppercase tracking-[0.04em] text-white">
                  6 BÔNUS EXCLUSIVOS
                </span>
              </div>

              <h3 className="font-heading mt-3 text-center text-[22px] md:text-[24px] font-extrabold text-[#10253E]">
                Plano Completo
              </h3>

              <p className="mt-1 text-center text-[14px] font-bold text-[#2DC544]">
                Sua preparação com todos os materiais
              </p>

              <div className="mx-auto mt-3 w-[250px] sm:w-[270px] max-w-full">
                <SmartImage
                  src={CONFIG.imagens.planoCompleto}
                  alt="Mockup do Plano Completo — Mapa da Aprovação com 6 Bônus Exclusivos"
                  placeholderLabel="Mockup Plano Completo"
                  aspectClassName="aspect-square"
                  className="aspect-square w-full object-contain"
                  width={270}
                  height={270}
                  loading="lazy"
                  decoding="async"
                />
              </div>

              <ul className="mt-4 space-y-2 text-left text-[14px] font-medium text-[#10253E]">
                {COMPLETE_PLAN_BENEFITS.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-[#2DC544]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-5 text-center">
                <p className="text-[15px] font-semibold text-[#64748B] line-through">
                  R$ 59,90
                </p>
                <p className="font-heading mt-0.5 text-[42px] md:text-[52px] font-black leading-[1.05] text-[#2DC544]">
                  R$ 27,90
                </p>
                <p className="mt-1 text-[14px] font-semibold text-[#10253E]">
                  ou 3x de R$10,08 no cartão
                </p>
              </div>

              <div className="mt-5">
                <CtaButton
                  fullWidth
                  href={completeCheckoutUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-checkout-link="true"
                >
                  QUERO O PLANO COMPLETO
                </CtaButton>
              </div>

              <p className="mt-2.5 text-center text-[12px] font-medium text-[#10253E]/80">
                Pagamento único, sem mensalidades.
              </p>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
