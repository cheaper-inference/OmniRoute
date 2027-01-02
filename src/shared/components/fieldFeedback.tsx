import type { ReactNode } from "react";

interface FieldFeedback {
  label?: ReactNode;
  required?: boolean;
  hint?: ReactNode;
  error?: ReactNode;
}

export function fieldFeedback(id: string, { label, required, hint, error }: FieldFeedback) {
  const errorId = error ? `${id}-error` : undefined;
  const hintId = hint && !error ? `${id}-hint` : undefined;

  // The kit's plain-text asterisk would become part of the accessible name.
  // Keep the marker decorative and leave required semantics on the control.
  const fieldLabel =
    label != null && label !== "" ? (
      <>
        {label}
        {required && (
          <span className="ci-field__required" aria-hidden="true">
            *
          </span>
        )}
      </>
    ) : undefined;

  return {
    errorId,
    hintId,
    fieldProps: {
      label: fieldLabel,
      hint: hintId ? <span id={hintId}>{hint}</span> : undefined,
      error: errorId ? (
        <span id={errorId} role="alert">
          {error}
        </span>
      ) : undefined,
    },
  };
}
