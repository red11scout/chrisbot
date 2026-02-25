import { SECTIONS } from "@shared/convictions";
import { getQuestionsBySection } from "@shared/questions";
import type { CostEstimate } from "@/lib/calc/cost-model";

export function generateHTMLReport(
  answers: Record<string, any>,
  costEstimate: CostEstimate,
  overallProgress: number
): string {
  const now = new Date().toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  const sectionsHTML = SECTIONS.map((section) => {
    const questions = getQuestionsBySection(section.id);
    const questionsHTML = questions
      .map((q) => {
        const answer = answers[q.id];
        let displayValue: string;
        if (answer !== undefined && answer !== null && answer !== "") {
          displayValue =
            typeof answer === "object" ? JSON.stringify(answer, null, 2) : String(answer);
        } else if (q.smartDefault !== undefined) {
          displayValue = `(Smart Default) ${typeof q.smartDefault === "object" ? JSON.stringify(q.smartDefault) : q.smartDefault}`;
        } else {
          displayValue = "Not answered";
        }
        return `<tr>
          <td style="padding:8px 12px;border-bottom:1px solid #e5e7eb;font-weight:500;width:30%;vertical-align:top;">${q.label}</td>
          <td style="padding:8px 12px;border-bottom:1px solid #e5e7eb;color:#6b7280;white-space:pre-wrap;">${escapeHtml(displayValue)}</td>
        </tr>`;
      })
      .join("");

    return `
      <div style="margin-bottom:32px;page-break-inside:avoid;">
        <h2 style="color:#001278;font-size:18px;margin-bottom:12px;border-bottom:2px solid #02a2fd;padding-bottom:8px;">
          ${section.number}. ${section.title}
        </h2>
        <table style="width:100%;border-collapse:collapse;font-size:13px;">
          ${questionsHTML}
        </table>
      </div>`;
  }).join("");

  const costHTML = `
    <div style="margin-bottom:32px;">
      <h2 style="color:#001278;font-size:18px;margin-bottom:12px;border-bottom:2px solid #02a2fd;padding-bottom:8px;">
        Budget Estimate
      </h2>
      <table style="width:100%;border-collapse:collapse;font-size:13px;">
        <tr><td style="padding:8px 12px;border-bottom:1px solid #e5e7eb;font-weight:500;">Development</td><td style="padding:8px 12px;border-bottom:1px solid #e5e7eb;">$${costEstimate.development.toLocaleString()}</td></tr>
        <tr><td style="padding:8px 12px;border-bottom:1px solid #e5e7eb;font-weight:500;">Data Integration</td><td style="padding:8px 12px;border-bottom:1px solid #e5e7eb;">$${costEstimate.dataIntegration.toLocaleString()}</td></tr>
        <tr><td style="padding:8px 12px;border-bottom:1px solid #e5e7eb;font-weight:500;">Testing & QA</td><td style="padding:8px 12px;border-bottom:1px solid #e5e7eb;">$${costEstimate.testingQA.toLocaleString()}</td></tr>
        <tr><td style="padding:8px 12px;border-bottom:1px solid #e5e7eb;font-weight:500;">Training & Change Mgmt</td><td style="padding:8px 12px;border-bottom:1px solid #e5e7eb;">$${costEstimate.trainingChangeMgmt.toLocaleString()}</td></tr>
        <tr><td style="padding:8px 12px;border-bottom:1px solid #e5e7eb;font-weight:500;">Contingency</td><td style="padding:8px 12px;border-bottom:1px solid #e5e7eb;">$${costEstimate.contingency.toLocaleString()}</td></tr>
        <tr style="background:#f0f4ff;"><td style="padding:10px 12px;font-weight:700;font-size:14px;">Total</td><td style="padding:10px 12px;font-weight:700;font-size:14px;">$${costEstimate.total.toLocaleString()}</td></tr>
        <tr><td style="padding:8px 12px;font-weight:500;">Per User / Year</td><td style="padding:8px 12px;">$${costEstimate.perUser.toLocaleString()}</td></tr>
        <tr><td style="padding:8px 12px;font-weight:500;">Per User / Month</td><td style="padding:8px 12px;">$${costEstimate.monthlyPerUser.toLocaleString()}</td></tr>
      </table>
    </div>`;

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Chris Bot Scoping Report | BlueAlly</title>
  <style>
    body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; margin:0; padding:0; color:#1a1a2e; background:#fff; }
    .container { max-width:800px; margin:0 auto; padding:40px 32px; }
    @media print { .container { padding: 20px; } }
  </style>
</head>
<body>
  <div style="background:#001278;color:white;padding:32px;">
    <div class="container" style="padding-top:0;padding-bottom:0;">
      <div style="display:flex;align-items:center;justify-content:space-between;">
        <div>
          <h1 style="font-size:28px;margin:0 0 4px 0;">Chris Bot Scoping Report</h1>
          <p style="margin:0;opacity:0.8;font-size:14px;">Compass Datacenters &middot; Prepared by BlueAlly</p>
        </div>
        <div style="text-align:right;font-size:12px;opacity:0.7;">
          <div>${now}</div>
          <div>${overallProgress}% Complete</div>
        </div>
      </div>
    </div>
  </div>

  <div class="container">
    <div style="background:#f0f4ff;border-radius:8px;padding:20px;margin-bottom:32px;">
      <h2 style="color:#001278;font-size:16px;margin:0 0 8px 0;">Executive Summary</h2>
      <p style="margin:0;font-size:14px;color:#4b5563;line-height:1.6;">
        This document captures the complete scoping requirements for building Chris Bot — a digital avatar of Compass Datacenters CEO Chris Crosby, powered by Azure AI Foundry.
        The project covers ${SECTIONS.length} functional areas with a total estimated investment of $${costEstimate.total.toLocaleString()}.
      </p>
    </div>

    ${costHTML}
    ${sectionsHTML}

    <div style="margin-top:48px;padding-top:16px;border-top:1px solid #e5e7eb;font-size:11px;color:#9ca3af;text-align:center;">
      &copy; ${new Date().getFullYear()} BlueAlly. Confidential. Powered by Claude AI.
    </div>
  </div>
</body>
</html>`;
}

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}
