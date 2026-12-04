import type { ButtonHTMLAttributes, AnchorHTMLAttributes, ReactNode } from "react";

interface BaseProps {
  children: ReactNode;
  fullWidth?: boolean;
  className?: string;
}

type ButtonVariantProps = BaseProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: undefined;
  };

type AnchorVariantProps = BaseProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & {
    href: string;
  };

export type CtaButtonProps = ButtonVariantProps | AnchorVariantProps;

export function CtaButton(props: CtaButtonProps) {
  const { children, fullWidth = false, className = "" } = props;

  const baseClasses = `font-heading inline-flex items-center justify-center gap-2 rounded-[50px] border-0 bg-[#2DC544] px-[26px] py-3 min-h-[50px] text-center text-[14px] sm:text-[15px] font-extrabold uppercase leading-tight tracking-[0.02em] text-white shadow-[0_4px_12px_rgba(0,0,0,0.18)] transition-colors duration-150 hover:bg-[#25AD39] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C4F331] cursor-pointer ${
    fullWidth ? "w-full" : "w-full sm:w-auto"
  } ${className}`;

  if (typeof props.href === "string") {
    const { href, children: _c, fullWidth: _fw, className: _cn, onClick, ...anchorProps } = props;
    const hasValidHref = href.trim().length > 0;

    return (
      <a
        href={hasValidHref ? href : "#planos"}
        aria-disabled={!hasValidHref}
        onClick={
          hasValidHref
            ? onClick
            : (e) => {
                e.preventDefault();
                onClick?.(e);
              }
        }
        className={baseClasses}
        {...anchorProps}
      >
        {children}
      </a>
    );
  }

  const { children: _c, fullWidth: _fw, className: _cn, type, ...buttonProps } =
    props as ButtonVariantProps;
  return (
    <button type={type ?? "button"} className={baseClasses} {...buttonProps}>
      {children}
    </button>
  );
}
