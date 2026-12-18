import fs from "node:fs";
import path from "node:path";

export interface SkillInputSpec {
  field: string;
  detail: string;
}

export interface WorkflowStepSpec {
  stepTitle: string;
  actions: string[];
}

export interface SkillSpecification {
  id: string;
  slug: string;
  title: string;
  description: string;
  category: string;
  language: string;
  inputsRequired: SkillInputSpec[];
  workflowSteps: WorkflowStepSpec[];
  rules: string[];
  pitfalls: string[];
  checklist: string[];
}

export interface ValidationSummary {
  slug: string;
  ready: boolean;
  readinessPercent: number;
  presentFields: string[];
  missingFields: string[];
}

export const SKILL_SPEC: SkillSpecification = {
  "id": "332",
  "slug": "reb-project-feasibility-proforma",
  "title": "Lập báo cáo nghiên cứu khả thi và dòng tiền dự án bất động sản",
  "description": "Xây dựng mô hình tài chính (Financial Proforma) và Báo cáo nghiên cứu khả thi (FS) cho dự án đầu tư bất động sản gồm dự toán tổng mức đầu tư (TMĐT), cơ cấu vốn, lịch bán hàng, dòng tiền ròng và phân tích độ nhạy NPV/IRR.",
  "category": "Bất động sản, Xây dựng & Đấu thầu",
  "language": "vi",
  "nd30Compliant": true,
  "inputsRequired": [
    {
      "field": "Chỉ tiêu quy hoạch kiến trúc",
      "detail": "Diện tích đất, mật độ xây dựng, hệ số sử dụng đất (FAR), tổng diện tích sàn xây dựng (GFA), diện tích thương phẩm (NSA/NLA)."
    },
    {
      "field": "Chi phí đất và Tổng mức đầu tư",
      "detail": "Tiền sử dụng đất/tiền thuê đất, chi phí đền bù GPMB, suất vốn đầu tư xây dựng, chi phí QLDA, tư vấn, dự phòng phí."
    },
    {
      "field": "Kế hoạch bán hàng / cho thuê",
      "detail": "Đơn giá bán/thuê dự kiến theo từng phân khu, tỷ lệ hấp thụ theo quý, tiến độ thu tiền khách hàng và chi phí bán hàng/marketing."
    },
    {
      "field": "Cơ cấu nguồn vốn và lãi suất",
      "detail": "Tỷ lệ vốn chủ sở hữu (Equity) và vốn vay (Debt), lãi suất vay, thời gian ân hạn gốc, thuế suất TNDN (20%)."
    }
  ],
  "workflowSteps": [
    {
      "stepTitle": "Chuẩn hóa bảng thông số quy hoạch và sản phẩm thương phẩm",
      "actions": [
        "Tách rõ diện tích đất ở, đất TMDV, đất giao thông, cây xanh và tính tổng diện tích sàn kinh doanh (NSA) cho từng loại sản phẩm (shophouse, biệt thự, căn hộ).",
        "Kiểm tra tính nhất quán giữa chỉ tiêu quy hoạch 1/500 và suất vốn đầu tư xây dựng."
      ]
    },
    {
      "stepTitle": "Lập dự toán Tổng mức đầu tư (CapEx) và phân bổ theo tiến độ",
      "actions": [
        "Tính đủ 7 thành phần TMĐT: Chi phí bồi thường GPMB/tiền sử dụng đất, Chi phí xây dựng, Thiết bị, Quản lý dự án, Tư vấn ĐTXD, Chi phí khác và Dự phòng phí (trượt giá + khối lượng phát sinh).",
        "Phân bổ dòng tiền chi đầu tư theo từng quý dựa trên đường găng tiến độ thi công (S-curve)."
      ]
    },
    {
      "stepTitle": "Dự báo doanh thu, dòng tiền thu và chi phí vận hành/bán hàng",
      "actions": [
        "Xây dựng lịch bán hàng (Absorption Schedule) và lịch thu tiền tuân thủ trần thu tiền của Luật KDBĐS 2023 (lần đầu <= 30%, trước bàn giao <= 70%, sổ đỏ 5%).",
        "Tính chi phí môi giới, marketing (thường 3%-6% doanh thu), chi phí quản lý doanh nghiệp và thuế GTGT, thuế TNDN (20%, lưu ý tách riêng hoạt động chuyển nhượng BĐS nếu cần)."
      ]
    },
    {
      "stepTitle": "Cân đối nguồn vốn, tính dòng tiền ròng (FCFF/FCFE) và các chỉ số hiệu quả",
      "actions": [
        "Xác định nhu cầu vốn đỉnh (Peak Equity / Peak Funding) để đảm bảo dự án không bị âm dòng tiền lũy kế tại bất kỳ quý nào.",
        "Tính toán NPV, IRR dự án (Project IRR), IRR vốn chủ sở hữu (Equity IRR), thời gian hoàn vốn và hệ số khả năng trả nợ (DSCR)."
      ]
    },
    {
      "stepTitle": "Chạy phân tích độ nhạy (Sensitivity Analysis) và kịch bản rủi ro",
      "actions": [
        "Lập ma trận độ nhạy 2 chiều giữa Biến động giá bán (+/- 10%) và Biến động chi phí xây dựng/lãi suất (+/- 10-15%).",
        "Kiểm tra kịch bản chậm tiến độ pháp lý hoặc chậm hấp thụ 6-12 tháng để đề xuất phương án dự phòng vốn."
      ]
    }
  ],
  "rules": [
    "Tổng mức đầu tư (TMĐT) = Chi phí đất & GPMB + Chi phí xây dựng + Thiết bị + QLDA + Tư vấn + Khác + Dự phòng phí.",
    "Lợi nhuận ròng dự án = Doanh thu thuần (không VAT) - Tổng chi phí đầu tư - Chi phí bán hàng & QL - Lãi vay - Thuế TNDN (20%).",
    "Dự án khả thi về tài chính khi NPV >= 0 (chiết khấu theo WACC), IRR > Chi phí sử dụng vốn mục tiêu và DSCR tối thiểu >= 1,2x ở các năm trả nợ."
  ],
  "pitfalls": [
    "Ước tính tiền sử dụng đất quá thấp so với phương pháp thặng dư/bảng giá đất mới theo Luật Đất đai 2024.",
    "Quên tính lãi vay trong thời gian xây dựng hoặc tính nhầm dòng tiền thu trước bàn giao vượt quá 70% giá trị hợp đồng.",
    "Không tách riêng dòng tiền có VAT và không VAT khi tính doanh thu, chi phí dẫn đến sai lệch nghĩa vụ thuế và lợi nhuận."
  ],
  "checklist": [
    "Mô hình tài chính dự án BĐS (Excel Proforma) theo quý/năm có liên kết công thức động.",
    "Báo cáo tóm tắt hiệu quả đầu tư (Executive Summary: TMĐT, Doanh thu, Lợi nhuận, NPV, IRR, Peak Cash).",
    "Bảng phân tích độ nhạy 2 chiều và 3 kịch bản (Cơ sở, Tích cực, Thận trọng).",
    "Kế hoạch giải ngân vốn chủ sở hữu và hạn mức tín dụng ngân hàng theo tiến độ."
  ]
};

export function createInputTemplate(): Record<string, string> {
  const template: Record<string, string> = {};
  for (const item of SKILL_SPEC.inputsRequired) {
    template[item.field] = "";
  }
  return template;
}

export function validateSkillInput(payload: Record<string, unknown>): ValidationSummary {
  const presentFields: string[] = [];
  const missingFields: string[] = [];
  for (const item of SKILL_SPEC.inputsRequired) {
    const raw = payload[item.field];
    const hasValue = raw !== undefined && raw !== null && String(raw).trim().length > 0;
    if (hasValue) presentFields.push(item.field);
    else missingFields.push(item.field);
  }
  const total = SKILL_SPEC.inputsRequired.length;
  const readinessPercent = total > 0 ? Math.round((presentFields.length / total) * 1000) / 10 : 100;
  return { slug: SKILL_SPEC.slug, ready: missingFields.length === 0, readinessPercent, presentFields, missingFields };
}

export function buildDetailedAuditReport(payload: Record<string, unknown>): string {
  const summary = validateSkillInput(payload);
  const lines: string[] = [
    `# Audit Report: [${SKILL_SPEC.id}] ${SKILL_SPEC.title}`,
    `- Ready: ${summary.ready}`,
    `- Readiness: ${summary.readinessPercent}%`,
    `- Missing: ${summary.missingFields.join(", ") || "None"}`,
    "",
    "## Workflow Steps",
  ];
  SKILL_SPEC.workflowSteps.forEach((step, idx) => {
    lines.push(`${idx + 1}. **${step.stepTitle}**`);
    step.actions.forEach((a) => lines.push(`   - ${a}`));
  });
  lines.push("", "## Guardrails");
  SKILL_SPEC.rules.forEach((r) => lines.push(`- ${r}`));
  return lines.join("\n");
}

function runCli(): void {
  const args = process.argv.slice(2);
  if (args.includes("--checklist")) {
    console.log(SKILL_SPEC.checklist.map((item, idx) => `${idx + 1}. [ ] ${item}`).join("\n"));
    return;
  }
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    const outPath = path.resolve(args[tplIdx + 1]);
    fs.writeFileSync(outPath, JSON.stringify(createInputTemplate(), null, 2) + "\n", "utf8");
    console.log("Wrote template:", outPath);
    return;
  }
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const parsed = JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")) as Record<string, unknown>;
    const result = validateSkillInput(parsed);
    console.log(JSON.stringify(result, null, 2));
    if (!result.ready) process.exitCode = 2;
    return;
  }
  console.log(JSON.stringify({
    id: SKILL_SPEC.id,
    slug: SKILL_SPEC.slug,
    title: SKILL_SPEC.title,
    category: SKILL_SPEC.category,
    inputs: SKILL_SPEC.inputsRequired.map((x) => x.field),
  }, null, 2));
}

if (process.argv[1] && process.argv[1].endsWith("skill_runner.ts")) {
  runCli();
}
