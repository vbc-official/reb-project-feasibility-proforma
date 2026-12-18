#!/usr/bin/env python3
"""Python runner and input validator for reb-project-feasibility-proforma."""

import argparse
import json
import sys
from pathlib import Path
from typing import Any, Dict, List

SKILL_SPEC: Dict[str, Any] = json.loads(r"""{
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
}""")


def build_template() -> Dict[str, str]:
    """Create starter JSON keyed by every required field."""
    return {item["field"]: "" for item in SKILL_SPEC["inputsRequired"]}


def validate_payload(payload: Dict[str, Any]) -> Dict[str, Any]:
    """Validate input JSON against required fields."""
    missing: List[str] = []
    present: List[str] = []
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        val = payload.get(field)
        if val is None or (isinstance(val, str) and not val.strip()):
            missing.append(field)
        else:
            present.append(field)
    total = len(SKILL_SPEC["inputsRequired"])
    score = round((len(present) / total) * 100, 1) if total else 100.0
    return {
        "skill": SKILL_SPEC["slug"],
        "ready": len(missing) == 0,
        "readinessPercent": score,
        "presentFields": present,
        "missingFields": missing,
    }


def render_runbook(payload: Dict[str, Any]) -> str:
    """Render structured Markdown runbook from supplied inputs."""
    lines = [
        f"# Runbook: [{SKILL_SPEC['id']}] {SKILL_SPEC['title']}",
        f"- Category: {SKILL_SPEC['category']}",
        "",
        "## Provided Inputs",
    ]
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        lines.append(f"- **{field}**: {payload.get(field, '<missing>')}")
    lines.append("")
    lines.append("## Workflow Steps")
    for idx, step in enumerate(SKILL_SPEC["workflowSteps"], start=1):
        lines.append(f"{idx}. **{step['stepTitle']}**")
        for act in step["actions"]:
            lines.append(f"   - {act}")
    lines.append("")
    lines.append("## Checklist")
    for chk in SKILL_SPEC["checklist"]:
        lines.append(f"- [ ] {chk}")
    return "\n".join(lines)


def main() -> int:
    parser = argparse.ArgumentParser(description=f"Runner for {SKILL_SPEC['slug']}")
    parser.add_argument("--info", action="store_true")
    parser.add_argument("--checklist", action="store_true")
    parser.add_argument("--template", metavar="FILE")
    parser.add_argument("--validate", metavar="FILE")
    parser.add_argument("--runbook", metavar="FILE")
    args = parser.parse_args()

    if args.template:
        out_path = Path(args.template)
        out_path.write_text(json.dumps(build_template(), indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
        print(f"Wrote starter input template to {out_path}")
        return 0
    if args.validate:
        data = json.loads(Path(args.validate).read_text(encoding="utf-8"))
        report = validate_payload(data)
        print(json.dumps(report, indent=2, ensure_ascii=False))
        return 0 if report["ready"] else 2
    if args.runbook:
        data = json.loads(Path(args.runbook).read_text(encoding="utf-8"))
        print(render_runbook(data))
        return 0
    if args.checklist:
        for idx, chk in enumerate(SKILL_SPEC["checklist"], start=1):
            print(f"{idx}. [ ] {chk}")
        return 0

    print(json.dumps({
        "id": SKILL_SPEC["id"],
        "slug": SKILL_SPEC["slug"],
        "title": SKILL_SPEC["title"],
        "category": SKILL_SPEC["category"],
        "requiredInputCount": len(SKILL_SPEC["inputsRequired"]),
        "workflowStepCount": len(SKILL_SPEC["workflowSteps"]),
    }, indent=2, ensure_ascii=False))
    return 0


if __name__ == "__main__":
    sys.exit(main())
