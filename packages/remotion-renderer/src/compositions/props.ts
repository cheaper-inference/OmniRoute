/** Props every template accepts. OmniRoute sends the request prompt as `text`. */
export type TemplateProps = {
  text?: string;
  subtitle?: string;
  background?: string;
  color?: string;
  accent?: string;
};

export const defaultTemplateProps: TemplateProps = {
  text: "Hello from OmniRoute",
  subtitle: "",
  background: "#0B1020",
  color: "#FFFFFF",
  accent: "#0B84F3",
};

/** Props arrive as JSON, so a field typed as string may still hold a number or boolean. */
function nonEmptyString(value: unknown): string | null {
  return typeof value === "string" && value.trim() ? value : null;
}

export function withDefaults(props: TemplateProps): Required<TemplateProps> {
  return {
    text: nonEmptyString(props.text) ?? defaultTemplateProps.text!,
    subtitle: nonEmptyString(props.subtitle) ?? "",
    background: props.background || defaultTemplateProps.background!,
    color: props.color || defaultTemplateProps.color!,
    accent: props.accent || defaultTemplateProps.accent!,
  };
}

export const fontFamily = "Inter, 'Segoe UI', Helvetica, Arial, sans-serif";
