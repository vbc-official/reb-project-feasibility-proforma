<#
.SYNOPSIS
PowerShell runner for standalone skill repository reb-project-feasibility-proforma.
#>
[CmdletBinding()]
param(
    [ValidateSet('Info', 'Checklist', 'Template', 'Validate', 'InstallLocal')]
    [string]$Mode = 'Info',
    [string]$Path = '',
    [string]$TargetDir = '.agents/skills/reb-project-feasibility-proforma'
)

$ErrorActionPreference = 'Stop'
$SkillId = '332'
$SkillSlug = 'reb-project-feasibility-proforma'
$RepoUrl = 'https://github.com/vbc-official/reb-project-feasibility-proforma.git'

$RequiredInputs = @(
    @{ Field = 'Chỉ tiêu quy hoạch kiến trúc'; Detail = 'Diện tích đất, mật độ xây dựng, hệ số sử dụng đất (FAR), tổng diện tích sàn xây dựng (GFA), diện tích thương phẩm (NSA/NLA).' },
    @{ Field = 'Chi phí đất và Tổng mức đầu tư'; Detail = 'Tiền sử dụng đất/tiền thuê đất, chi phí đền bù GPMB, suất vốn đầu tư xây dựng, chi phí QLDA, tư vấn, dự phòng phí.' },
    @{ Field = 'Kế hoạch bán hàng / cho thuê'; Detail = 'Đơn giá bán/thuê dự kiến theo từng phân khu, tỷ lệ hấp thụ theo quý, tiến độ thu tiền khách hàng và chi phí bán hàng/marketing.' },
    @{ Field = 'Cơ cấu nguồn vốn và lãi suất'; Detail = 'Tỷ lệ vốn chủ sở hữu (Equity) và vốn vay (Debt), lãi suất vay, thời gian ân hạn gốc, thuế suất TNDN (20%).' }
)
$Checklist = @(
    'Mô hình tài chính dự án BĐS (Excel Proforma) theo quý/năm có liên kết công thức động.',
    'Báo cáo tóm tắt hiệu quả đầu tư (Executive Summary: TMĐT, Doanh thu, Lợi nhuận, NPV, IRR, Peak Cash).',
    'Bảng phân tích độ nhạy 2 chiều và 3 kịch bản (Cơ sở, Tích cực, Thận trọng).',
    'Kế hoạch giải ngân vốn chủ sở hữu và hạn mức tín dụng ngân hàng theo tiến độ.'
)

switch ($Mode) {
    'Info' {
        [PSCustomObject]@{
            Id = $SkillId
            Slug = $SkillSlug
            Title = 'Lập báo cáo nghiên cứu khả thi và dòng tiền dự án bất động sản'
            Category = 'Bất động sản, Xây dựng & Đấu thầu'
            RequiredInputs = $RequiredInputs.Count
            ChecklistItems = $Checklist.Count
            CloneCommand = "git clone $RepoUrl $TargetDir"
        } | Format-List
    }
    'Checklist' {
        for ($i = 0; $i -lt $Checklist.Count; $i++) {
            Write-Output ("{0}. [ ] {1}" -f ($i + 1), $Checklist[$i])
        }
    }
    'Template' {
        $outPath = if ($Path) { $Path } else { "$SkillSlug-input.json" }
        $tpl = [ordered]@{}
        foreach ($item in $RequiredInputs) { $tpl[$item.Field] = '' }
        $tpl | ConvertTo-Json -Depth 4 | Set-Content -Path $outPath -Encoding UTF8
        Write-Output "Created template at $outPath"
    }
    'Validate' {
        if (-not $Path -or -not (Test-Path $Path)) { throw "Provide an existing JSON file via -Path." }
        $payload = Get-Content -Path $Path -Raw -Encoding UTF8 | ConvertFrom-Json
        $missing = @()
        $present = @()
        foreach ($item in $RequiredInputs) {
            $f = $item.Field
            $val = $payload.$f
            if ($null -eq $val -or [string]::IsNullOrWhiteSpace([string]$val)) { $missing += $f } else { $present += $f }
        }
        [PSCustomObject]@{ Skill = $SkillSlug; Ready = ($missing.Count -eq 0); Present = $present; Missing = $missing } | ConvertTo-Json -Depth 4
        if ($missing.Count -gt 0) { exit 2 }
    }
    'InstallLocal' {
        git clone $RepoUrl $TargetDir
    }
}
