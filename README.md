# Lập báo cáo nghiên cứu khả thi và dòng tiền dự án bất động sản

> **Nhóm chuyên môn:** Bất động sản, Xây dựng & Đấu thầu | **Kho độc lập:** `vbc-official/reb-project-feasibility-proforma` | **Giấy phép:** MIT

Xây dựng mô hình tài chính (Financial Proforma) và Báo cáo nghiên cứu khả thi (FS) cho dự án đầu tư bất động sản gồm dự toán tổng mức đầu tư (TMĐT), cơ cấu vốn, lịch bán hàng, dòng tiền ròng và phân tích độ nhạy NPV/IRR.

---

## 1. Chức năng cốt lõi của Skill

Skill này giúp AI Agent và người dùng thực hiện trọn vẹn nghiệp vụ **Lập báo cáo nghiên cứu khả thi và dòng tiền dự án bất động sản** theo quy trình chuẩn hóa:
1. **Kiểm tra & thu thập đủ đầu vào bắt buộc:** Tự động rà soát 4 trường dữ liệu đầu vào trước khi xử lý.
2. **Thực thi theo quy trình 5 bước chuẩn:** Dẫn dắt từng bước từ phân tích điều kiện, áp dụng căn cứ pháp lý đến hoàn thiện hồ sơ/kết quả đầu ra.
3. **Kiểm soát rủi ro & nghiệm thu:** Áp dụng các quy tắc kiểm soát bắt buộc, cảnh báo lỗi thường gặp và xuất checklist nghiệm thu 4 điểm.

## 2. Khi nào kích hoạt & Câu lệnh gọi mẫu

- Khi chủ đầu tư đánh giá tính khả thi tài chính trước khi tham gia đấu giá đất, đấu thầu dự án hoặc M&A quỹ đất.
- Khi lập hồ sơ vay vốn tín dụng ngân hàng hoặc gọi vốn hợp tác đầu tư (BCC/JV) cho dự án khu đô thị, chung cư, khu công nghiệp.
- Khi cần tái cấu trúc giá bán, tiến độ xây dựng hoặc tiến độ thu tiền để tối ưu dòng tiền và tỷ suất sinh lời.

**Ví dụ câu lệnh gọi AI Agent (Prompt mẫu):**
- *"Áp dụng skill `reb-project-feasibility-proforma` để thực hiện: Lập báo cáo nghiên cứu khả thi và dòng tiền dự án bất động sản."*
- *"Kiểm tra dữ liệu đầu vào và lập checklist nghiệm thu cho nghiệp vụ Lập báo cáo nghiên cứu khả thi và dòng tiền dự án bất động sản."*
- *"Hướng dẫn chi tiết từng bước và cảnh báo lỗi thường gặp khi làm Lập báo cáo nghiên cứu khả thi và dòng tiền dự án bất động sản."*

## 3. Căn cứ pháp lý & Chuẩn nghiệp vụ

- Nghị định 10/2021/NĐ-CP về quản lý chi phí đầu tư xây dựng (cơ cấu 7 khoản mục Tổng mức đầu tư).
- Thông tư 11/2021/TT-BXD hướng dẫn xác định và quản lý chi phí đầu tư xây dựng.
- Chuẩn mực thẩm định tài chính dự án đầu tư (NPV, IRR, Payback Period, DSCR, WACC) và quy định tiến độ thu tiền của Luật KDBĐS 2023.

## Quy chuẩn Kỹ thuật Trình bày Văn bản & Hợp đồng Chuẩn Nhà nước (Nghị định 30/2020/NĐ-CP)

Khi soạn thảo hoặc xuất bản in văn bản hành chính, hợp đồng, hồ sơ thủ tục hành chính, bắt buộc tuân thủ **Phụ lục I Nghị định 30/2020/NĐ-CP**:

| Thành phần kỹ thuật | Quy chuẩn bắt buộc |
| :--- | :--- |
| **Khổ giấy** | Khổ **A4 (210 mm x 297 mm)**, mặc định trình bày theo chiều dài (portrait); chỉ xoay ngang (landscape) khi có bảng, biểu rộng không làm phụ lục riêng. |
| **Định lề trang** | Lề trên: **20-25 mm** - Lề dưới: **20-25 mm** - Lề trái: **30-35 mm** - Lề phải: **15-20 mm**. |
| **Phông chữ & Bảng mã** | Phông **Times New Roman**, bảng mã **Unicode (TCVN 6909:2001)**, chữ **màu đen**. |
| **Cỡ chữ nội dung chính** | Cỡ **13 hoặc 14** (kiểu chữ đứng); lùi đầu dòng đoạn 1 cm hoặc 1,27 cm; khoảng cách đoạn tối thiểu 6 pt; giãn dòng đơn đến 1,5 lines. |
| **Đánh số trang** | Đánh bằng **chữ số Ả Rập** (cỡ 13-14, kiểu chữ đứng), **canh giữa lề trên** và **ẩn số trang 1**. |
| **Thể thức đầu trang** | Quốc hiệu (12-13 pt in hoa đậm) & Tiêu ngữ (13-14 pt đậm, gạch chân liền); Tên cơ quan (12-13 pt in hoa đậm, gạch dưới dài 1/3-1/2); Số/ký hiệu (13 pt đứng); Địa danh, ngày tháng năm (13-14 pt nghiêng, ngày < 10 và tháng 1, 2 thêm số 0). |

Mẫu HTML/CSS in A4 chuẩn đã được đính kèm sẵn tại `templates/mau-van-ban-a4-nd30.html`.


## 4. Dữ liệu đầu vào cần chuẩn bị

| Trường dữ liệu | Mô tả & Yêu cầu cụ thể |
| :--- | :--- |
| **Chỉ tiêu quy hoạch kiến trúc** | Diện tích đất, mật độ xây dựng, hệ số sử dụng đất (FAR), tổng diện tích sàn xây dựng (GFA), diện tích thương phẩm (NSA/NLA). |
| **Chi phí đất và Tổng mức đầu tư** | Tiền sử dụng đất/tiền thuê đất, chi phí đền bù GPMB, suất vốn đầu tư xây dựng, chi phí QLDA, tư vấn, dự phòng phí. |
| **Kế hoạch bán hàng / cho thuê** | Đơn giá bán/thuê dự kiến theo từng phân khu, tỷ lệ hấp thụ theo quý, tiến độ thu tiền khách hàng và chi phí bán hàng/marketing. |
| **Cơ cấu nguồn vốn và lãi suất** | Tỷ lệ vốn chủ sở hữu (Equity) và vốn vay (Debt), lãi suất vay, thời gian ân hạn gốc, thuế suất TNDN (20%). |

**Mẫu JSON đầu vào (`input.json`):**
```json
{
  "Chỉ tiêu quy hoạch kiến trúc": "<Diện tích đất, mật độ xây dựng, hệ số sử dụng đấ>",
  "Chi phí đất và Tổng mức đầu tư": "<Tiền sử dụng đất/tiền thuê đất, chi phí đền bù G>",
  "Kế hoạch bán hàng / cho thuê": "<Đơn giá bán/thuê dự kiến theo từng phân khu, tỷ >",
  "Cơ cấu nguồn vốn và lãi suất": "<Tỷ lệ vốn chủ sở hữu (Equity) và vốn vay (Debt),>"
}
```

## 5. Quy trình thực hiện chi tiết từng bước

### Bước 1: Chuẩn hóa bảng thông số quy hoạch và sản phẩm thương phẩm
  - Tách rõ diện tích đất ở, đất TMDV, đất giao thông, cây xanh và tính tổng diện tích sàn kinh doanh (NSA) cho từng loại sản phẩm (shophouse, biệt thự, căn hộ).
  - Kiểm tra tính nhất quán giữa chỉ tiêu quy hoạch 1/500 và suất vốn đầu tư xây dựng.

### Bước 2: Lập dự toán Tổng mức đầu tư (CapEx) và phân bổ theo tiến độ
  - Tính đủ 7 thành phần TMĐT: Chi phí bồi thường GPMB/tiền sử dụng đất, Chi phí xây dựng, Thiết bị, Quản lý dự án, Tư vấn ĐTXD, Chi phí khác và Dự phòng phí (trượt giá + khối lượng phát sinh).
  - Phân bổ dòng tiền chi đầu tư theo từng quý dựa trên đường găng tiến độ thi công (S-curve).

### Bước 3: Dự báo doanh thu, dòng tiền thu và chi phí vận hành/bán hàng
  - Xây dựng lịch bán hàng (Absorption Schedule) và lịch thu tiền tuân thủ trần thu tiền của Luật KDBĐS 2023 (lần đầu <= 30%, trước bàn giao <= 70%, sổ đỏ 5%).
  - Tính chi phí môi giới, marketing (thường 3%-6% doanh thu), chi phí quản lý doanh nghiệp và thuế GTGT, thuế TNDN (20%, lưu ý tách riêng hoạt động chuyển nhượng BĐS nếu cần).

### Bước 4: Cân đối nguồn vốn, tính dòng tiền ròng (FCFF/FCFE) và các chỉ số hiệu quả
  - Xác định nhu cầu vốn đỉnh (Peak Equity / Peak Funding) để đảm bảo dự án không bị âm dòng tiền lũy kế tại bất kỳ quý nào.
  - Tính toán NPV, IRR dự án (Project IRR), IRR vốn chủ sở hữu (Equity IRR), thời gian hoàn vốn và hệ số khả năng trả nợ (DSCR).

### Bước 5: Chạy phân tích độ nhạy (Sensitivity Analysis) và kịch bản rủi ro
  - Lập ma trận độ nhạy 2 chiều giữa Biến động giá bán (+/- 10%) và Biến động chi phí xây dựng/lãi suất (+/- 10-15%).
  - Kiểm tra kịch bản chậm tiến độ pháp lý hoặc chậm hấp thụ 6-12 tháng để đề xuất phương án dự phòng vốn.

## 6. Công thức, Định mức & Quy tắc kiểm soát

- Tổng mức đầu tư (TMĐT) = Chi phí đất & GPMB + Chi phí xây dựng + Thiết bị + QLDA + Tư vấn + Khác + Dự phòng phí.
- Lợi nhuận ròng dự án = Doanh thu thuần (không VAT) - Tổng chi phí đầu tư - Chi phí bán hàng & QL - Lãi vay - Thuế TNDN (20%).
- Dự án khả thi về tài chính khi NPV >= 0 (chiết khấu theo WACC), IRR > Chi phí sử dụng vốn mục tiêu và DSCR tối thiểu >= 1,2x ở các năm trả nợ.

## 7. Lỗi thường gặp & Checklist nghiệm thu

### Lỗi thực tế cần tránh
- [!] Ước tính tiền sử dụng đất quá thấp so với phương pháp thặng dư/bảng giá đất mới theo Luật Đất đai 2024.
- [!] Quên tính lãi vay trong thời gian xây dựng hoặc tính nhầm dòng tiền thu trước bàn giao vượt quá 70% giá trị hợp đồng.
- [!] Không tách riêng dòng tiền có VAT và không VAT khi tính doanh thu, chi phí dẫn đến sai lệch nghĩa vụ thuế và lợi nhuận.

### Checklist đầu ra bắt buộc
- [ ] Mô hình tài chính dự án BĐS (Excel Proforma) theo quý/năm có liên kết công thức động.
- [ ] Báo cáo tóm tắt hiệu quả đầu tư (Executive Summary: TMĐT, Doanh thu, Lợi nhuận, NPV, IRR, Peak Cash).
- [ ] Bảng phân tích độ nhạy 2 chiều và 3 kịch bản (Cơ sở, Tích cực, Thận trọng).
- [ ] Kế hoạch giải ngân vốn chủ sở hữu và hạn mức tín dụng ngân hàng theo tiến độ.

## 8. Hướng dẫn Cài đặt & Cấu trúc Kho

### Cài đặt trực tiếp vào dự án / công cụ AI
```bash
git clone https://github.com/vbc-official/reb-project-feasibility-proforma.git
```

- **Antigravity Plugin:** chép thư mục này vào `%USERPROFILE%\.gemini\config\plugins\reb-project-feasibility-proforma` (Windows) hoặc `~/.gemini/config/plugins/reb-project-feasibility-proforma` (macOS/Linux).
- **Standalone Skill (Antigravity / Claude Code / Codex / Cursor / Gemini CLI):** chép `skills/reb-project-feasibility-proforma/` vào `.agents/skills/reb-project-feasibility-proforma` hoặc `.claude/skills/reb-project-feasibility-proforma`.

### Cấu trúc tệp trong Repository
```text
reb-project-feasibility-proforma/
├── SKILL.md                              # Hướng dẫn chuẩn cho AI Agent (YAML + 6 mục)
├── skills/reb-project-feasibility-proforma/SKILL.md         # Bản tương thích Plugin/Agents
├── plugin.json                           # Metadata Antigravity Plugin
├── README.md                             # Tài liệu hướng dẫn đầy đủ
├── templates/mau-van-ban-a4-nd30.html  # Mẫu in A4 chuẩn NĐ 30/2020/NĐ-CP
└── assets/icon.svg
```

## Giấy phép

MIT License - Copyright (c) 2026 Vietnam Enterprise Community Development Co., Ltd. (VBC).
