import { Suspense, lazy, useEffect, useState } from "react";
import { CONFIG } from "./config";
import {
  ACCESS_STEPS,
  BONUS_ITEMS,
  DELIVERABLE_TOPICS,
  TARGET_AUDIENCE_CARDS,
  WHAT_YOU_FIND_BLOCKS,
} from "./data/landingData";
import { scrollToPlans, syncCheckoutUrlsWithSearchParams } from "./utils/utm";
import { CtaButton } from "./components/CtaButton";
import { FaqSection } from "./components/FaqSection";
import { CheckIcon } from "./components/Icons";
import { PlansSection } from "./components/PlansSection";
import { SmartImage } from "./components/SmartImage";
import { VisualCardsCarousel } from "./components/VisualCardsCarousel";

const UpgradeModal = lazy(() => import("./components/UpgradeModal"));

function HeroSocialImages() {
  const urls = [
    CONFIG.imagens.social01,
    CONFIG.imagens.social02,
    CONFIG.imagens.social03,
  ].filter((u) => u.trim().length > 0);

  const [isWideSingle, setIsWideSingle] = useState(false);

  if (urls.length === 0) {
    if (!import.meta.env.DEV) {
      return null;
    }

    return (
      <div className="mt-4 flex items-center justify-center" aria-hidden="true">
        {[1, 2, 3].map((idx) => (
          <div
            key={idx}
            className="flex h-[36px] w-[36px] -ml-2 first:ml-0 items-center justify-center rounded-full border-2 border-white bg-[#E7ECF2] text-[9px] font-semibold text-[#10253E]"
          >
            S0{idx}
          </div>
        ))}
      </div>
    );
  }

  if (urls.length === 1) {
    return (
      <div className="mt-4 flex items-center justify-center">
        <SmartImage
          src={urls[0]}
          alt="Estudantes e materiais de preparação"
          placeholderLabel="Social 01"
          aspectClassName="aspect-square"
          className={
            isWideSingle
              ? "h-[36px] w-auto max-w-[140px] object-contain"
              : "h-[36px] w-[36px] rounded-full border-2 border-white object-cover"
          }
          loading="eager"
          decoding="async"
          onImageLoad={(w, h) => {
            if (w > h * 1.2) {
              setIsWideSingle(true);
            }
          }}
        />
      </div>
    );
  }

  return (
    <div className="mt-4 flex items-center justify-center">
      {urls.map((url, idx) => (
        <SmartImage
          key={url + idx}
          src={url}
          alt={`Imagem complementar ${idx + 1}`}
          placeholderLabel={`Social 0${idx + 1}`}
          aspectClassName="aspect-square"
          className="h-[36px] w-[36px] -ml-2 first:ml-0 rounded-full border-2 border-white object-cover"
          loading="eager"
          decoding="async"
        />
      ))}
    </div>
  );
}

export default function App() {
  const [isUpgradeModalOpen, setIsUpgradeModalOpen] = useState(false);
  const [modalTriggerEl, setModalTriggerEl] = useState<HTMLButtonElement | null>(null);

  useEffect(() => {
    syncCheckoutUrlsWithSearchParams();
  }, [isUpgradeModalOpen]);

  const handleOpenUpgradeModal = (triggerEl: HTMLButtonElement) => {
    setModalTriggerEl(triggerEl);
    setIsUpgradeModalOpen(true);
  };

  const handleCloseUpgradeModal = () => {
    setIsUpgradeModalOpen(false);
  };

  return (
    <main className="min-h-screen w-full">
      {/* 1. FAIXA SUPERIOR VERMELHA */}
      <div className="flex min-h-[30px] w-full items-center justify-center bg-[#EF2626] px-4 py-1 text-center">
        <p className="font-heading text-[11px] sm:text-[12px] font-bold uppercase tracking-[0.04em] text-white">
          PREPARE-SE PARA A NOVA CPA!
        </p>
      </div>

      {/* 2. HERO — APRESENTAÇÃO PRINCIPAL */}
      <section className="w-full bg-[#193453] py-[34px] md:py-[52px]">
        <div className="mx-auto flex max-w-[1100px] flex-col items-center px-4 md:px-6 text-center">
          <h1 className="font-heading max-w-[820px] text-[34px] sm:text-[46px] md:text-[60px] font-black uppercase leading-[1.06] tracking-[-0.01em] text-white">
            <span className="block">MAPA DA APROVAÇÃO</span>
            <span className="block">NOVA CPA</span>
          </h1>

          <p className="font-heading mt-[12px] max-w-[660px] text-[16px] sm:text-[20px] md:text-[25px] font-extrabold uppercase leading-[1.2] text-[#C4F331]">
            ESTUDE, COMPREENDA E MEMORIZE OS CONTEÚDOS DA NOVA CPA COM 60 FICHAS VISUAIS E EXEMPLOS PRÁTICOS!
          </p>

          <div className="mt-[18px] w-[90%] max-w-[380px] md:max-w-[450px]">
            <SmartImage
              src={CONFIG.imagens.heroMockupCompleto}
              srcSet={CONFIG.imagens.heroMockupSrcSet}
              sizes="(max-width: 767px) 90vw, 450px"
              alt="Mockup completo do Mapa da Aprovação Nova CPA com 60 fichas visuais e 6 bônus"
              placeholderLabel="Mockup Principal (1:1)"
              aspectClassName="aspect-square"
              className="aspect-square h-auto w-full object-contain"
              width={450}
              height={450}
              loading="eager"
              fetchPriority="high"
              decoding="sync"
            />
          </div>

          <div className="mt-5 max-w-[680px] text-[14px] sm:text-[15px] md:text-[16px] leading-[1.5] text-white">
            <p>
              Prepare-se para a Nova CPA da ANBIMA com{" "}
              <strong className="font-bold text-white">60 fichas visuais</strong>, explicações
              objetivas, tabelas comparativas, exemplos resolvidos e questões comentadas. Estude
              pelo celular, computador ou imprima para facilitar suas revisões.
            </p>
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-center gap-2.5">
            <span className="font-heading inline-block rounded-[30px] bg-[#C4F331] px-3.5 py-1 text-[10px] sm:text-[12px] font-bold uppercase text-[#10253E]">
              ACESSO IMEDIATO
            </span>
            <span className="font-heading inline-block rounded-[30px] bg-[#C4F331] px-3.5 py-1 text-[10px] sm:text-[12px] font-bold uppercase text-[#10253E]">
              PDF PARA IMPRIMIR
            </span>
          </div>

          <p className="mt-3 text-[12px] sm:text-[13px] text-white">
            Material digital • Pagamento seguro • Acesso imediato
          </p>

          <div className="mt-4 flex w-full justify-center">
            <CtaButton onClick={scrollToPlans}>
              QUERO ACESSAR MEU MAPA DA APROVAÇÃO →
            </CtaButton>
          </div>

          <HeroSocialImages />

          <p className="font-heading mt-3 text-[12px] sm:text-[13px] font-bold uppercase tracking-[0.02em] text-[#C4F331]">
            UMA FORMA MAIS VISUAL E ORGANIZADA DE ESTUDAR PARA A NOVA CPA.
          </p>
        </div>
      </section>

      {/* 3. DEMONSTRAÇÃO DAS FICHAS VISUAIS COM CARROSSEL AUTOMÁTICO */}
      <VisualCardsCarousel />

      {/* 4. O QUE VOCÊ ENCONTRA NO MATERIAL */}
      <section className="section-lazy w-full bg-[#193453] py-[32px] md:py-[54px]">
        <div className="mx-auto max-w-[950px] px-4 md:px-6">
          <h2 className="font-heading mx-auto mb-[26px] md:mb-[30px] max-w-[760px] text-center text-[22px] md:text-[31px] font-extrabold uppercase leading-[1.15] text-white">
            O QUE VOCÊ ENCONTRA NO MAPA DA APROVAÇÃO NOVA CPA?
          </h2>

          <div className="grid grid-cols-1 items-center gap-[28px] md:grid-cols-[45%_1fr] md:gap-[36px]">
            <div>
              <SmartImage
                src={CONFIG.imagens.homemComMaterial}
                alt="Pessoa em escrivaninha segurando o material impresso Mapa da Aprovação — Nova CPA"
                placeholderLabel="Homem segurando o produto (3:4)"
                aspectClassName="aspect-[3/4]"
                className="aspect-[3/4] w-full rounded-[12px] object-cover"
                width={428}
                height={570}
                loading="lazy"
                decoding="async"
              />
            </div>

            <div className="space-y-[18px] text-left">
              {WHAT_YOU_FIND_BLOCKS.map((block) => (
                <div key={block.title}>
                  <h3 className="font-heading text-[16px] md:text-[19px] font-bold leading-[1.25] text-[#C4F331]">
                    {block.title}
                  </h3>
                  <p className="mt-1 text-[14px] md:text-[15.5px] leading-[1.5] text-white">
                    {block.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. ORGANIZE SUA PREPARAÇÃO */}
      <section className="section-lazy w-full bg-[#F6F6F6] py-[32px] md:py-[54px]">
        <div className="mx-auto flex max-w-[760px] flex-col items-center px-4 md:px-6 text-center">
          <h2 className="font-heading text-[22px] md:text-[31px] font-extrabold uppercase leading-[1.15] text-[#10253E]">
            ORGANIZE SUA PREPARAÇÃO PARA A NOVA CPA
          </h2>

          <div className="mt-4 max-w-[720px] space-y-[12px] text-[14px] md:text-[16px] leading-[1.55] text-[#10253E]">
            <p>
              Estudar para uma certificação financeira pode parecer complicado quando você precisa
              lidar com apostilas extensas, conceitos técnicos e informações espalhadas por
              diferentes fontes.
            </p>
            <p>
              O Mapa da Aprovação — Nova CPA foi desenvolvido para tornar esse processo mais
              organizado, visual e prático.
            </p>
            <p>
              Com 60 fichas de estudo, você pode compreender os assuntos por etapas, revisar
              conceitos importantes, identificar suas dificuldades e praticar com questões
              comentadas.
            </p>
            <p>
              Tenha um material de apoio para consultar durante toda a sua preparação, sem precisar
              começar suas revisões do zero.
            </p>
          </div>

          <div className="mt-6 flex w-full justify-center">
            <CtaButton onClick={scrollToPlans}>QUERO ORGANIZAR MEUS ESTUDOS →</CtaButton>
          </div>
        </div>
      </section>

      {/* 6. PARA QUEM É O MATERIAL */}
      <section className="section-lazy w-full bg-[#193453] py-[32px] md:py-[54px]">
        <div className="mx-auto max-w-[850px] px-4 md:px-6">
          <h2 className="font-heading mx-auto mb-6 max-w-[760px] text-center text-[22px] md:text-[31px] font-extrabold uppercase leading-[1.15] text-white">
            ESTE MATERIAL FOI DESENVOLVIDO PARA QUEM DESEJA:
          </h2>

          <div className="grid grid-cols-1 gap-[12px] md:grid-cols-2">
            {TARGET_AUDIENCE_CARDS.map((text) => (
              <div
                key={text}
                className="flex h-full items-start gap-3 rounded-[6px] border border-[#C4F331] bg-[#10253E]/30 p-[18px]"
              >
                <CheckIcon className="mt-0.5 h-5 w-5 shrink-0 text-[#C4F331]" />
                <p className="text-[14px] md:text-[15px] font-medium leading-[1.5] text-white">
                  {text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. TUDO O QUE VOCÊ VAI RECEBER */}
      <section className="section-lazy w-full bg-[#10253E] py-[32px] md:py-[54px]">
        <div className="mx-auto flex max-w-[1100px] flex-col items-center px-4 md:px-6">
          <h2 className="font-heading mb-6 text-center text-[22px] md:text-[32px] font-extrabold uppercase leading-[1.15] text-white">
            TUDO O QUE VOCÊ VAI RECEBER
          </h2>

          <div className="w-full max-w-[540px] rounded-[12px] bg-[#F6F6F6] p-[22px] sm:p-[28px] text-[#10253E] shadow-[0_8px_24px_rgba(0,0,0,0.2)]">
            <div className="flex justify-center">
              <span className="font-heading inline-block rounded-full bg-[#EF2626] px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.04em] text-white">
                ACESSO IMEDIATO
              </span>
            </div>

            <h3 className="font-heading mt-3 text-center text-[18px] md:text-[21px] font-bold leading-[1.25] text-[#10253E]">
              Acesso imediato ao material completo
            </h3>

            <div className="mx-auto mt-4 w-[270px] sm:w-[300px] max-w-full">
              <SmartImage
                src={CONFIG.imagens.mockupSemBonus}
                alt="Material completo 60 fichas visuais de estudo para a Nova CPA"
                placeholderLabel="Mockup Secundário (1:1)"
                aspectClassName="aspect-square"
                className="aspect-square w-full object-contain"
                width={300}
                height={300}
                loading="lazy"
                decoding="async"
              />
            </div>

            <p className="font-heading mt-4 text-center text-[17px] md:text-[20px] font-extrabold uppercase leading-[1.2] text-[#10253E]">
              60 FICHAS VISUAIS DE ESTUDO PARA A NOVA CPA
            </p>

            <ul className="mt-5 space-y-[8px] text-left text-[14px] md:text-[15px] font-medium text-[#10253E]">
              {DELIVERABLE_TOPICS.map((topic) => (
                <li key={topic} className="flex items-start gap-2.5">
                  <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-[#2DC544]" />
                  <span>{topic}</span>
                </li>
              ))}
            </ul>

            <p className="mt-5 text-center text-[13px] md:text-[14px] font-bold leading-[1.45] text-[#10253E]">
              Material digital em PDF, formato A4, organizado para estudar, compreender, praticar e
              revisar.
            </p>
          </div>

          <div className="mt-6 flex w-full justify-center">
            <CtaButton onClick={scrollToPlans}>
              QUERO TER ACESSO AO MAPA DA APROVAÇÃO →
            </CtaButton>
          </div>

          <p className="mt-3 text-center text-[12px] md:text-[13px] text-white">
            Pagamento seguro • Acesso imediato • Material digital
          </p>
        </div>
      </section>

      {/* 8. BÔNUS EXCLUSIVOS */}
      <section className="section-lazy w-full bg-[#193453] py-[32px] md:py-[54px]">
        <div className="mx-auto max-w-[900px] px-4 md:px-6">
          <h2 className="font-heading mx-auto mb-6 max-w-[760px] text-center text-[22px] md:text-[31px] font-extrabold uppercase leading-[1.15] text-white">
            BÔNUS DISPONÍVEIS SOMENTE NO PLANO COMPLETO
          </h2>

          <div className="grid grid-cols-1 gap-[18px] min-[420px]:grid-cols-2">
            {BONUS_ITEMS.map((bonus) => (
              <article
                key={bonus.label}
                className="flex h-full flex-col justify-between rounded-[12px] bg-[#F6F6F6] p-4 sm:p-[18px] text-[#10253E] shadow-[0_6px_16px_rgba(0,0,0,0.14)]"
              >
                <div>
                  <div className="mx-auto w-[220px] min-[420px]:w-[180px] sm:w-[250px] md:w-[290px] max-w-full">
                    <SmartImage
                      src={CONFIG.imagens[bonus.imageKey]}
                      alt={`${bonus.label} — ${bonus.title}`}
                      placeholderLabel={bonus.label}
                      aspectClassName="aspect-square"
                      className="aspect-square w-full object-contain"
                      width={290}
                      height={290}
                      loading="lazy"
                      decoding="async"
                    />
                  </div>

                  <p className="font-heading mt-3 text-center text-[12px] font-bold uppercase tracking-[0.05em] text-[#EF2626]">
                    {bonus.label}
                  </p>

                  <h3 className="font-heading mt-1 text-center text-[15px] sm:text-[17px] md:text-[18px] font-extrabold leading-[1.2] text-[#10253E]">
                    {bonus.title}
                  </h3>

                  <p className="mt-2 text-center text-[13px] sm:text-[14px] leading-[1.5] text-[#10253E]">
                    {bonus.description}
                  </p>
                </div>

                <p className="font-heading mt-4 pt-2 text-center text-[11px] sm:text-[12px] font-extrabold uppercase tracking-[0.03em] text-[#2DC544]">
                  {bonus.footer}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 9. PLANOS E OFERTAS */}
      <PlansSection onOpenUpgradeModal={handleOpenUpgradeModal} />

      {/* 10. GARANTIA DE 7 DIAS */}
      <section className="section-lazy w-full bg-[#193453] py-[32px] md:py-[54px]">
        <div className="mx-auto flex max-w-[680px] flex-col items-center px-4 md:px-6 text-center">
          <div className="w-[105px] md:w-[125px]">
            <SmartImage
              src={CONFIG.imagens.seloGarantia15Dias}
              alt="Selo de Garantia de 7 dias"
              placeholderLabel="Selo Garantia"
              aspectClassName="aspect-square"
              className="aspect-square h-auto w-full object-contain"
              width={125}
              height={125}
              loading="lazy"
              decoding="async"
            />
          </div>

          <h2 className="font-heading mt-3 text-[22px] md:text-[30px] font-extrabold uppercase leading-[1.15] text-white">
            GARANTIA DE 7 DIAS
          </h2>

          <p className="font-heading mt-1.5 text-[15px] md:text-[18px] font-bold text-[#C4F331]">
            Sua compra com mais tranquilidade.
          </p>

          <div className="mt-4 space-y-3 text-[14px] md:text-[16px] leading-[1.55] text-white">
            <p>
              Você tem até 7 dias para acessar o Mapa da Aprovação — Nova CPA, conhecer os
              materiais e avaliar se eles fazem sentido para a sua preparação.
            </p>
            <p>
              Caso o produto não atenda às suas expectativas, poderá solicitar o reembolso integral
              dentro desse período, conforme as condições da garantia.
            </p>
            <p>Sua compra é realizada em um ambiente de pagamento seguro.</p>
          </div>
        </div>
      </section>

      {/* 11. COMO FUNCIONA O ACESSO */}
      <section className="section-lazy w-full bg-[#F6F6F6] py-[32px] md:py-[54px]">
        <div className="mx-auto max-w-[950px] px-4 md:px-6">
          <h2 className="font-heading text-center text-[22px] md:text-[31px] font-extrabold uppercase leading-[1.15] text-[#10253E]">
            COMO FUNCIONA O ACESSO:
          </h2>

          <p className="mt-1.5 text-center text-[15px] md:text-[16px] font-medium text-[#10253E]">
            É simples, rápido e digital.
          </p>

          <div className="mt-6 grid grid-cols-1 gap-[16px] md:grid-cols-3">
            {ACCESS_STEPS.map((step) => (
              <div
                key={step.title}
                className="flex flex-col items-center rounded-[10px] bg-[#E7ECF2] p-[20px] text-center text-[#10253E]"
              >
                <div className="w-[68px] md:w-[76px]">
                  <SmartImage
                    src={CONFIG.imagens[step.imageKey]}
                    alt={step.title}
                    placeholderLabel={step.title}
                    aspectClassName="aspect-square"
                    className="aspect-square w-full object-contain"
                    width={76}
                    height={76}
                    loading="lazy"
                    decoding="async"
                  />
                </div>

                <h3 className="font-heading mt-3 text-[16px] md:text-[17px] font-extrabold uppercase text-[#10253E]">
                  {step.title}
                </h3>

                <p className="mt-2 text-[14px] leading-[1.5] text-[#10253E]">
                  {step.description}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-7 flex justify-center">
            <CtaButton onClick={scrollToPlans}>QUERO COMEÇAR AGORA →</CtaButton>
          </div>
        </div>
      </section>

      {/* 12. PERGUNTAS FREQUENTES COM CTA FINAL */}
      <FaqSection />

      {/* POPUP OCULTO — ACIONADO EXCLUSIVAMENTE PELO BOTÃO DO PLANO BÁSICO */}
      {isUpgradeModalOpen ? (
        <Suspense fallback={null}>
          <UpgradeModal
            isOpen={isUpgradeModalOpen}
            onClose={handleCloseUpgradeModal}
            returnFocusEl={modalTriggerEl}
          />
        </Suspense>
      ) : null}
    </main>
  );
}
