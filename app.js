let scenarios = [
  {
    reportTime: "22 Jun 2026 · 14:10 ICT",
    headline: "นิคมอยู่ในระดับ Warning จากความเสี่ยงสิ่งแวดล้อม Zone B",
    summary:
      "ค่า CEMS Stack B2 สูงกว่าค่าเฝ้าระวัง 18% ต่อเนื่อง 42 นาที และ AQI Zone B เพิ่มเป็น 126 โดยมีทิศทางลม NE ทำให้ความเสี่ยงกระทบพื้นที่ชุมชนด้านตะวันออกเพิ่มขึ้น ระบบแนะนำให้ตรวจสอบ Stack B2, ยืนยัน sensor health และเตรียม brief สำหรับผู้บริหารก่อนประกาศ incident ภายนอก",
    modelConfidence: 86,
    scores: {
      iehi: 72,
      status: "Warning",
      reason: "ลดลง 14 จุดจาก baseline เพราะ Environmental Risk ใน Zone B",
      environmentalRisk: 84,
      resourceRisk: 58,
      operationProgress: 91,
      dataConfidence: 88,
    },
    decisionStrip: [
      ["Decision priority", "อนุมัติตรวจ Stack B2", "danger"],
      ["Expected impact", "ลด risk 12-18 จุด", ""],
      ["Owner", "Environment Team", ""],
      ["Next update", "14:40 ICT", "warning"],
    ],
    decisions: [
      {
        title: "อนุมัติทีมภาคสนามเข้าตรวจ Stack B2",
        detail: "ใช้ข้อมูล CEMS, AQI และ GIS context เพื่อยืนยันว่าเป็น incident จริงหรือ sensor drift",
        meta: "SLA 30 นาที · Zone B2",
        type: "danger",
      },
      {
        title: "ให้เตรียม executive incident brief",
        detail: "สรุปผลกระทบ, action plan, และเกณฑ์การแจ้งเตือนภายนอกให้ผู้บริหารอนุมัติ",
        meta: "Owner: Estate Director Office",
        type: "warning",
      },
      {
        title: "ยังไม่ต้องประกาศแจ้งเตือนชุมชน",
        detail: "รอผลยืนยัน sensor health และทิศทางลมรอบถัดไปก่อน เพื่อป้องกัน false alarm",
        meta: "Review again 14:40",
        type: "info",
      },
    ],
    aiModules: [
      {
        name: "Anomaly Detection",
        status: "Critical signal",
        score: 91,
        value: "0.91",
        detail: "Isolation Forest + threshold rule พบ CEMS B2 และ AQI เคลื่อนพร้อมกัน",
        type: "danger",
      },
      {
        name: "Environmental Risk Scoring",
        status: "High",
        score: 84,
        value: "84/100",
        detail: "CEMS 45%, AQI 32%, COD/BOD 8%, anomaly adjustment 15%",
        type: "danger",
      },
      {
        name: "Resource Risk Scoring",
        status: "Watch",
        score: 58,
        value: "58/100",
        detail: "Water reserve 68%, ERP demand +12%, rain chance 18%",
        type: "warning",
      },
      {
        name: "Executive Summary LLM",
        status: "Ready",
        score: 86,
        value: "86%",
        detail: "สรุปจาก structured data เท่านั้น ไม่ใช้ LLM คำนวณคะแนนหลัก",
        type: "info",
      },
    ],
    alerts: [
      ["Critical", "CEMS Stack B2 anomaly", "Emission สูงกว่า threshold 18% ต่อเนื่อง 42 นาที", "14:08", 94, "danger"],
      ["High", "Air Quality rising in Zone B", "AQI แตะ 126 และเพิ่มขึ้นต่อเนื่อง 3 ชั่วโมง", "13:56", 84, "warning"],
      ["Medium", "Water demand above baseline", "ERP usage signal สูงกว่าค่าเฉลี่ยวันทำงาน 12%", "13:20", 62, "warning"],
      ["Info", "KPI portfolio remains on track", "7 จาก 8 โครงการยุทธศาสตร์มี progress ตามแผน", "12:45", 28, "info"],
    ],
    envTrend: {
      labels: ["08:00", "09:00", "10:00", "11:00", "12:00", "13:00", "14:00"],
      aqi: [64, 68, 73, 82, 96, 118, 126],
      cems: [58, 60, 64, 72, 91, 112, 118],
      risk: [42, 45, 49, 56, 68, 79, 84],
    },
    resourceTrend: {
      labels: ["08:00", "09:00", "10:00", "11:00", "12:00", "13:00", "14:00"],
      waterReserve: [76, 75, 73, 72, 70, 69, 68],
      demand: [54, 58, 63, 67, 72, 77, 79],
      weatherImpact: [28, 30, 34, 38, 40, 42, 42],
    },
    riskMix: [
      { label: "Environment", value: 42, color: "#b91c1c" },
      { label: "Resource", value: 18, color: "#b45309" },
      { label: "Operation", value: 12, color: "#0f766e" },
    ],
    drivers: [
      ["CEMS Stack B2", "+18% over threshold", "danger"],
      ["AQI Zone B", "126 AQI", "warning"],
      ["Water reserve", "68% available", "warning"],
      ["ERP water demand", "+12% vs baseline", "warning"],
      ["KPI / PMP", "91% on track", "success"],
    ],
    sources: [
      ["Water Level", "Near real-time", "2 min ago", 97, "Accepted", "success"],
      ["Weather", "Reference", "15 min ago", 93, "Accepted", "success"],
      ["Air Quality", "Near real-time", "1 min ago", 90, "Accepted", "success"],
      ["COD/BOD", "Batch", "09:30", 84, "Accepted", "success"],
      ["CEMS", "Near real-time", "1 min ago", 72, "Needs sensor review", "warning"],
      ["ERP Utility", "Batch", "13:00", 91, "Accepted", "success"],
      ["KPI / PMP", "Batch", "Today", 87, "Accepted", "success"],
      ["GIS / EIA / WTMS", "Reference", "Today", 92, "Accepted", "success"],
    ],
  },
  {
    reportTime: "22 Jun 2026 · 14:25 ICT",
    headline: "AI ยืนยันความเสี่ยงยังจำกัดใน Zone B และยังไม่พบการลุกลาม",
    summary:
      "ข้อมูลรอบล่าสุดยังพบ CEMS Stack B2 สูงกว่าค่าเฝ้าระวัง แต่ค่า AQI เริ่มทรงตัวและไม่พบ anomaly เพิ่มใน Zone C ระบบยังคงแนะนำให้ตรวจภาคสนามตามแผนเดิม พร้อมติดตามข้อมูลทุก 15 นาทีจนกว่าค่า CEMS จะกลับเข้าสู่ช่วงปกติ",
    modelConfidence: 89,
    scores: {
      iehi: 74,
      status: "Warning",
      reason: "สถานการณ์ยังอยู่ในระดับเฝ้าระวัง แต่ trend เริ่มทรงตัว",
      environmentalRisk: 79,
      resourceRisk: 55,
      operationProgress: 91,
      dataConfidence: 90,
    },
    decisionStrip: [
      ["Decision priority", "คงแผนตรวจ Zone B", "warning"],
      ["Expected impact", "ควบคุม incident window", ""],
      ["Owner", "Environment Team", ""],
      ["Next update", "14:40 ICT", "warning"],
    ],
    decisions: [
      {
        title: "ดำเนินการตรวจ Stack B2 ต่อเนื่อง",
        detail: "ให้ทีมภาคสนามยืนยันค่า CEMS และสถานะ sensor ก่อนปิด alert",
        meta: "SLA 30 นาที · Zone B2",
        type: "warning",
      },
      {
        title: "ติดตาม Zone C ทุก 15 นาที",
        detail: "ยังไม่พบการลุกลาม แต่ควรเฝ้าระวังตามทิศทางลมและ AQI downstream",
        meta: "Monitoring mode",
        type: "info",
      },
      {
        title: "เตรียมรายงานผู้บริหารฉบับสั้น",
        detail: "ใช้สำหรับ update รอบถัดไปหากค่ากลับสู่ปกติหรือหากต้องยกระดับเป็น incident",
        meta: "Owner: Operation Control",
        type: "info",
      },
    ],
    aiModules: [
      {
        name: "Anomaly Detection",
        status: "Active signal",
        score: 84,
        value: "0.84",
        detail: "สัญญาณ anomaly ลดลงเล็กน้อย แต่ยังสูงกว่าระดับ watch",
        type: "warning",
      },
      {
        name: "Environmental Risk Scoring",
        status: "High",
        score: 79,
        value: "79/100",
        detail: "AQI เริ่มทรงตัว แต่ CEMS ยังเป็น driver หลักของคะแนน",
        type: "warning",
      },
      {
        name: "Resource Risk Scoring",
        status: "Watch",
        score: 55,
        value: "55/100",
        detail: "Resource risk ลดลงเล็กน้อยจาก demand ที่เริ่มนิ่ง",
        type: "warning",
      },
      {
        name: "Executive Summary LLM",
        status: "Ready",
        score: 89,
        value: "89%",
        detail: "ใช้ข้อมูล structured summary รอบ 14:25 สำหรับ executive brief",
        type: "info",
      },
    ],
    alerts: [
      ["High", "CEMS Stack B2 still elevated", "Emission ยังสูงกว่า threshold 13% แต่เริ่มทรงตัว", "14:23", 86, "warning"],
      ["High", "Zone B AQI watch", "AQI ลดจาก 126 เหลือ 121 แต่ยังสูงกว่าค่าเฉลี่ย", "14:21", 78, "warning"],
      ["Medium", "Water demand watch", "Demand ยังสูงกว่าค่าเฉลี่ย 9%", "14:10", 58, "warning"],
      ["Info", "No Zone C anomaly", "ยังไม่พบ anomaly downstream", "14:20", 22, "info"],
    ],
    envTrend: {
      labels: ["08:25", "09:25", "10:25", "11:25", "12:25", "13:25", "14:25"],
      aqi: [66, 70, 76, 86, 101, 123, 121],
      cems: [60, 63, 67, 76, 94, 116, 113],
      risk: [43, 47, 51, 59, 70, 81, 79],
    },
    resourceTrend: {
      labels: ["08:25", "09:25", "10:25", "11:25", "12:25", "13:25", "14:25"],
      waterReserve: [76, 75, 74, 72, 71, 69, 69],
      demand: [55, 59, 64, 68, 72, 75, 74],
      weatherImpact: [28, 30, 32, 35, 38, 41, 40],
    },
    riskMix: [
      { label: "Environment", value: 39, color: "#b91c1c" },
      { label: "Resource", value: 17, color: "#b45309" },
      { label: "Operation", value: 10, color: "#0f766e" },
    ],
    drivers: [
      ["CEMS Stack B2", "+13% over threshold", "warning"],
      ["AQI Zone B", "121 AQI", "warning"],
      ["Water reserve", "69% available", "warning"],
      ["ERP water demand", "+9% vs baseline", "warning"],
      ["KPI / PMP", "91% on track", "success"],
    ],
    sources: [
      ["Water Level", "Near real-time", "2 min ago", 97, "Accepted", "success"],
      ["Weather", "Reference", "15 min ago", 93, "Accepted", "success"],
      ["Air Quality", "Near real-time", "1 min ago", 92, "Accepted", "success"],
      ["COD/BOD", "Batch", "09:30", 84, "Accepted", "success"],
      ["CEMS", "Near real-time", "1 min ago", 78, "Field validation", "warning"],
      ["ERP Utility", "Batch", "13:00", 91, "Accepted", "success"],
      ["KPI / PMP", "Batch", "Today", 87, "Accepted", "success"],
      ["GIS / EIA / WTMS", "Reference", "Today", 92, "Accepted", "success"],
    ],
  },
];

const state = {
  scenarioIndex: 0,
  language: "th",
  historyRange: "week",
};

const uiCopy = {
  th: {
    documentTitle: "Smart Operation Control Center Demo",
    appName: "Smart Operation Control Center",
    dailyBrief: "สรุปผู้บริหารประจำวัน",
    refreshAnalysis: "รีเฟรช AI Analysis",
    kpiIehi: "ดัชนีสุขภาพนิคมอุตสาหกรรม",
    kpiEnv: "ความเสี่ยงสิ่งแวดล้อม",
    kpiResource: "ความเสี่ยงทรัพยากร",
    kpiOperations: "การดำเนินงาน",
    kpiDataConfidence: "ความเชื่อมั่นข้อมูล",
    aiSummaryTitle: "สรุปผู้บริหารจาก AI",
    aiSummaryDesc: "สรุปจาก structured data, anomaly signal, risk score และ GIS context",
    decisionTitle: "เรื่องที่ผู้บริหารต้องตัดสินใจ",
    decisionDesc: "สิ่งที่ต้องตัดสินใจในรอบ brief นี้",
    decisionSla: "SLA 30 นาที",
    aiInputsTitle: "ข้อมูลนำเข้าการคำนวณของ AI",
    aiInputsDesc: "สัญญาณและโมดูลเบื้องหลังที่ AI ใช้ประกอบคะแนนและข้อเสนอแนะ",
    inputsActive: "4 inputs พร้อมใช้งาน",
    gisTitle: "บริบทความเสี่ยงบนแผนที่",
    gisDesc: "พื้นที่เสี่ยง, sensor anomaly และผลกระทบเชิงพื้นที่",
    zonePriority: "Zone B สำคัญ",
    alertsTitle: "Alerts สำคัญ",
    alertsDesc: "จัดลำดับตาม risk score และผลกระทบต่อการบริหาร",
    trendTitle: "แนวโน้มและปัจจัยเสี่ยง",
    trendDesc: "กราฟที่ผู้บริหารใช้ตรวจเหตุผลของคะแนน IEHI และข้อเสนอแนะจาก AI",
    chartEnvTrend: "แนวโน้มความเสี่ยงสิ่งแวดล้อม",
    chartResourceTrend: "แนวโน้มทรัพยากรและความต้องการใช้",
    chartRiskMix: "สัดส่วนปัจจัยเสี่ยง",
    chartProgress: "ความก้าวหน้าเชิงยุทธศาสตร์",
    historyTitle: "สถิติย้อนหลัง",
    historyDesc: "ดูแนวโน้มเหตุการณ์และประสิทธิภาพการจัดการย้อนหลัง",
    historyWeek: "รายอาทิตย์",
    historyMonth: "รายเดือน",
    historyYear: "รายปี",
    historyRangeAria: "เลือกช่วงเวลาสถิติย้อนหลัง",
    historyTrendTitle: "แนวโน้มคะแนนย้อนหลัง",
    historyInsightTitle: "ข้อสังเกตสำหรับผู้บริหาร",
    detail: "ดูรายละเอียด",
    heroDetail: "ดูเหตุผลจาก AI",
    summaryDetail: "ดูสรุป AI แบบละเอียด",
    aiConfidence: "ความมั่นใจ AI",
    rawSignal: "สัญญาณดิบ",
    riskChip: "Risk",
    riskScore: "Risk",
    onTrackChip: "ตามแผน",
    readyChip: "พร้อม",
    dataQuality: "คุณภาพข้อมูล",
    cemsReviewFallback: "Review",
    cemsWatchFallback: "CEMS watch",
    aqiWatchFallback: "AQI watch",
    waterWatchFallback: "Water watch",
    demandWatchFallback: "Demand watch",
    kpiPlanFallback: "KPI ตามแผน",
    envKpiDetail: "CEMS, AQI และ GIS context เป็น driver หลักของคะแนนความเสี่ยงสิ่งแวดล้อม",
    resourceKpiDetail: "ติดตาม water reserve และ ERP demand เพื่อคุมความเสี่ยงด้านทรัพยากร",
    operationKpiDetail: "KPI และ PMP ส่วนใหญ่ยังอยู่ในแผน แต่ต้องติดตามผลกระทบจาก incident window",
    dataKpiDetail: "คะแนนนี้สะท้อนความพร้อมของข้อมูลจาก source หลัก โดย CEMS ยังเป็น source ที่ต้องยืนยันเพิ่ม",
    lineLabels: {
      aqi: "AQI",
      cems: "CEMS",
      risk: "Risk",
      waterReserve: "Reserve",
      demand: "Demand",
      weatherImpact: "Weather",
    },
    historyLineLabels: {
      iehi: "IEHI",
      envRisk: "สิ่งแวดล้อม",
      resourceRisk: "ทรัพยากร",
    },
    riskMixLabels: ["สิ่งแวดล้อม", "ทรัพยากร", "การดำเนินงาน"],
    languageToggle: "EN",
    languageAria: "Switch language to English",
  },
  en: {
    documentTitle: "Smart Operation Control Center Demo",
    appName: "Smart Operation Control Center",
    dailyBrief: "Daily Executive Brief",
    refreshAnalysis: "Refresh AI Analysis",
    kpiIehi: "Industrial Estate Health Index",
    kpiEnv: "Environmental Risk",
    kpiResource: "Resource Risk",
    kpiOperations: "Operations",
    kpiDataConfidence: "Data Confidence",
    aiSummaryTitle: "AI Executive Summary",
    aiSummaryDesc: "Summary generated from structured data, anomaly signals, risk scores, and GIS context",
    decisionTitle: "Executive Decision Required",
    decisionDesc: "Decisions needed for this briefing cycle",
    decisionSla: "30 min SLA",
    aiInputsTitle: "AI Calculation Inputs",
    aiInputsDesc: "Signals and modules used by AI to support scores and recommendations",
    inputsActive: "4 inputs active",
    gisTitle: "GIS Risk Context",
    gisDesc: "Risk areas, sensor anomalies, and spatial impact context",
    zonePriority: "Zone B Priority",
    alertsTitle: "Priority Alerts",
    alertsDesc: "Ranked by risk score and executive impact",
    trendTitle: "Trend & Risk Drivers",
    trendDesc: "Charts executives use to understand IEHI score drivers and AI recommendations",
    chartEnvTrend: "Environmental Risk Trend",
    chartResourceTrend: "Resource & Demand Trend",
    chartRiskMix: "Risk Contribution",
    chartProgress: "Strategic Progress",
    historyTitle: "Historical Statistics",
    historyDesc: "Review incident trends and management performance over time",
    historyWeek: "Weekly",
    historyMonth: "Monthly",
    historyYear: "Yearly",
    historyRangeAria: "Select historical statistics range",
    historyTrendTitle: "Historical Score Trend",
    historyInsightTitle: "Executive Observations",
    detail: "View details",
    heroDetail: "View AI rationale",
    summaryDetail: "View detailed AI summary",
    aiConfidence: "AI confidence",
    rawSignal: "Raw signal",
    riskChip: "Risk",
    riskScore: "Risk",
    onTrackChip: "On track",
    readyChip: "Ready",
    dataQuality: "Data quality",
    cemsReviewFallback: "Review",
    cemsWatchFallback: "CEMS watch",
    aqiWatchFallback: "AQI watch",
    waterWatchFallback: "Water watch",
    demandWatchFallback: "Demand watch",
    kpiPlanFallback: "KPI on plan",
    envKpiDetail: "CEMS, AQI, and GIS context are the main drivers behind the environmental risk score.",
    resourceKpiDetail: "Monitor water reserve and ERP demand to control resource risk.",
    operationKpiDetail: "Most KPI and PMP workstreams remain on plan, while the incident window still needs monitoring.",
    dataKpiDetail: "This score reflects readiness across core data sources, with CEMS still requiring additional validation.",
    lineLabels: {
      aqi: "AQI",
      cems: "CEMS",
      risk: "Risk",
      waterReserve: "Reserve",
      demand: "Demand",
      weatherImpact: "Weather",
    },
    historyLineLabels: {
      iehi: "IEHI",
      envRisk: "Env Risk",
      resourceRisk: "Resource",
    },
    riskMixLabels: ["Environment", "Resource", "Operation"],
    languageToggle: "TH",
    languageAria: "เปลี่ยนภาษาเป็นไทย",
  },
};

let historicalStats = {
  week: {
    labels: {
      th: ["จ", "อ", "พ", "พฤ", "ศ", "ส", "อา"],
      en: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
    },
    iehi: [78, 77, 76, 75, 73, 74, 72],
    envRisk: [61, 64, 66, 71, 79, 80, 84],
    resourceRisk: [51, 52, 54, 56, 58, 57, 58],
    th: {
      stats: [
        { label: "Alerts สำคัญ", value: "12 ครั้ง", note: "+3 จากสัปดาห์ก่อน", type: "warning" },
        { label: "Env Risk เฉลี่ย", value: "72/100", note: "Zone B เป็น driver หลัก", type: "danger" },
        { label: "ปิดงานตาม SLA", value: "91%", note: "6 จาก 7 งานปิดในเวลา", type: "success" },
        { label: "Water reserve เฉลี่ย", value: "70%", note: "ยังคุมได้ แต่ demand สูงขึ้น", type: "warning" },
      ],
      insights: [
        "ความเสี่ยงสิ่งแวดล้อมเพิ่มชัดช่วง 3 วันล่าสุดจาก CEMS และ AQI",
        "ทีมปฏิบัติการยังปิด action ตาม SLA ได้ดี จึงยังไม่ต้องยกระดับเป็น crisis mode",
        "Resource risk ยังอยู่ระดับ watch เพราะ water demand สูงกว่าฐานวันทำงาน",
      ],
    },
    en: {
      stats: [
        { label: "Priority Alerts", value: "12 cases", note: "+3 vs last week", type: "warning" },
        { label: "Avg Env Risk", value: "72/100", note: "Zone B remains the main driver", type: "danger" },
        { label: "SLA Closure", value: "91%", note: "6 of 7 actions closed on time", type: "success" },
        { label: "Avg Water Reserve", value: "70%", note: "Controlled, with rising demand", type: "warning" },
      ],
      insights: [
        "Environmental risk increased over the last 3 days, led by CEMS and AQI signals.",
        "Operations still close actions within SLA, so crisis mode is not required yet.",
        "Resource risk remains on watch because water demand is above workday baseline.",
      ],
    },
  },
  month: {
    labels: {
      th: ["W1", "W2", "W3", "W4"],
      en: ["W1", "W2", "W3", "W4"],
    },
    iehi: [80, 78, 75, 72],
    envRisk: [56, 61, 69, 78],
    resourceRisk: [48, 52, 55, 58],
    th: {
      stats: [
        { label: "Alerts สำคัญ", value: "38 ครั้ง", note: "ส่วนใหญ่เกิดใน Zone B", type: "warning" },
        { label: "Env Risk เฉลี่ย", value: "66/100", note: "+10 จุดจากต้นเดือน", type: "danger" },
        { label: "ปิดงานตาม SLA", value: "88%", note: "ลดลง 3 จุดจากเดือนก่อน", type: "warning" },
        { label: "Water reserve เฉลี่ย", value: "72%", note: "ต่ำสุด 68% ในสัปดาห์ล่าสุด", type: "warning" },
      ],
      insights: [
        "แนวโน้มรายเดือนชี้ว่า Environmental Risk เร่งขึ้นต่อเนื่องตั้งแต่สัปดาห์ที่ 3",
        "SLA closure เริ่มลดลง ควรดู capacity ทีมภาคสนามหาก alert เพิ่มต่อ",
        "Water reserve ยังไม่วิกฤต แต่มีแนวโน้มลดพร้อม demand ที่สูงขึ้น",
      ],
    },
    en: {
      stats: [
        { label: "Priority Alerts", value: "38 cases", note: "Mostly from Zone B", type: "warning" },
        { label: "Avg Env Risk", value: "66/100", note: "+10 pts from month start", type: "danger" },
        { label: "SLA Closure", value: "88%", note: "-3 pts vs last month", type: "warning" },
        { label: "Avg Water Reserve", value: "72%", note: "Lowest at 68% this week", type: "warning" },
      ],
      insights: [
        "Monthly trend shows environmental risk accelerating since week 3.",
        "SLA closure is starting to soften, so field team capacity should be watched if alerts rise.",
        "Water reserve is not critical yet, but it is declining while demand increases.",
      ],
    },
  },
  year: {
    labels: {
      th: ["Q1", "Q2", "Q3", "Q4"],
      en: ["Q1", "Q2", "Q3", "Q4"],
    },
    iehi: [82, 80, 77, 74],
    envRisk: [48, 54, 62, 68],
    resourceRisk: [44, 49, 53, 57],
    th: {
      stats: [
        { label: "Alerts สำคัญ", value: "142 ครั้ง", note: "ลด false alarm ได้ 18%", type: "info" },
        { label: "Env Risk เฉลี่ย", value: "58/100", note: "สูงสุดใน Q4", type: "warning" },
        { label: "ปิดงานตาม SLA", value: "90%", note: "คงเป้าหมายทั้งปี", type: "success" },
        { label: "Water reserve เฉลี่ย", value: "75%", note: "ต่ำกว่าปีก่อน 4 จุด", type: "warning" },
      ],
      insights: [
        "ภาพรวมทั้งปี IEHI ลดลงตามแรงกดดันด้านสิ่งแวดล้อมและทรัพยากร",
        "SLA closure ยังแข็งแรง เป็นจุดที่ช่วยลดผลกระทบต่อการดำเนินงาน",
        "ควรใช้ Q4 เป็น baseline สำหรับแผนลดความเสี่ยงสิ่งแวดล้อมปีถัดไป",
      ],
    },
    en: {
      stats: [
        { label: "Priority Alerts", value: "142 cases", note: "False alarms down 18%", type: "info" },
        { label: "Avg Env Risk", value: "58/100", note: "Highest in Q4", type: "warning" },
        { label: "SLA Closure", value: "90%", note: "On annual target", type: "success" },
        { label: "Avg Water Reserve", value: "75%", note: "-4 pts vs last year", type: "warning" },
      ],
      insights: [
        "Full-year IEHI declined under environmental and resource pressure.",
        "SLA closure remains strong and helps limit operational impact.",
        "Q4 should be used as the baseline for next year's environmental risk reduction plan.",
      ],
    },
  },
};

const scenarioLanguageOverrides = [
  {
    en: {
      headline: "Estate is at Warning due to environmental risk in Zone B",
      summary:
        "CEMS Stack B2 has remained 18% above the watch threshold for 42 minutes, while AQI in Zone B has increased to 126. NE wind direction raises the potential impact to the eastern community area. The system recommends inspecting Stack B2, validating sensor health, and preparing an executive incident brief before any external notification.",
      scores: {
        status: "Warning",
        statusType: "warning",
        reason: "14 points below baseline due to Environmental Risk in Zone B",
      },
      decisionStrip: [
        ["Decision priority", "Approve Stack B2 inspection", "danger"],
        ["Expected impact", "Reduce risk by 12-18 pts", ""],
        ["Owner", "Environment Team", ""],
        ["Next update", "14:40 ICT", "warning"],
      ],
      decisions: [
        {
          title: "Approve field team inspection at Stack B2",
          detail: "Use CEMS, AQI, and GIS context to confirm whether this is a real incident or sensor drift.",
          meta: "30 min SLA · Zone B2",
          type: "danger",
        },
        {
          title: "Prepare executive incident brief",
          detail: "Summarize impact, action plan, and external notification criteria for executive approval.",
          meta: "Owner: Estate Director Office",
          type: "warning",
        },
        {
          title: "No community notification yet",
          detail: "Wait for sensor health confirmation and the next wind update to avoid a false alarm.",
          meta: "Review again 14:40",
          type: "info",
        },
      ],
      aiModules: [
        {
          name: "Anomaly Detection",
          status: "Critical signal",
          detail: "Isolation Forest and threshold rules detect CEMS B2 and AQI moving together.",
        },
        {
          name: "Environmental Risk Scoring",
          status: "High",
          detail: "CEMS 45%, AQI 32%, COD/BOD 8%, anomaly adjustment 15%.",
        },
        {
          name: "Resource Risk Scoring",
          status: "Watch",
          detail: "Water reserve 68%, ERP demand +12%, rain chance 18%.",
        },
        {
          name: "Executive Summary LLM",
          status: "Ready",
          detail: "Summarizes structured data only; the LLM does not calculate the core score.",
        },
      ],
      alerts: [
        ["Critical", "CEMS Stack B2 anomaly", "Emission is 18% above threshold for 42 consecutive minutes.", "14:08", 94, "danger"],
        ["High", "Air Quality rising in Zone B", "AQI reached 126 and has increased continuously for 3 hours.", "13:56", 84, "warning"],
        ["Medium", "Water demand above baseline", "ERP utility signal is 12% above average working-day baseline.", "13:20", 62, "warning"],
        ["Info", "KPI portfolio remains on track", "7 of 8 strategic projects are progressing according to plan.", "12:45", 28, "info"],
      ],
      drivers: [
        ["CEMS Stack B2", "+18% over threshold", "danger"],
        ["AQI Zone B", "126 AQI", "warning"],
        ["Water reserve", "68% available", "warning"],
        ["ERP water demand", "+12% vs baseline", "warning"],
        ["KPI / PMP", "91% on track", "success"],
      ],
      sources: [
        ["Water Level", "Near real-time", "2 min ago", 97, "Accepted", "success"],
        ["Weather", "Reference", "15 min ago", 93, "Accepted", "success"],
        ["Air Quality", "Near real-time", "1 min ago", 90, "Accepted", "success"],
        ["COD/BOD", "Batch", "09:30", 84, "Accepted", "success"],
        ["CEMS", "Near real-time", "1 min ago", 72, "Needs sensor review", "warning"],
        ["ERP Utility", "Batch", "13:00", 91, "Accepted", "success"],
        ["KPI / PMP", "Batch", "Today", 87, "Accepted", "success"],
        ["GIS / EIA / WTMS", "Reference", "Today", 92, "Accepted", "success"],
      ],
      riskMixLabels: ["Environment", "Resource", "Operation"],
    },
  },
  {
    en: {
      headline: "AI confirms risk remains contained in Zone B with no spread detected",
      summary:
        "The latest cycle still shows CEMS Stack B2 above the watch threshold, but AQI is stabilizing and no additional anomaly is detected in Zone C. The system recommends continuing the planned field inspection and monitoring every 15 minutes until CEMS returns to the normal range.",
      scores: {
        status: "Warning",
        statusType: "warning",
        reason: "Situation remains in watch mode, but the trend is starting to stabilize.",
      },
      decisionStrip: [
        ["Decision priority", "Continue Zone B inspection", "warning"],
        ["Expected impact", "Control incident window", ""],
        ["Owner", "Environment Team", ""],
        ["Next update", "14:40 ICT", "warning"],
      ],
      decisions: [
        {
          title: "Continue Stack B2 inspection",
          detail: "Ask the field team to validate CEMS values and sensor status before closing the alert.",
          meta: "30 min SLA · Zone B2",
          type: "warning",
        },
        {
          title: "Monitor Zone C every 15 minutes",
          detail: "No spread is detected yet, but downstream AQI and wind direction should remain under watch.",
          meta: "Monitoring mode",
          type: "info",
        },
        {
          title: "Prepare a short executive update",
          detail: "Use it in the next update cycle if values normalize or escalation to incident status is needed.",
          meta: "Owner: Operation Control",
          type: "info",
        },
      ],
      aiModules: [
        {
          name: "Anomaly Detection",
          status: "Active signal",
          detail: "The anomaly signal has decreased slightly but remains above the watch level.",
        },
        {
          name: "Environmental Risk Scoring",
          status: "High",
          detail: "AQI is stabilizing, but CEMS remains the main driver of the score.",
        },
        {
          name: "Resource Risk Scoring",
          status: "Watch",
          detail: "Resource risk has decreased slightly as demand begins to stabilize.",
        },
        {
          name: "Executive Summary LLM",
          status: "Ready",
          detail: "Uses structured summary data from the 14:25 cycle for the executive brief.",
        },
      ],
      alerts: [
        ["High", "CEMS Stack B2 still elevated", "Emission remains 13% above threshold but is beginning to stabilize.", "14:23", 86, "warning"],
        ["High", "Zone B AQI watch", "AQI decreased from 126 to 121 but remains above average.", "14:21", 78, "warning"],
        ["Medium", "Water demand watch", "Demand remains 9% above the average baseline.", "14:10", 58, "warning"],
        ["Info", "No Zone C anomaly", "No downstream anomaly has been detected.", "14:20", 22, "info"],
      ],
      drivers: [
        ["CEMS Stack B2", "+13% over threshold", "warning"],
        ["AQI Zone B", "121 AQI", "warning"],
        ["Water reserve", "69% available", "warning"],
        ["ERP water demand", "+9% vs baseline", "warning"],
        ["KPI / PMP", "91% on track", "success"],
      ],
      sources: [
        ["Water Level", "Near real-time", "2 min ago", 97, "Accepted", "success"],
        ["Weather", "Reference", "15 min ago", 93, "Accepted", "success"],
        ["Air Quality", "Near real-time", "1 min ago", 92, "Accepted", "success"],
        ["COD/BOD", "Batch", "09:30", 84, "Accepted", "success"],
        ["CEMS", "Near real-time", "1 min ago", 78, "Field validation", "warning"],
        ["ERP Utility", "Batch", "13:00", 91, "Accepted", "success"],
        ["KPI / PMP", "Batch", "Today", 87, "Accepted", "success"],
        ["GIS / EIA / WTMS", "Reference", "Today", 92, "Accepted", "success"],
      ],
      riskMixLabels: ["Environment", "Resource", "Operation"],
    },
  },
];

let estateMap;
let estateMapBounds;
let estateMapResizeTimer;
let estateMapResizeObserver;

const estateMapConfig = {
  // TODO: Replace this center with the real industrial estate center coordinate: [latitude, longitude].
  center: [12.6867, 101.1398],
  zoom: 13,
  zones: [
    {
      name: "Zone A",
      type: "normal",
      // TODO: Replace sample polygon coordinates with the real Zone A boundary.
      coordinates: [
        [12.679034, 101.113438],
        [12.692040, 101.114103],
        [12.692616, 101.108011],
        [12.695913, 101.104600],
        [12.716054, 101.106402],
        [12.745027, 101.113978],
        [12.728418, 101.142528],
        [12.714472, 101.134622],
        [12.674860, 101.132715],
      ],
    },
    {
      name: "Zone B",
      type: "danger",
      // TODO: Replace sample polygon coordinates with the real Zone B boundary.
      coordinates: [
        [12.728418, 101.142528],
        [12.714472, 101.134622],
        [12.690215, 101.133270],
        [12.691346, 101.154877],
        [12.692435, 101.165269],
        [12.702120, 101.164679],
        [12.707005, 101.164585],
        [12.713227, 101.168571],
      ],
    },
    {
      name: "Zone C",
      type: "normal",
      // TODO: Replace sample polygon coordinates with the real Zone C boundary.
      coordinates: [
        [12.690215, 101.133270],
        [12.691312, 101.154486],
        [12.683158, 101.154794],
        [12.683373, 101.160698],
        [12.672069, 101.161257],
        [12.668514, 101.158003],
        [12.661549, 101.157955],
        [12.661386, 101.166441],
        [12.640017, 101.166301],
        [12.640125, 101.157127],
        [12.658199, 101.157243],
        [12.658229, 101.151439],
        [12.673597, 101.152048],
        [12.673323, 101.139176],
        [12.662716, 101.139210],
        [12.654561, 101.143424],
        [12.649355, 101.138121],
        [12.642866, 101.144383],
        [12.640234, 101.141848],
        [12.649584, 101.132565],
      ],
    },
  ],
  points: [
    {
      name: "CEMS Stack B2",
      type: "danger",
      value: "118% threshold",
      coordinate: [12.700643, 101.147349],
    },
    {
      name: "Air Quality Station B",
      type: "warning",
      value: "126 AQI",
      // TODO: Replace with the real air quality station coordinate.
      coordinate: [12.679644, 101.146682],
    },
    {
      name: "Water Reservoir A",
      type: "success",
      value: "68% reserve",
      // TODO: Replace with the real reservoir/supply point coordinate.
      coordinate: [12.706561, 101.119993],
    },
  ],
};

function $(id) {
  return document.getElementById(id);
}

function ui(key) {
  return uiCopy[state.language]?.[key] ?? uiCopy.en[key] ?? key;
}

function clamp(value, min = 0, max = 100) {
  return Math.max(min, Math.min(max, value));
}

function average(values) {
  if (!values.length) return 0;
  return values.reduce((sum, value) => sum + value, 0) / values.length;
}

function latest(items) {
  return items[items.length - 1];
}

function calculateCemsRisk(sample) {
  return clamp((sample.cemsThresholdPct - 75) * 2);
}

function calculateAqiRisk(sample) {
  return clamp(sample.aqi - 42);
}

function calculateEnvironmentalRisk(sample) {
  const cemsRisk = calculateCemsRisk(sample);
  const aqiRisk = calculateAqiRisk(sample);
  const anomalyRisk = clamp(sample.anomalyScore * 100);
  return Math.round(cemsRisk * 0.45 + aqiRisk * 0.32 + sample.codBodRisk * 0.08 + anomalyRisk * 0.15);
}

function calculateResourceRisk(sample) {
  const waterStress = 100 - sample.waterReserve;
  const demandRisk = clamp(sample.erpDemandVsBaseline * 6);
  const lowRainRisk = 100 - sample.rainChance;
  return Math.round(waterStress * 0.42 + demandRisk * 0.4 + lowRainRisk * 0.18);
}

function calculateIehiScore(environmentalRisk, resourceRisk, anomalyScore) {
  return Math.round(clamp(100 - environmentalRisk * 0.22 - resourceRisk * 0.1 - anomalyScore * 4));
}

function scoreType(value) {
  if (value >= 80) return "danger";
  if (value >= 55) return "warning";
  return "success";
}

function sourceRows(sources) {
  return sources.map(({ name, mode, updated, quality, status, type }) => [name, mode, updated, quality, status, type]);
}

function calculateDataConfidence(sources) {
  const baseScore = Math.round(average(sources.map((source) => source.quality)));
  const hasWeakSource = sources.some((source) => source.quality < 75);
  return clamp(baseScore + (hasWeakSource ? 0 : 1));
}

function buildCalculatedScenario(rawScenario, fallback) {
  const samples = rawScenario.samples;
  const current = latest(samples);
  const environmentalRisk = calculateEnvironmentalRisk(current);
  const resourceRisk = calculateResourceRisk(current);
  const dataConfidence = calculateDataConfidence(rawScenario.sourceQuality);
  const operationProgress = rawScenario.operations.projectProgressPct;
  const anomalyScore = Math.round(current.anomalyScore * 100);
  const iehi = calculateIehiScore(environmentalRisk, resourceRisk, current.anomalyScore);
  const cemsOver = Math.max(0, Math.round(current.cemsThresholdPct - 100));
  const aqiRisk = calculateAqiRisk(current);
  const demandIndex = Math.round(clamp(55 + current.erpDemandVsBaseline * 2));
  const cemsSource = rawScenario.sourceQuality.find((source) => source.name === "CEMS");
  const sourceStatus = cemsSource?.status || "Review";

  return {
    ...fallback,
    reportTime: rawScenario.reportTime || fallback.reportTime,
    modelConfidence: clamp(dataConfidence - (anomalyScore >= 90 ? 2 : 1)),
    scores: {
      ...fallback.scores,
      iehi,
      environmentalRisk,
      resourceRisk,
      operationProgress,
      dataConfidence,
      status: iehi <= 60 ? "Critical" : iehi <= 75 ? "Warning" : "Normal",
      statusType: iehi <= 60 ? "danger" : iehi <= 75 ? "warning" : "success",
    },
    aiModules: [
      {
        name: "Anomaly Detection",
        status: anomalyScore >= 90 ? "Critical signal" : "Active signal",
        score: anomalyScore,
        value: current.anomalyScore.toFixed(2),
        detail: `คำนวณจาก CEMS ${current.cemsThresholdPct}% threshold, AQI ${current.aqi} และ anomaly score ${current.anomalyScore.toFixed(2)}`,
        type: scoreType(anomalyScore),
      },
      {
        name: "Environmental Risk Scoring",
        status: environmentalRisk >= 80 ? "High" : "Watch",
        score: environmentalRisk,
        value: `${environmentalRisk}/100`,
        detail: `คำนวณจาก CEMS ${Math.round(calculateCemsRisk(current))}, AQI ${Math.round(aqiRisk)}, COD/BOD ${current.codBodRisk} และ anomaly ${anomalyScore}`,
        type: scoreType(environmentalRisk),
      },
      {
        name: "Resource Risk Scoring",
        status: resourceRisk >= 60 ? "Watch" : "Stable",
        score: resourceRisk,
        value: `${resourceRisk}/100`,
        detail: `คำนวณจาก water reserve ${current.waterReserve}%, ERP demand +${current.erpDemandVsBaseline}% และ rain chance ${current.rainChance}%`,
        type: scoreType(resourceRisk),
      },
      {
        name: "Executive Summary LLM",
        status: "Ready",
        score: clamp(dataConfidence - (anomalyScore >= 90 ? 2 : 1)),
        value: `${clamp(dataConfidence - (anomalyScore >= 90 ? 2 : 1))}%`,
        detail: "ใช้ผลคำนวณจาก structured mock data เพื่อสร้าง executive summary ไม่ใช้ LLM คำนวณคะแนนหลัก",
        type: "info",
      },
    ],
    alerts: [
      [
        environmentalRisk >= 80 ? "Critical" : "High",
        anomalyScore >= 90 ? "CEMS Stack B2 anomaly" : "CEMS Stack B2 still elevated",
        `Emission สูงกว่า threshold ${cemsOver}% จาก mock CEMS reading ล่าสุด`,
        rawScenario.reportTime?.split(" · ")[1]?.replace(" ICT", "") || current.time,
        clamp(environmentalRisk + 10),
        environmentalRisk >= 80 ? "danger" : "warning",
      ],
      [
        "High",
        "Air Quality rising in Zone B",
        `AQI ล่าสุด ${current.aqi} และ risk signal ${Math.round(aqiRisk)}/100`,
        samples[Math.max(0, samples.length - 2)]?.time || current.time,
        Math.round(aqiRisk),
        "warning",
      ],
      [
        "Medium",
        "Water demand above baseline",
        `ERP usage signal สูงกว่าค่าเฉลี่ยวันทำงาน ${current.erpDemandVsBaseline}%`,
        samples[Math.max(0, samples.length - 3)]?.time || current.time,
        clamp(resourceRisk + 4),
        "warning",
      ],
      [
        "Info",
        "KPI portfolio remains on track",
        `${rawScenario.operations.kpiOnTrack} จาก ${rawScenario.operations.kpiTotal} โครงการยุทธศาสตร์มี progress ตามแผน`,
        "12:45",
        clamp(100 - operationProgress + 19),
        "info",
      ],
    ],
    envTrend: {
      labels: samples.map((sample) => sample.time),
      aqi: samples.map((sample) => sample.aqi),
      cems: samples.map((sample) => sample.cemsThresholdPct),
      risk: samples.map(calculateEnvironmentalRisk),
    },
    resourceTrend: {
      labels: samples.map((sample) => sample.time),
      waterReserve: samples.map((sample) => sample.waterReserve),
      demand: samples.map((sample) => Math.round(clamp(55 + sample.erpDemandVsBaseline * 2))),
      weatherImpact: samples.map((sample) => sample.weatherImpact),
    },
    riskMix: [
      { label: "Environment", value: Math.round(environmentalRisk * 0.5), color: "#b91c1c" },
      { label: "Resource", value: Math.round(resourceRisk * 0.31), color: "#b45309" },
      { label: "Operation", value: Math.round((100 - operationProgress) * 1.3), color: "#0f766e" },
    ],
    drivers: [
      ["CEMS Stack B2", `+${cemsOver}% over threshold`, environmentalRisk >= 80 ? "danger" : "warning"],
      ["AQI Zone B", `${current.aqi} AQI`, "warning"],
      ["Water reserve", `${current.waterReserve}% available`, current.waterReserve < 70 ? "warning" : "success"],
      ["ERP water demand", `+${current.erpDemandVsBaseline}% vs baseline`, "warning"],
      ["KPI / PMP", `${operationProgress}% on track`, "success"],
    ],
    sources: sourceRows(rawScenario.sourceQuality),
  };
}

function buildHistoricalStats(rawHistorical) {
  return Object.fromEntries(
    Object.entries(rawHistorical).map(([range, item]) => {
      const records = item.records;
      const totalAlerts = records.reduce((sum, record) => sum + record.priorityAlerts, 0);
      const alertDelta = totalAlerts - (item.previousAlerts || totalAlerts);
      const avgEnvRisk = Math.round(average(records.map((record) => record.envRisk)));
      const avgSla = Math.round(average(records.map((record) => record.slaClosure)));
      const avgWater = Math.round(average(records.map((record) => record.waterReserve)));
      const latestRecord = latest(records);
      const falseAlarmReduction = latestRecord.falseAlarmReduction || 18;
      const alertScopeTh = range === "week" ? "สัปดาห์ก่อน" : range === "month" ? "เดือนก่อน" : "ปีก่อน";
      const alertScopeEn = range === "week" ? "last week" : range === "month" ? "last month" : "last year";

      return [
        range,
        {
          labels: item.labels,
          iehi: records.map((record) => record.iehi),
          envRisk: records.map((record) => record.envRisk),
          resourceRisk: records.map((record) => record.resourceRisk),
          th: {
            stats: [
              { label: "Alerts สำคัญ", value: `${totalAlerts} ครั้ง`, note: `${alertDelta >= 0 ? "+" : ""}${alertDelta} จาก${alertScopeTh}`, type: totalAlerts >= 30 ? "warning" : "info" },
              { label: "Env Risk เฉลี่ย", value: `${avgEnvRisk}/100`, note: `ล่าสุด ${latestRecord.envRisk}/100`, type: avgEnvRisk >= 65 ? "danger" : "warning" },
              { label: "ปิดงานตาม SLA", value: `${avgSla}%`, note: avgSla >= 90 ? "ยังคงเป้าหมาย" : "เริ่มต่ำกว่าเป้าหมาย", type: avgSla >= 90 ? "success" : "warning" },
              { label: "Water reserve เฉลี่ย", value: `${avgWater}%`, note: `ล่าสุด ${latestRecord.waterReserve}%`, type: avgWater < 73 ? "warning" : "success" },
            ],
            insights: [
              avgEnvRisk >= 65
                ? "ความเสี่ยงสิ่งแวดล้อมเป็นแรงกดดันหลักของ IEHI ในช่วงเวลานี้"
                : "ความเสี่ยงสิ่งแวดล้อมยังอยู่ในกรอบเฝ้าระวัง แต่ควรติดตาม Zone B ต่อ",
              avgSla >= 90
                ? "ทีมปฏิบัติการยังปิด action ตาม SLA ได้ดี จึงช่วยลดผลกระทบเชิงบริหาร"
                : "SLA closure เริ่มลดลง ควรดู capacity ทีมภาคสนามหาก alert เพิ่มต่อ",
              range === "year"
                ? `ทั้งปีลด false alarm ได้ประมาณ ${falseAlarmReduction}% จากการใช้ AI Analytics ช่วยคัดกรอง`
                : "สัญญาณย้อนหลังช่วยยืนยันว่าควรเน้นตรวจ CEMS, AQI และ water demand ในรอบถัดไป",
            ],
          },
          en: {
            stats: [
              { label: "Priority Alerts", value: `${totalAlerts} cases`, note: `${alertDelta >= 0 ? "+" : ""}${alertDelta} vs ${alertScopeEn}`, type: totalAlerts >= 30 ? "warning" : "info" },
              { label: "Avg Env Risk", value: `${avgEnvRisk}/100`, note: `Latest ${latestRecord.envRisk}/100`, type: avgEnvRisk >= 65 ? "danger" : "warning" },
              { label: "SLA Closure", value: `${avgSla}%`, note: avgSla >= 90 ? "On target" : "Below target", type: avgSla >= 90 ? "success" : "warning" },
              { label: "Avg Water Reserve", value: `${avgWater}%`, note: `Latest ${latestRecord.waterReserve}%`, type: avgWater < 73 ? "warning" : "success" },
            ],
            insights: [
              avgEnvRisk >= 65
                ? "Environmental risk is the main pressure on IEHI in this period."
                : "Environmental risk remains in watch range, but Zone B should continue to be monitored.",
              avgSla >= 90
                ? "Operations are still closing actions within SLA, limiting management impact."
                : "SLA closure is softening, so field team capacity should be watched if alerts rise.",
              range === "year"
                ? `AI Analytics helped reduce false alarms by about ${falseAlarmReduction}% this year.`
                : "Historical signals confirm the next cycle should focus on CEMS, AQI, and water demand.",
            ],
          },
        },
      ];
    }),
  );
}

function applyMockAnalyticsData(rawData) {
  if (Array.isArray(rawData.scenarios)) {
    scenarios = scenarios.map((scenario, index) =>
      rawData.scenarios[index] ? buildCalculatedScenario(rawData.scenarios[index], scenario) : scenario,
    );
  }

  if (rawData.historical) {
    historicalStats = buildHistoricalStats(rawData.historical);
  }
}

async function loadMockAnalyticsData() {
  try {
    const response = await fetch("./mock-data.json", { cache: "no-store" });
    if (!response.ok) throw new Error(`mock-data.json ${response.status}`);
    const rawData = await response.json();
    applyMockAnalyticsData(rawData);
  } catch (error) {
    console.warn("Using embedded fallback analytics data:", error);
  }
}

function applyStaticCopy() {
  document.documentElement.lang = state.language;
  document.title = ui("documentTitle");

  document.querySelectorAll("[data-i18n]").forEach((element) => {
    element.textContent = ui(element.dataset.i18n);
  });

  const toggle = $("languageToggle");
  if (toggle) {
    toggle.textContent = ui("languageToggle");
    toggle.setAttribute("aria-label", ui("languageAria"));
    toggle.title = ui("languageAria");
  }

  const historyControls = $("historyControls");
  if (historyControls) {
    historyControls.setAttribute("aria-label", ui("historyRangeAria"));
  }

  const mapTarget = $("estateMap");
  if (mapTarget) {
    mapTarget.setAttribute(
      "aria-label",
      state.language === "th"
        ? "แผนที่ Leaflet แสดงโซนนิคม จุดแจ้งเตือน CEMS และแหล่งน้ำสำรอง"
        : "Leaflet map showing estate zones, CEMS alert point, and water reserve",
    );
  }
}

function getLocalizedScenario() {
  const base = scenarios[state.scenarioIndex];
  const override = scenarioLanguageOverrides[state.scenarioIndex]?.[state.language];
  const riskMixLabels = override?.riskMixLabels || uiCopy[state.language]?.riskMixLabels;

  if (!override) {
    return {
      ...base,
      riskMix: base.riskMix.map((item, index) => ({
        ...item,
        label: riskMixLabels?.[index] || item.label,
      })),
    };
  }

  return {
    ...base,
    ...override,
    scores: {
      ...base.scores,
      ...override.scores,
    },
    aiModules: base.aiModules.map((module, index) => ({
      ...module,
      ...(override.aiModules?.[index] || {}),
    })),
    riskMix: base.riskMix.map((item, index) => ({
      ...item,
      label: riskMixLabels?.[index] || item.label,
    })),
  };
}

function setClock() {
  const now = new Date();
  const clock = $("clock");
  if (!clock) return;
  clock.textContent = now.toLocaleTimeString("th-TH", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });
}

function statusClass(type) {
  return ["success", "warning", "danger", "info"].includes(type) ? type : "";
}

function renderStatusHeadline(element, headline, status, statusType) {
  const className = statusClass(statusType || status.toLowerCase());
  const statusIndex = headline.toLowerCase().indexOf(status.toLowerCase());

  element.textContent = "";

  if (!className || statusIndex === -1) {
    element.textContent = headline;
    return;
  }

  const beforeStatus = headline.slice(0, statusIndex);
  const statusText = headline.slice(statusIndex, statusIndex + status.length);
  const afterStatus = headline.slice(statusIndex + status.length);
  const statusElement = document.createElement("span");

  statusElement.className = `headline-status ${className}`;
  statusElement.textContent = statusText;
  element.append(document.createTextNode(beforeStatus), statusElement, document.createTextNode(afterStatus));
}

function findDriver(data, keyword, fallback) {
  const driver = data.drivers.find(([label]) => label.toLowerCase().includes(keyword.toLowerCase()));
  return driver ? driver[1] : fallback;
}

function findSourceStatus(data, sourceName, fallback) {
  const source = data.sources.find(([name]) => name.toLowerCase() === sourceName.toLowerCase());
  return source ? source[4] : fallback;
}

function renderCompactDetailAfter(anchor, className, summaryText, detailText) {
  const parent = anchor?.parentElement;
  if (!parent) return;

  let detail = parent.querySelector(`details.${className}`);
  if (!detail) {
    detail = document.createElement("details");
    detail.className = `compact-detail ${className}`;

    const summary = document.createElement("summary");
    const paragraph = document.createElement("p");
    detail.append(summary, paragraph);
    anchor.after(detail);
  }

  detail.querySelector("summary").textContent = summaryText;
  detail.querySelector("p").textContent = detailText;
}

function renderKpiSummary(gaugeId, chips, detailText) {
  const gauge = $(gaugeId);
  const card = gauge?.closest(".health-card");
  if (!card) return;

  let body = card.querySelector(".kpi-card-body");
  if (!body) {
    body = document.createElement("div");
    body.className = "kpi-card-body";
    card.append(body);
  }

  body.innerHTML = "";

  const chipRow = document.createElement("div");
  chipRow.className = "chip-row kpi-chip-row";
  chips.forEach((chip) => {
    const item = document.createElement("span");
    item.className = "insight-chip";
    item.textContent = chip;
    chipRow.append(item);
  });

  const detail = document.createElement("details");
  detail.className = "compact-detail kpi-detail card-detail";
  const summary = document.createElement("summary");
  summary.setAttribute("aria-label", "ดูรายละเอียด");
  summary.title = "ดูรายละเอียด";
  summary.innerHTML = '<span class="sr-only">รายละเอียด</span>';
  summary.setAttribute("aria-label", ui("detail"));
  summary.title = ui("detail");
  summary.innerHTML = `<span class="sr-only">${ui("detail")}</span>`;
  const paragraph = document.createElement("p");
  paragraph.textContent = detailText;
  detail.append(summary, paragraph);

  body.append(chipRow, detail);
}

function renderExecutiveBrief(data) {
  renderStatusHeadline($("overviewTitle"), data.headline, data.scores.status);
  $("executiveHeadline").textContent = data.summary;
  document.querySelector(".report-date").textContent = data.reportTime;
  $("aiSummary").textContent = data.summary;
  $("modelBadge").textContent = `AI confidence ${data.modelConfidence}%`;

  $("iehiValue").textContent = data.scores.iehi;
  $("iehiGauge").style.setProperty("--score", data.scores.iehi);
  $("iehiStatus").textContent = data.scores.status;
  $("iehiReason").textContent = data.scores.reason;
  $("envRisk").textContent = data.scores.environmentalRisk;
  $("resourceRisk").textContent = data.scores.resourceRisk;
  $("operationScore").textContent = `${data.scores.operationProgress}%`;
  $("dataConfidence").textContent = `${data.scores.dataConfidence}%`;
  $("envRiskGauge").style.setProperty("--score", data.scores.environmentalRisk);
  $("resourceRiskGauge").style.setProperty("--score", data.scores.resourceRisk);
  $("operationScoreGauge").style.setProperty("--score", data.scores.operationProgress);
  $("dataConfidenceGauge").style.setProperty("--score", data.scores.dataConfidence);

  renderCompactDetailAfter($("executiveHeadline"), "hero-detail", "ดูเหตุผลจาก AI", data.summary);
  renderCompactDetailAfter($("aiSummary"), "summary-detail", "ดูสรุป AI แบบละเอียด", data.summary);

  renderKpiSummary(
    "iehiGauge",
    [data.scores.status, `IEHI ${data.scores.iehi}/100`, "Zone B"],
    data.scores.reason,
  );
  renderKpiSummary(
    "envRiskGauge",
    [
      `Risk ${data.scores.environmentalRisk}/100`,
      findDriver(data, "CEMS", "CEMS watch"),
      findDriver(data, "AQI", "AQI watch"),
    ],
    "CEMS, AQI และ GIS context เป็น driver หลักของคะแนนความเสี่ยงสิ่งแวดล้อม",
  );
  renderKpiSummary(
    "resourceRiskGauge",
    [
      `Risk ${data.scores.resourceRisk}/100`,
      findDriver(data, "Water reserve", "Water watch"),
      findDriver(data, "ERP", "Demand watch"),
    ],
    "ติดตาม water reserve และ ERP demand เพื่อคุมความเสี่ยงด้านทรัพยากร",
  );
  renderKpiSummary(
    "operationScoreGauge",
    [`On track ${data.scores.operationProgress}%`, findDriver(data, "KPI", "KPI on plan")],
    "KPI และ PMP ส่วนใหญ่ยังอยู่ในแผน แต่ต้องติดตามผลกระทบจาก incident window",
  );
  renderKpiSummary(
    "dataConfidenceGauge",
    [`Ready ${data.scores.dataConfidence}%`, `CEMS: ${findSourceStatus(data, "CEMS", "Review")}`],
    "คะแนนนี้สะท้อนความพร้อมของข้อมูลจาก source หลัก โดย CEMS ยังเป็น source ที่ต้องยืนยันเพิ่ม",
  );
}

function renderDecisionStrip(data) {
  const decisionStrip = $("decisionStrip");
  if (!decisionStrip) return;

  decisionStrip.innerHTML = data.decisionStrip
    .map(
      ([label, value, type]) => `
        <div>
          <span>${label}</span>
          <strong class="${statusClass(type)}">${value}</strong>
        </div>
      `,
    )
    .join("");
}

function renderDecisions(data) {
  $("decisionList").innerHTML = data.decisions
    .map(
      (item) => `
        <article class="decision-item ${statusClass(item.type)}">
          <header>
            <strong>${item.title}</strong>
            <span class="status-badge ${statusClass(item.type)}">${item.meta}</span>
          </header>
          <details class="compact-detail card-detail">
            <summary aria-label="ดูรายละเอียด" title="ดูรายละเอียด"><span class="sr-only">รายละเอียด</span></summary>
            <p>${item.detail}</p>
          </details>
        </article>
      `,
    )
    .join("");
}

function renderAiModules(data) {
  $("aiModuleGrid").innerHTML = data.aiModules
    .map(
      (module) => `
        <article class="ai-module-card ${statusClass(module.type)}">
          <span class="metric-label">${module.name}</span>
          <div class="module-score-row">
            <div
              class="module-gauge ${statusClass(module.type)}"
              style="--value: ${module.score}"
              aria-label="${module.name} ${module.score} percent"
            >
              <span>${module.score}%</span>
            </div>
            <div class="module-score-copy">
              <span class="status-badge ${statusClass(module.type)}">${module.status}</span>
              <small>Raw signal ${module.value}</small>
            </div>
          </div>
          <details class="module-detail card-detail">
            <summary aria-label="ดูรายละเอียด" title="ดูรายละเอียด"><span class="sr-only">รายละเอียด</span></summary>
            <p>${module.detail}</p>
          </details>
        </article>
      `,
    )
    .join("");
}

function renderAlerts(data) {
  $("alertList").innerHTML = data.alerts
    .map(
      ([level, title, detail, time, score, type]) => `
        <article class="alert-item ${statusClass(type)}">
          <header>
            <strong>${title}</strong>
            <span class="status-badge ${statusClass(type)}">${level}</span>
          </header>
          <div class="chip-row">
            <span class="insight-chip">${time}</span>
            <span class="insight-chip">Risk ${score}</span>
          </div>
          <details class="compact-detail card-detail">
            <summary aria-label="ดูรายละเอียด" title="ดูรายละเอียด"><span class="sr-only">รายละเอียด</span></summary>
            <p>${detail}</p>
          </details>
          <small>${time} · Risk score ${score}</small>
        </article>
      `,
    )
    .join("");
}

function renderDrivers(data) {
  $("driverList").innerHTML = data.drivers
    .map(
      ([label, value, type]) => `
        <div class="driver-row">
          <span>${label}</span>
          <strong class="${statusClass(type)}">${value}</strong>
        </div>
      `,
    )
    .join("");
}

function renderSources(data) {
  $("sourceGrid").innerHTML = data.sources
    .map(
      ([name, mode, updated, quality, status, type]) => `
        <article class="source-card">
          <header>
            <strong>${name}</strong>
            <span class="status-badge ${statusClass(type)}">${status}</span>
          </header>
          <div class="source-meta">
            <span>${mode}</span>
            <span>${updated}</span>
          </div>
          <div class="bar-track" aria-label="${name} data quality ${quality}%">
            <span class="bar-fill ${statusClass(type)}" style="width: ${quality}%"></span>
          </div>
          <small>Data quality ${quality}%</small>
        </article>
      `,
    )
    .join("");
}

function renderExecutiveBriefLocalized(data) {
  const statusType = data.scores.statusType || data.scores.status.toLowerCase();
  const aiSummary = $("aiSummary");
  const modelBadge = $("modelBadge");
  renderStatusHeadline($("overviewTitle"), data.headline, data.scores.status, statusType);
  $("executiveHeadline").textContent = data.summary;
  document.querySelector(".report-date").textContent = data.reportTime;
  if (aiSummary) {
    aiSummary.textContent = data.summary;
  }
  if (modelBadge) {
    modelBadge.textContent = `${ui("aiConfidence")} ${data.modelConfidence}%`;
  }

  $("iehiValue").textContent = data.scores.iehi;
  $("iehiGauge").style.setProperty("--score", data.scores.iehi);
  $("iehiStatus").textContent = data.scores.status;
  $("iehiStatus").className = `metric-title ${statusClass(statusType)}`;
  $("iehiReason").textContent = data.scores.reason;
  $("envRisk").textContent = data.scores.environmentalRisk;
  $("resourceRisk").textContent = data.scores.resourceRisk;
  $("operationScore").textContent = `${data.scores.operationProgress}%`;
  $("dataConfidence").textContent = `${data.scores.dataConfidence}%`;
  $("envRiskGauge").style.setProperty("--score", data.scores.environmentalRisk);
  $("resourceRiskGauge").style.setProperty("--score", data.scores.resourceRisk);
  $("operationScoreGauge").style.setProperty("--score", data.scores.operationProgress);
  $("dataConfidenceGauge").style.setProperty("--score", data.scores.dataConfidence);

  renderCompactDetailAfter($("executiveHeadline"), "hero-detail", ui("heroDetail"), data.summary);
  renderCompactDetailAfter(aiSummary, "summary-detail", ui("summaryDetail"), data.summary);

  renderKpiSummary(
    "iehiGauge",
    [data.scores.status, `IEHI ${data.scores.iehi}/100`, "Zone B"],
    data.scores.reason,
  );
  renderKpiSummary(
    "envRiskGauge",
    [
      `${ui("riskChip")} ${data.scores.environmentalRisk}/100`,
      findDriver(data, "CEMS", ui("cemsWatchFallback")),
      findDriver(data, "AQI", ui("aqiWatchFallback")),
    ],
    ui("envKpiDetail"),
  );
  renderKpiSummary(
    "resourceRiskGauge",
    [
      `${ui("riskChip")} ${data.scores.resourceRisk}/100`,
      findDriver(data, "Water reserve", ui("waterWatchFallback")),
      findDriver(data, "ERP", ui("demandWatchFallback")),
    ],
    ui("resourceKpiDetail"),
  );
  renderKpiSummary(
    "operationScoreGauge",
    [`${ui("onTrackChip")} ${data.scores.operationProgress}%`, findDriver(data, "KPI", ui("kpiPlanFallback"))],
    ui("operationKpiDetail"),
  );
  renderKpiSummary(
    "dataConfidenceGauge",
    [`${ui("readyChip")} ${data.scores.dataConfidence}%`, `CEMS: ${findSourceStatus(data, "CEMS", ui("cemsReviewFallback"))}`],
    ui("dataKpiDetail"),
  );
}

function detailSummaryMarkup() {
  const detail = ui("detail");
  return `<summary aria-label="${detail}" title="${detail}"><span class="sr-only">${detail}</span></summary>`;
}

function renderDecisionsLocalized(data) {
  $("decisionList").innerHTML = data.decisions
    .map(
      (item) => `
        <article class="decision-item ${statusClass(item.type)}">
          <header>
            <strong>${item.title}</strong>
            <span class="status-badge ${statusClass(item.type)}">${item.meta}</span>
          </header>
          <details class="compact-detail card-detail">
            ${detailSummaryMarkup()}
            <p>${item.detail}</p>
          </details>
        </article>
      `,
    )
    .join("");
}

function renderAiModulesLocalized(data) {
  $("aiModuleGrid").innerHTML = data.aiModules
    .map(
      (module) => `
        <article class="ai-module-card ${statusClass(module.type)}">
          <span class="metric-label">${module.name}</span>
          <div class="module-score-row">
            <div
              class="module-gauge ${statusClass(module.type)}"
              style="--value: ${module.score}"
              aria-label="${module.name} ${module.score} percent"
            >
              <span>${module.score}%</span>
            </div>
            <div class="module-score-copy">
              <span class="status-badge ${statusClass(module.type)}">${module.status}</span>
              <small>${ui("rawSignal")} ${module.value}</small>
            </div>
          </div>
          <details class="module-detail card-detail">
            ${detailSummaryMarkup()}
            <p>${module.detail}</p>
          </details>
        </article>
      `,
    )
    .join("");
}

function renderAlertsLocalized(data) {
  $("alertList").innerHTML = data.alerts
    .map(
      ([level, title, detail, time, score, type]) => `
        <article class="alert-item ${statusClass(type)}">
          <header>
            <strong>${title}</strong>
            <span class="status-badge ${statusClass(type)}">${level}</span>
          </header>
          <div class="chip-row">
            <span class="insight-chip">${time}</span>
            <span class="insight-chip">${ui("riskScore")} ${score}</span>
          </div>
          <details class="compact-detail card-detail">
            ${detailSummaryMarkup()}
            <p>${detail}</p>
          </details>
        </article>
      `,
    )
    .join("");
}

function renderSourcesLocalized(data) {
  const sourceGrid = $("sourceGrid");
  if (!sourceGrid) return;

  sourceGrid.innerHTML = data.sources
    .map(
      ([name, mode, updated, quality, status, type]) => `
        <article class="source-card">
          <header>
            <strong>${name}</strong>
            <span class="status-badge ${statusClass(type)}">${status}</span>
          </header>
          <div class="source-meta">
            <span>${mode}</span>
            <span>${updated}</span>
          </div>
          <div class="bar-track" aria-label="${name} ${ui("dataQuality")} ${quality}%">
            <span class="bar-fill ${statusClass(type)}" style="width: ${quality}%"></span>
          </div>
          <small>${ui("dataQuality")} ${quality}%</small>
        </article>
      `,
    )
    .join("");
}

function getCurrentHistoryStats() {
  const range = historicalStats[state.historyRange] || historicalStats.week;
  return {
    ...range,
    ...(range[state.language] || range.en),
  };
}

function renderHistory() {
  const summaryTarget = $("historySummary");
  const insightTarget = $("historyInsightList");
  if (!summaryTarget || !insightTarget) return;

  const data = getCurrentHistoryStats();
  const chartLabels = Array.isArray(data.labels) ? data.labels : data.labels[state.language] || data.labels.en;

  document.querySelectorAll("[data-history-range]").forEach((button) => {
    const active = button.dataset.historyRange === state.historyRange;
    button.classList.toggle("active", active);
    button.setAttribute("aria-selected", String(active));
    button.setAttribute("tabindex", active ? "0" : "-1");
  });

  summaryTarget.innerHTML = data.stats
    .map(
      (item) => `
        <article class="history-stat-card ${statusClass(item.type)}">
          <span class="metric-label">${item.label}</span>
          <strong>${item.value}</strong>
          <p>${item.note}</p>
        </article>
      `,
    )
    .join("");

  drawLineChart(
    "historyTrendChart",
    {
      labels: chartLabels,
      iehi: data.iehi,
      envRisk: data.envRisk,
      resourceRisk: data.resourceRisk,
    },
    {
      iehi: "#0f766e",
      envRisk: "#b91c1c",
      resourceRisk: "#b45309",
    },
    ui("historyLineLabels"),
  );

  insightTarget.innerHTML = data.insights.map((insight) => `<li>${insight}</li>`).join("");
}

function setupHistoryControls() {
  document.querySelectorAll("[data-history-range]").forEach((button) => {
    button.addEventListener("click", () => {
      state.historyRange = button.dataset.historyRange;
      renderHistory();
    });
  });
}

function mapColor(type) {
  if (type === "danger") return "#b91c1c";
  if (type === "warning") return "#b45309";
  if (type === "success") return "#15803d";
  return "#0f766e";
}

function refreshEstateMapSize() {
  if (!estateMap) return;

  estateMap.invalidateSize({ pan: false });
  if (estateMapBounds?.isValid?.()) {
    estateMap.fitBounds(estateMapBounds, { padding: [24, 24], animate: false });
  }
}

function scheduleEstateMapResize() {
  window.clearTimeout(estateMapResizeTimer);
  estateMapResizeTimer = window.setTimeout(refreshEstateMapSize, 120);
}

function initEstateMap() {
  const mapTarget = $("estateMap");
  if (!mapTarget) return;

  if (typeof L === "undefined") {
    mapTarget.classList.add("map-error");
    mapTarget.textContent = "Leaflet map could not load. Check internet access or install Leaflet locally.";
    return;
  }

  estateMap = L.map(mapTarget, {
    zoomControl: true,
    scrollWheelZoom: false,
  }).setView(estateMapConfig.center, estateMapConfig.zoom);

  L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 19,
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
  }).addTo(estateMap);

  const zoneLayers = estateMapConfig.zones.map((zone) =>
    L.polygon(zone.coordinates, {
      color: mapColor(zone.type),
      fillColor: mapColor(zone.type),
      fillOpacity: zone.type === "danger" ? 0.22 : 0.12,
      weight: zone.type === "danger" ? 3 : 2,
    })
      .bindPopup(`<strong>${zone.name}</strong><br>${zone.type === "danger" ? "Priority risk zone" : "Normal watch zone"}`)
      .addTo(estateMap),
  );

  estateMapConfig.points.forEach((point) => {
    L.circleMarker(point.coordinate, {
      radius: point.type === "danger" ? 10 : 8,
      color: "#ffffff",
      fillColor: mapColor(point.type),
      fillOpacity: 0.95,
      weight: 3,
    })
      .bindPopup(`<strong>${point.name}</strong><br>${point.value}`)
      .addTo(estateMap);
  });

  estateMapBounds = L.featureGroup(zoneLayers).getBounds();
  estateMap.fitBounds(estateMapBounds, { padding: [24, 24] });

  if ("ResizeObserver" in window) {
    estateMapResizeObserver = new ResizeObserver(scheduleEstateMapResize);
    estateMapResizeObserver.observe(mapTarget);
  }

  window.requestAnimationFrame(refreshEstateMapSize);
}

function drawLineChart(canvasId, series, colors, labels = {}) {
  const canvas = $(canvasId);
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  const width = canvas.width;
  const height = canvas.height;
  const padding = { top: 28, right: 28, bottom: 36, left: 42 };
  const chartWidth = width - padding.left - padding.right;
  const chartHeight = height - padding.top - padding.bottom;
  const values = Object.entries(series)
    .filter(([key]) => key !== "labels")
    .flatMap(([, value]) => value);
  const max = Math.max(...values, 130);
  const min = Math.min(...values, 0);

  ctx.clearRect(0, 0, width, height);
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, width, height);
  ctx.strokeStyle = "#d8e2de";
  ctx.lineWidth = 1;
  ctx.font = "13px system-ui";
  ctx.fillStyle = "#64736d";

  for (let i = 0; i <= 4; i += 1) {
    const y = padding.top + (chartHeight / 4) * i;
    ctx.beginPath();
    ctx.moveTo(padding.left, y);
    ctx.lineTo(width - padding.right, y);
    ctx.stroke();
  }

  series.labels.forEach((label, index) => {
    const x = padding.left + (chartWidth / (series.labels.length - 1)) * index;
    ctx.fillText(label, x - 18, height - 12);
  });

  Object.keys(colors).forEach((key) => {
    const data = series[key];
    ctx.beginPath();
    ctx.strokeStyle = colors[key];
    ctx.lineWidth = 4;
    data.forEach((value, index) => {
      const x = padding.left + (chartWidth / (data.length - 1)) * index;
      const y = padding.top + chartHeight - ((value - min) / (max - min)) * chartHeight;
      if (index === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    });
    ctx.stroke();

    data.forEach((value, index) => {
      const x = padding.left + (chartWidth / (data.length - 1)) * index;
      const y = padding.top + chartHeight - ((value - min) / (max - min)) * chartHeight;
      ctx.fillStyle = "#fff";
      ctx.beginPath();
      ctx.arc(x, y, 5, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = colors[key];
      ctx.lineWidth = 3;
      ctx.stroke();
    });
  });

  let legendX = padding.left;
  Object.entries(colors).forEach(([key, color]) => {
    const label = labels[key] || key;
    ctx.fillStyle = color;
    ctx.fillRect(legendX, 12, 12, 12);
    ctx.fillStyle = "#17211d";
    ctx.fillText(label.toUpperCase(), legendX + 18, 23);
    legendX += Math.max(110, label.length * 8 + 36);
  });
}

function drawPieChart(canvasId, data, options = {}) {
  const canvas = $(canvasId);
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  const width = canvas.width;
  const height = canvas.height;
  const cx = width / 2;
  const cy = height / 2 + 4;
  const radius = Math.min(width, height) * 0.34;
  const total = data.reduce((sum, item) => sum + item.value, 0);
  let startAngle = -Math.PI / 2;

  ctx.clearRect(0, 0, width, height);
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, width, height);

  data.forEach((item) => {
    const slice = total === 0 ? 0 : (item.value / total) * Math.PI * 2;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.arc(cx, cy, radius, startAngle, startAngle + slice);
    ctx.closePath();
    ctx.fillStyle = item.color;
    ctx.fill();
    startAngle += slice;
  });

  ctx.beginPath();
  ctx.arc(cx, cy, radius * 0.58, 0, Math.PI * 2);
  ctx.fillStyle = "#ffffff";
  ctx.fill();
  ctx.textAlign = "center";
  ctx.fillStyle = "#17211d";
  ctx.font = "700 28px system-ui";
  ctx.fillText(options.centerValue || total, cx, cy + 2);
  ctx.fillStyle = "#64736d";
  ctx.font = "13px system-ui";
  ctx.fillText(options.centerLabel || "Total", cx, cy + 24);
  ctx.textAlign = "left";
}

function renderLegend(targetId, data) {
  const target = $(targetId);
  if (!target) return;
  target.innerHTML = data
    .map(
      (item) => `
        <div class="legend-item">
          <span class="legend-label">
            <span class="legend-dot" style="background: ${item.color}"></span>
            ${item.label}
          </span>
          <strong>${item.value}</strong>
        </div>
      `,
    )
    .join("");
}

function renderCharts(data) {
  const lineLabels = ui("lineLabels");
  drawLineChart("envTrendChart", data.envTrend, {
    aqi: "#b45309",
    cems: "#b91c1c",
    risk: "#0f766e",
  }, lineLabels);
  drawLineChart("resourceTrendChart", data.resourceTrend, {
    waterReserve: "#0ea5e9",
    demand: "#0f766e",
    weatherImpact: "#b45309",
  }, lineLabels);
  drawPieChart("riskMixChart", data.riskMix, {
    centerValue: data.scores.iehi,
    centerLabel: "IEHI",
  });
  renderLegend("riskMixLegend", data.riskMix);
}

function renderScenario() {
  applyStaticCopy();
  closeOpenDetails();

  const data = getLocalizedScenario();
  renderExecutiveBriefLocalized(data);
  renderDecisionsLocalized(data);
  renderAiModulesLocalized(data);
  renderAlertsLocalized(data);
  renderDrivers(data);
  renderCharts(data);
  renderHistory();
}

function refreshAnalysis() {
  state.scenarioIndex = (state.scenarioIndex + 1) % scenarios.length;
  renderScenario();
}

function toggleLanguage() {
  state.language = state.language === "th" ? "en" : "th";
  renderScenario();
}

function closeOpenDetails(exceptDetail) {
  document.querySelectorAll("details[open]").forEach((detail) => {
    if (detail !== exceptDetail) {
      detail.removeAttribute("open");
    }
  });
}

function setupDropdownDismissal() {
  document.addEventListener("click", (event) => {
    const currentDetail = event.target.closest("details");

    if (currentDetail) {
      if (event.target.closest("summary")) {
        closeOpenDetails(currentDetail);
      }
      return;
    }

    closeOpenDetails();
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeOpenDetails();
    }
  });
}

async function boot() {
  setClock();
  setInterval(setClock, 1000);
  $("runAnalysis").addEventListener("click", refreshAnalysis);
  $("languageToggle").addEventListener("click", toggleLanguage);
  setupDropdownDismissal();
  setupHistoryControls();
  initEstateMap();
  window.addEventListener("resize", scheduleEstateMapResize);
  window.addEventListener("orientationchange", scheduleEstateMapResize);
  window.visualViewport?.addEventListener("resize", scheduleEstateMapResize);
  await loadMockAnalyticsData();
  renderScenario();
}

document.addEventListener("DOMContentLoaded", boot);
