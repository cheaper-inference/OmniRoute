// @vitest-environment jsdom
import React from "react";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";

import GlmTeamQuotaFields, {
  EMPTY_GLM_TEAM_QUOTA_FIELDS,
} from "@/app/(dashboard)/dashboard/providers/[id]/components/modals/GlmTeamQuotaFields";

vi.mock("next-intl", () => ({ useTranslations: () => (key: string) => key }));
afterEach(cleanup);

it("starts with empty GLM quota IDs and emits only the edited field", () => {
  const onChange = vi.fn();
  render(
    <GlmTeamQuotaFields values={EMPTY_GLM_TEAM_QUOTA_FIELDS} onChange={onChange} t={(key) => key} />
  );
  const organization = screen.getByPlaceholderText<HTMLInputElement>("org-xxxxxx");
  const project = screen.getByPlaceholderText<HTMLInputElement>("proj_xxxxxx");
  expect(organization.value).toBe("");
  expect(project.value).toBe("");
  fireEvent.change(organization, { target: { value: "org-team" } });
  fireEvent.change(project, { target: { value: "proj_demo" } });
  expect(onChange.mock.calls).toEqual([
    [{ glmOrganizationId: "org-team" }],
    [{ glmProjectId: "proj_demo" }],
  ]);
});
