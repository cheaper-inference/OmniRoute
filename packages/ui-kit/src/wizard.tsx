"use client";
import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { ArrowLeft, ArrowRight, Check, LogOut, X } from "lucide-react";
import { Button } from "./button";
import { BrandLoader, type BrandLoaderVariant } from "./brand-loader";
import { Card, CardContent } from "./card";
import { Tooltip, TooltipContent, TooltipTrigger } from "./tooltip";
import { inertProps } from "./lib/inert";
import { cn } from "./lib/utils";
import { Alert } from "./alert";
/** Interface text for Wizard chrome. Step titles and the heading come from props. */
export interface WizardLabels {
  /** Visible progress count, for example "Step 2 of 4". */
  stepCount: (step: number, total: number) => string;
  /** Accessible name of the step list. */
  progress: string;
  saveAndExit: string;
  /** Icon-only exit label and tooltip in the onboarding variant. */
  saveAndClose: string;
  /** Screen-reader prefix before an earlier step title. Keep the trailing space. */
  previousStepPrefix: string;
  /** Screen-reader prefix before a later step title when stepNavigation="all". */
  stepPrefix: string;
  /** Screen-reader suffix after a completed step title. */
  completedSuffix: string;
  back: string;
  skip: string;
  /** Next button text; `nextLabel` takes precedence. */
  next: string;
  /** Next button text while busy or loading. */
  saving: string;
  /** Title of the alert that shows the `error` message. */
  errorTitle: string;
  /** Brand loader label; `loadingLabel` takes precedence. */
  loading: string;
}
export const defaultWizardLabels: WizardLabels = {
  stepCount: (step, total) => `Step ${step} of ${total}`,
  progress: "Setup progress",
  saveAndExit: "Save and exit",
  saveAndClose: "Save and close",
  previousStepPrefix: "Go back to ",
  stepPrefix: "Go to ",
  completedSuffix: ", completed",
  back: "Back",
  skip: "Skip for now",
  next: "Continue",
  saving: "Saving…",
  errorTitle: "One more thing before continuing",
  loading: "Loading your next step",
};
/** Copies only defined overrides, so an omitted or `undefined` key keeps the English default. */
function resolveWizardLabels(overrides: Partial<WizardLabels> | undefined): WizardLabels {
  const labels = { ...defaultWizardLabels };
  if (!overrides) return labels;
  for (const key of Object.keys(overrides) as (keyof WizardLabels)[]) {
    const value = overrides[key];
    if (value !== undefined) Object.assign(labels, { [key]: value });
  }
  return labels;
}
export interface WizardProps {
  steps: readonly { id: string; title: string; titleBadge?: ReactNode; mobileTitle?: string; icon?: ReactNode; children?: readonly { id: string; title: string; icon?: ReactNode }[] }[];
  /** Selected screen inside a step; does not add to the overall step count. */
  activeSubstep?: string;
  /** Controlled child navigation. Callers own validation and persistence. */
  onSubstepSelect?: (id: string) => void;
  activeStep: number;
  title: string;
  /** Optional non-interactive badge beside the page heading. Wraps with the heading. */
  titleBadge?: ReactNode;
  description?: string;
  children: ReactNode;
  busy?: boolean;
  /** Show the theme-aware brand loader while moving between steps. Keeps form state mounted. */
  loading?: boolean;
  loadingLabel?: string;
  /** Defaults to pulse for onboarding and axis for the default wizard. */
  loadingVariant?: BrandLoaderVariant;
  /** @deprecated The brand loader starts immediately; assembly intros are no longer shown. */
  loadingIntro?: boolean;
  error?: string;
  onBack: () => void;
  /** Show Back. Disable when earlier setup can no longer change, such as after payment. Defaults to true. */
  allowBack?: boolean;
  onNext: () => void;
  onSkip?: () => void;
  /** Show the skip action when a handler is provided. Disable for required steps. Defaults to true. */
  allowSkip?: boolean;
  onExit?: () => void;
  /** Show save-and-exit when a handler is provided. Defaults to true. The app owns route guards. */
  allowExit?: boolean;
  nextLabel?: string;
  /** Native same-tab navigation for a ready exit; avoids popup APIs in webviews. */
  nextHref?: string;
  /** Hide Next while an external action is required; errors remain visible. Defaults to true. */
  showNext?: boolean;
  /** Compact progress keeps the current step/count without the full step list. */
  /** Compact omits desktop step and section links; callers supply footer navigation. */
  progressDisplay?: "steps" | "compact";
  /** Incomplete steps stay focusable so activation can explain what is missing. */
  nextBlocked?: boolean;
  onNextBlocked?: () => void;
  /** Save current work and navigate to an earlier step. */
  onStepSelect?: (index: number) => void;
  /** The onboarding variant uses connected steps and an icon-only exit. */
  variant?: "default" | "onboarding";
  /** Fill a height-constrained parent; only the body scrolls. */
  fill?: boolean;
  /** On narrow (up to 760px) or coarse-touch screens, use the host document scroll with an in-flow footer. The host must also permit document scrolling. Desktop and the default layout are unchanged. */
  mobileLayout?: "default" | "document";
  /** Opt into the illustrated title, compact choice rows and touch-sized actions
   * for document onboarding. Hosts can supply --ci-wizard-artwork (CSS image)
   * and --ci-wizard-title-font (font stack). Desktop retains its usual layout. */
  mobilePresentation?: "default" | "editorial";
  /** Highlight this exact trailing phrase of the title in editorial mode. */
  mobileTitleAccent?: string;
  /** Hide section links and step badges on phones; retain footer navigation. */
  mobileProgressDetail?: "full" | "minimal";
  /** Reserve 6rem plus the device safe area below footer or inline body actions on small/touch screens for browser overlays. Desktop and the default safe-area spacing are unchanged. */
  mobileBottomClearance?: "safe-area" | "browser";
  /** Content-sized onboarding with a progress rail; compact progress on small screens. */
  layout?: "stacked" | "sidebar";
  completedSteps?: readonly string[];
  /** Callers enabling all steps remain responsible for navigation guards. */
  stepNavigation?: "previous" | "all";
  /** Localized chrome text; omitted or `undefined` keys fall back to defaultWizardLabels. */
  labels?: Partial<WizardLabels>;
  /** Extra footer actions, rendered before Skip and Next. The default variant wraps them when the row is full. */
  footerActions?: ReactNode;
  /** Keep footer actions visible while sidebar or document content scrolls. */
  footerPosition?: "default" | "sticky";
  className?: string;
}
/** Controlled, resumable wizard. Persistence and validation belong to the caller. */
export function Wizard({
  steps,
  activeStep,
  activeSubstep,
  onSubstepSelect,
  title,
  titleBadge,
  description,
  children,
  busy,
  loading = false,
  loadingLabel,
  loadingVariant,
  loadingIntro = false,
  error,
  onBack,
  allowBack = true,
  onNext,
  onSkip,
  allowSkip = true,
  onExit,
  allowExit = true,
  nextLabel,
  nextHref,
  showNext = true,
  progressDisplay = "steps",
  nextBlocked,
  onNextBlocked,
  onStepSelect,
  variant = "default",
  fill = false,
  mobileLayout = "default",
  mobileProgressDetail = "full",
  mobilePresentation = "default",
  mobileTitleAccent,
  mobileBottomClearance = "safe-area",
  layout = "stacked",
  completedSteps = [],
  stepNavigation = "previous",
  labels: labelOverrides,
  footerActions,
  footerPosition = "default",
  className,
}: WizardProps) {
  const labels = resolveWizardLabels(labelOverrides);
  const editorial = variant === "onboarding" && mobileLayout === "document" && mobilePresentation === "editorial";
  const headingText = editorial && mobileTitleAccent && title.endsWith(mobileTitleAccent)
    ? <>{title.slice(0, -mobileTitleAccent.length)}<span className="ci-wizard__accent">{mobileTitleAccent}</span></>
    : title;
  const hasFooterActions = footerActions != null && typeof footerActions !== "boolean";
  const id = useId();
  const heading = useRef<HTMLHeadingElement>(null);
  const viewport = useRef<HTMLDivElement>(null);
  const scrollArea = useRef<HTMLDivElement>(null);
  const loader = useRef<HTMLDivElement>(null);
  const presentedStep = useRef(`${activeStep}:${activeSubstep ?? ""}`);
  const unavailable = busy || loading;
  const [showBusy, setShowBusy] = useState(false);
  useEffect(() => {
    if (!unavailable) { setShowBusy(false); return; }
    const timer = setTimeout(() => setShowBusy(true), 150);
    return () => clearTimeout(timer);
  }, [unavailable]);
  useEffect(() => {
    if (mobileLayout !== "document" || mobileBottomClearance !== "browser") return;
    const root = viewport.current?.closest<HTMLElement>(".ci-wizard");
    const visual = window.visualViewport;
    const update = () => {
      if (!window.matchMedia("(max-width:760px), (hover:none) and (pointer:coarse)").matches) {
        root?.style.removeProperty("--ci-wizard-viewport-occlusion");
        return;
      }
      // Native browser controls and keyboards may reduce only the visual
      // viewport. Pinch zoom is not browser occlusion and must not add runway.
      const occlusion = visual && visual.scale === 1
        ? Math.max(0, window.innerHeight - visual.height - visual.offsetTop) : 0;
      root?.style.setProperty("--ci-wizard-viewport-occlusion", `${occlusion}px`);
    };
    update();
    window.addEventListener("resize", update);
    visual?.addEventListener("resize", update);
    visual?.addEventListener("scroll", update);
    return () => {
      window.removeEventListener("resize", update);
      visual?.removeEventListener("resize", update);
      visual?.removeEventListener("scroll", update);
      root?.style.removeProperty("--ci-wizard-viewport-occlusion");
    };
  }, [mobileLayout, mobileBottomClearance]);
  useEffect(() => {
    const documentLayout = mobileLayout === "document" && window.matchMedia("(max-width:760px), (hover:none) and (pointer:coarse)").matches;
    if (loading) {
      loader.current?.focus({ preventScroll: true });
      if (documentLayout) loader.current?.scrollIntoView?.({ block: "start", inline: "nearest", behavior: "instant" });
      return;
    }
    const nextPosition = `${activeStep}:${activeSubstep ?? ""}`;
    const stepChanged = presentedStep.current !== nextPosition;
    presentedStep.current = nextPosition;
    if (documentLayout) {
      // Preserve the initial page position; reveal only a newly selected step.
      // Focusing without scrolling avoids browser centering behind host chrome.
      heading.current?.focus({ preventScroll: true });
      if (stepChanged) heading.current?.scrollIntoView?.({ block: "start", inline: "nearest", behavior: "instant" });
      return;
    }
    scrollArea.current?.scrollTo?.({ top: 0 });
    // Short mobile screens scroll the surrounding content, including progress.
    const content = viewport.current?.parentElement;
    content?.scrollTo?.({ top: 0 });
    heading.current?.focus({ preventScroll: fill });
    if (fill && mobileBottomClearance === "browser" && content && heading.current && getComputedStyle(content).overflowY === "auto") {
      // Present the new step immediately; its progress links remain above it
      // in the same scroll region. CSS alone determines when this layout applies.
      const inset = parseFloat(getComputedStyle(content).paddingTop) || 0;
      content.scrollTo?.({ top: Math.max(0, content.scrollTop + heading.current.getBoundingClientRect().top - content.getBoundingClientRect().top - inset) });
    }
  }, [activeStep, activeSubstep, fill, loading, mobileBottomClearance, mobileLayout]);
  return (
    <Card className={cn("ci-wizard", className)} data-mobile-presentation={editorial ? "editorial" : undefined} data-footer-position={footerPosition === "sticky" ? "sticky" : undefined} data-mobile-progress-detail={mobileProgressDetail} data-variant={variant} data-layout={layout} data-fill={fill || undefined} data-mobile-layout={mobileLayout === "document" ? "document" : undefined} data-mobile-bottom-clearance={mobileBottomClearance === "browser" ? "browser" : undefined}>
      <CardContent className="ci-wizard__content">
        <div className="ci-wizard__top">
          <span>
            {labels.stepCount(activeStep + 1, steps.length)}{progressDisplay === "compact" && <> · {steps[activeStep]?.title}</>}
          </span>
          {allowExit && onExit && (variant === "onboarding" ? <Tooltip><TooltipTrigger asChild>
            <Button variant="ghost" size="icon-sm" disabled={unavailable} onClick={onExit} aria-label={labels.saveAndClose}><X aria-hidden /></Button>
          </TooltipTrigger><TooltipContent side="bottom" align="end">{labels.saveAndClose}</TooltipContent></Tooltip> : <Button variant="ghost" disabled={unavailable} onClick={onExit}>
            <LogOut aria-hidden />
            {labels.saveAndExit}
          </Button>)}
        </div>
        {progressDisplay === "steps" && <ol aria-label={labels.progress} className="ci-wizard__steps">
          {steps.map((s, i) => (
            <li key={s.id} data-has-substeps={i === activeStep && !!s.children?.length || undefined} aria-current={i === activeStep ? "step" : undefined} data-complete={completedSteps.includes(s.id) || undefined}>
              {(i < activeStep || stepNavigation === "all") && onStepSelect ? (
                <button
                  type="button"
                  className="ci-wizard__step-link ci-wizard__step-content"
                  aria-label={`${i < activeStep ? labels.previousStepPrefix : labels.stepPrefix}${s.title}${s.mobileTitle && s.mobileTitle !== s.title ? ` (${s.mobileTitle})` : ""}${completedSteps.includes(s.id) ? labels.completedSuffix : ""}`}
                  disabled={unavailable}
                  onClick={() => onStepSelect(i)}
                >
                  <span className="ci-sr-only">{i < activeStep ? labels.previousStepPrefix : labels.stepPrefix}</span>
                  <span className="ci-wizard__number" aria-hidden>{completedSteps.includes(s.id) && i !== activeStep ? <Check /> : i + 1}</span> {s.icon} <StepTitle step={s} />
                  {completedSteps.includes(s.id) && <span className="ci-sr-only">{labels.completedSuffix}</span>}
                </button>
              ) : (
                <span className="ci-wizard__step-content">
                  <span className="ci-wizard__number" aria-hidden>{completedSteps.includes(s.id) && i !== activeStep ? <Check /> : i + 1}</span> {s.icon} <StepTitle step={s} />
                </span>
              )}
              {i === activeStep && s.children?.length ? <div className="ci-wizard__substeps-desktop"><Substeps step={s} active={activeSubstep} onSelect={onSubstepSelect} disabled={!!unavailable} /></div> : null}
            </li>
          ))}
        </ol>}
        {steps[activeStep]?.children?.length ? <div className="ci-wizard__substeps-mobile"><Substeps step={steps[activeStep]} active={activeSubstep} onSelect={onSubstepSelect} disabled={!!unavailable} /></div> : null}
        <div ref={viewport} className="ci-wizard__viewport" data-loading={loading || undefined}>
        <div ref={scrollArea} className="ci-wizard__scroll" {...inertProps(loading)} aria-hidden={loading || undefined}>
        <h1 ref={heading} tabIndex={-1} id={id} className="ci-wizard__title" data-has-badge={titleBadge != null || undefined}>
          {titleBadge != null ? <><span>{headingText}</span><span className="ci-wizard__title-badge">{titleBadge}</span></> : headingText}
        </h1>
        {description && <p className="ci-wizard__description">{description}</p>}
        <section
          aria-labelledby={id}
          aria-busy={unavailable}
          className="ci-wizard__body"
        >
          {children}
        </section>
        </div>
        {loading && <div ref={loader} tabIndex={-1} className="ci-wizard__loading">
          <BrandLoader variant={loadingVariant ?? (variant === "onboarding" ? "pulse" : "axis")} intro={loadingIntro} size={280} label={loadingLabel ?? labels.loading} />
        </div>}
        </div>
        {(showNext || allowBack || (allowSkip && onSkip) || hasFooterActions || error) && <footer className="ci-wizard__footer">
          {error && (
            <Alert role="alert" dismissible={false} variant="warning" title={labels.errorTitle} description={error} />
          )}
          {(showNext || allowBack || (allowSkip && onSkip) || hasFooterActions) && <div className="ci-wizard__actions" data-footer-actions={hasFooterActions || undefined} data-skip={allowSkip && !!onSkip || undefined}>
            {allowBack && <Button
              variant="outline"
              onClick={onBack}
              disabled={unavailable || (activeStep === 0 && (steps[activeStep]?.children?.findIndex(child => child.id === activeSubstep) ?? -1) <= 0)}
            >
              <ArrowLeft aria-hidden />
              {labels.back}
            </Button>}
            <div>
              {hasFooterActions && footerActions}
              {allowSkip && onSkip && <Button variant="ghost" onClick={onSkip} disabled={unavailable}>
                {labels.skip}
              </Button>}
              {showNext && (nextHref ? <Button asChild disabled={unavailable || nextBlocked} data-wizard-blocked={(nextBlocked && !unavailable) || undefined}>
                <a href={nextHref} tabIndex={unavailable ? -1 : undefined} onClick={event => {
                  if (unavailable || nextBlocked) { event.preventDefault(); if (!unavailable) onNextBlocked?.(); }
                }}>{nextLabel || labels.next}<ArrowRight aria-hidden /></a>
              </Button> : <Button
                loading={showBusy}
                onClick={nextBlocked ? onNextBlocked : onNext}
                disabled={unavailable}
                aria-disabled={nextBlocked || undefined}
                data-wizard-blocked={nextBlocked || undefined}
              >
                {showBusy ? labels.saving : nextLabel || labels.next}
                <ArrowRight aria-hidden />
              </Button>)}
            </div>
          </div>}
        </footer>}
      </CardContent>
    </Card>
  );
}

function StepTitle({ step }: { step: WizardProps["steps"][number] }) {
  return <span className="ci-wizard__step-title" data-has-badge={step.titleBadge != null || undefined}>
    <span className={step.mobileTitle ? "ci-wizard__desktop-title" : undefined}>{step.title}</span>
    {step.mobileTitle && <span className="ci-wizard__mobile-title">{step.mobileTitle}</span>}
    {step.titleBadge != null && <span className="ci-wizard__title-badge">{step.titleBadge}</span>}
  </span>;
}

function Substeps({ step, active, onSelect, disabled }: { step: WizardProps["steps"][number]; active?: string; onSelect?: (id: string) => void; disabled: boolean }) {
  return <nav aria-label={step.title} className="ci-wizard__substeps">
    {step.children?.map(child => <button key={child.id} type="button" className="ci-wizard__substep" aria-current={child.id === active ? "step" : undefined} disabled={disabled || !onSelect} onClick={() => onSelect?.(child.id)}>
      {child.icon}<span>{child.title}</span>
    </button>)}
  </nav>;
}
