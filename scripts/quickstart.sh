#!/usr/bin/env bash
set -euo pipefail

SKILL_ID="332"
SKILL_SLUG="reb-project-feasibility-proforma"
REPO_URL="https://github.com/vbc-official/reb-project-feasibility-proforma.git"
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

show_help() {
  cat <<EOF
Usage: bash scripts/quickstart.sh [--info | --inputs | --checklist | --template FILE | --validate FILE | --install DIR]
Skill: [${SKILL_ID}] ${SKILL_SLUG}
EOF
}

show_info() {
  printf 'Skill ID: %s\n' "${SKILL_ID}"
  printf 'Slug:     %s\n' "${SKILL_SLUG}"
  printf 'Repo:     %s\n' "${REPO_URL}"
}

show_inputs() {
  printf 'Required inputs for %s:\n' "${SKILL_SLUG}"
  printf '  - %s: %s\n' "Chỉ tiêu quy hoạch kiến trúc" "Diện tích đất, mật độ xây dựng, hệ số sử dụng đất (FAR), tổng diện tích sàn xây dựng (GFA), diện tích thương phẩm (NSA/NLA)."
  printf '  - %s: %s\n' "Chi phí đất và Tổng mức đầu tư" "Tiền sử dụng đất/tiền thuê đất, chi phí đền bù GPMB, suất vốn đầu tư xây dựng, chi phí QLDA, tư vấn, dự phòng phí."
  printf '  - %s: %s\n' "Kế hoạch bán hàng / cho thuê" "Đơn giá bán/thuê dự kiến theo từng phân khu, tỷ lệ hấp thụ theo quý, tiến độ thu tiền khách hàng và chi phí bán hàng/marketing."
  printf '  - %s: %s\n' "Cơ cấu nguồn vốn và lãi suất" "Tỷ lệ vốn chủ sở hữu (Equity) và vốn vay (Debt), lãi suất vay, thời gian ân hạn gốc, thuế suất TNDN (20%)."
}

show_checklist() {
  printf 'Verification checklist for %s:\n' "${SKILL_SLUG}"
  printf '%s\n' "1. [ ] Mô hình tài chính dự án BĐS (Excel Proforma) theo quý/năm có liên kết công thức động."
  printf '%s\n' "2. [ ] Báo cáo tóm tắt hiệu quả đầu tư (Executive Summary: TMĐT, Doanh thu, Lợi nhuận, NPV, IRR, Peak Cash)."
  printf '%s\n' "3. [ ] Bảng phân tích độ nhạy 2 chiều và 3 kịch bản (Cơ sở, Tích cực, Thận trọng)."
  printf '%s\n' "4. [ ] Kế hoạch giải ngân vốn chủ sở hữu và hạn mức tín dụng ngân hàng theo tiến độ."
}

MODE="${1:---info}"
case "${MODE}" in
  --help|-h) show_help ;;
  --info) show_info ;;
  --inputs) show_inputs ;;
  --checklist) show_checklist ;;
  --template)
    OUT_FILE="${2:-input-template.json}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --template "${OUT_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --template "${OUT_FILE}"; fi
    ;;
  --validate)
    IN_FILE="${2:?Missing input JSON file path}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --validate "${IN_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --validate "${IN_FILE}"; fi
    ;;
  --install)
    TARGET_DIR="${2:-.agents/skills/${SKILL_SLUG}}"
    git clone "${REPO_URL}" "${TARGET_DIR}"
    ;;
  *)
    show_help
    exit 1
    ;;
esac
