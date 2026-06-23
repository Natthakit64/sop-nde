# Smart Operation Control Center Demo

Static prototype สำหรับหน้า One Page Summary ของผู้บริหาร ก่อนทำเวอร์ชันจริงด้วย Next.js, FastAPI, PostgreSQL/PostGIS และ AI service

## Open

เปิดไฟล์นี้ใน browser:

```text
C:\laragon\www\sop\demo\index.html
```

ถ้า Laragon เปิด Apache อยู่ อาจเปิดผ่าน URL นี้ได้:

```text
http://localhost/sop/demo/
```

## What Is Included

- Executive One Page Summary with IEHI score, decision priority, and AI executive brief
- AI Analytics signal cards for anomaly detection, environmental risk, resource risk, and executive summary
- Leaflet risk map with mock zone and sensor coordinates
- Environmental and resource trend charts
- Risk contribution chart
- Priority alerts and executive decisions
- Historical statistics with weekly, monthly, and yearly ranges
- `mock-data.json` raw mock readings used by `app.js` to calculate scores, alerts, trends, and historical summaries
- Single executive report page without side navigation

## Map Coordinates

Leaflet map coordinates are in `app.js` under `estateMapConfig`.
Replace the mock `center`, `zones[].coordinates`, and `points[].coordinate` values with real estate, zone, and sensor coordinates.

## Production Mapping

- `index.html` sections map to Next.js pages/components
- `styles.css` maps to Tailwind tokens and reusable UI classes
- `mock-data.json` maps to FastAPI data endpoints or database-backed analytics inputs
- `app.js` calculation helpers map to backend scoring/analytics services
- Leaflet mock coordinates map to Leaflet + PostGIS layers
- Canvas charts map to ECharts
- AI summary mock maps to Ollama/Qwen3 or external LLM API
