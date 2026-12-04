import { useEffect, useRef } from "react";
import { CONFIG } from "../config";
import { POPUP_BENEFITS } from "../data/landingData";
import { buildCheckoutUrl } from "../utils/utm";
import { CtaButton } from "./CtaButton";
import { CheckIcon, CloseIcon } from "./Icons";
import { SmartImage } from "./SmartImage";

interface UpgradeModalProps {
  isOpen: boolean;
  onClose: () => void;
  returnFocusEl: HTMLButtonElement | null;
}

export function UpgradeModal({ isOpen, onClose, returnFocusEl }: UpgradeModalProps) {
  const modalRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    // Move o foco para o modal ao abrir
    const focusTimer = window.setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 10);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key === "Tab" && modalRef.current) {
        const focusable = modalRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );
        if (focusable.length === 0) return;

        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
      returnFocusEl?.focus();
    };
  }, [isOpen, onClose, returnFocusEl]);

  if (!isOpen) {
    return null;
  }

  const upgradeCheckoutUrl = buildCheckoutUrl(CONFIG.checkout.ofertaPopup2290);
  const basicCheckoutUrl = buildCheckoutUrl(CONFIG.checkout.planoBasico1790);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4"
      role="presentation"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
    >
      <div
        ref={modalRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="popup-headline"
        className="relative max-h-[90dvh] w-[92%] max-w-[480px] overflow-y-auto rounded-[16px] bg-white p-[24px] text-[#10253E] shadow-[0_20px_50px_rgba(0,0,0,0.45)]"
      >
        <button
          ref={closeButtonRef}
          type="button"
          onClick={onClose}
          aria-label="Fechar oferta exclusiva"
          className="absolute right-3.5 top-3.5 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full text-[#10253E]/70 transition-colors duration-150 hover:bg-[#E7ECF2] hover:text-[#10253E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#10253E]"
        >
          <CloseIcon className="h-5 w-5" />
        </button>

        <div className="flex justify-center pt-1">
          <span className="font-heading inline-block rounded-[30px] bg-[#C4F331] px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.04em] text-[#10253E]">
            OFERTA EXCLUSIVA
          </span>
        </div>

        <h2
          id="popup-headline"
          className="font-heading mt-3 text-center text-[22px] sm:text-[26px] font-extrabold uppercase leading-[1.15] text-[#10253E]"
        >
          ESPERE! POR APENAS <span className="text-[#2DC544]">R$ 5,00 A MAIS</span>, LEVE O KIT COMPLETO!
        </h2>

        <p className="mt-2.5 text-center text-[14px] leading-[1.45] text-[#10253E]">
          Adicione os seis bônus exclusivos à sua preparação e tenha acesso a todos os materiais do
          Plano Completo com uma condição especial.
        </p>

        <div className="mx-auto mt-4 w-[190px] sm:w-[210px] max-w-full">
          <SmartImage
            src={CONFIG.imagens.mockupPopup}
            alt="Kit Completo Mapa da Aprovação — Nova CPA com 6 Bônus Exclusivos"
            placeholderLabel="Mockup Popup"
            aspectClassName="aspect-square"
            className="aspect-square w-full object-contain"
            width={210}
            height={210}
            loading="eager"
            decoding="async"
          />
        </div>

        <ul className="mt-4 space-y-1.5 text-left text-[13.5px] sm:text-[14px] font-medium text-[#10253E]">
          {POPUP_BENEFITS.map((item) => (
            <li key={item} className="flex items-start gap-2">
              <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-[#2DC544]" />
              <span>{item}</span>
            </li>
          ))}
        </ul>

        <div className="mt-4 text-center">
          <p className="text-[14px] font-medium text-[#64748B] line-through">De R$ 27,90</p>
          <p className="font-heading mt-1 text-[12px] font-bold uppercase tracking-[0.04em] text-[#10253E]">
            POR APENAS
          </p>
          <p className="font-heading mt-0.5 text-[42px] sm:text-[48px] font-black leading-[1.05] text-[#2DC544]">
            R$ 22,90
          </p>
          <p className="mt-1 text-[13px] font-semibold text-[#10253E]">Pagamento único.</p>
          <p className="mt-0.5 text-[12px] text-[#10253E]/80">
            Economize R$ 5,00 em relação ao preço regular do Plano Completo.
          </p>
        </div>

        <div className="mt-4">
          <CtaButton
            fullWidth
            href={upgradeCheckoutUrl}
            target="_blank"
            rel="noopener noreferrer"
            data-checkout-link="true"
            className="text-[13px] sm:text-[14px]"
          >
            SIM! QUERO O KIT COMPLETO POR R$ 22,90
          </CtaButton>
        </div>

        <div className="mt-3 text-center">
          <a
            href={basicCheckoutUrl || "#planos"}
            target={basicCheckoutUrl ? "_blank" : undefined}
            rel={basicCheckoutUrl ? "noopener noreferrer" : undefined}
            data-checkout-link="true"
            onClick={
              basicCheckoutUrl
                ? undefined
                : (e) => {
                    e.preventDefault();
                  }
            }
            className="inline-block py-2 px-3 text-[12.5px] sm:text-[13.5px] text-[#475569] underline transition-colors duration-150 hover:text-[#10253E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#10253E]"
          >
            Não, obrigado. Quero continuar com o Plano Básico por R$ 17,90.
          </a>
        </div>
      </div>
    </div>
  );
}

export default UpgradeModal;
