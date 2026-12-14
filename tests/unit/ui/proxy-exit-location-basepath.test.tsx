// @vitest-environment jsdom
import { cleanup, render } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import ProxyExitLocation from "@/shared/components/ProxyExitLocation";

vi.mock("next-intl", () => ({
  useLocale: () => "en",
  useTranslations: () => (key: string) => key,
}));

type LogLevel = "INFO" | "WARNING" | "ERROR" | "DEBUG";
function log(level: LogLevel, message: string) {
  console.log(`${new Date().toISOString()} [${level}] ${message}`);
}

afterEach(() => {
  cleanup();
  vi.unstubAllEnvs();
  vi.restoreAllMocks();
});

it.each(["", "/omniroute"])(
  "uses the correct local exit flag path for deployment %s",
  (basePath) => {
    vi.stubEnv("NEXT_PUBLIC_OMNIROUTE_BASE_PATH", basePath);
    vi.stubEnv("OMNIROUTE_BASE_PATH", basePath);
    log("INFO", `Rendering the real exit-location component with base path ${basePath || "/"}`);

    const { container } = render(<ProxyExitLocation publicIp="203.0.113.45" country="DE" />);
    const flag = container.querySelector<HTMLImageElement>("img");
    expect(flag).not.toBeNull();
    expect(container.textContent).toContain("Germany");
    expect(container.textContent).toContain("203.0.113.45");
    expect(flag?.getAttribute("alt")).toBe("");

    const actualPath = new URL(flag!.src, document.baseURI).pathname;
    const expectedPath = `${basePath}/flags/3x2/DE.svg`;
    log("DEBUG", `Observed image path ${actualPath}. Expected ${expectedPath}`);
    if (actualPath !== expectedPath) {
      log("ERROR", "The decorative flag points outside the configured application subpath");
    }
    expect(actualPath).toBe(expectedPath);
  }
);
