import { writeFile, mkdir } from 'node:fs/promises';
import { createHandPoints, landmarks, connections, keyLandmarks } from '../hand-data.js';

await mkdir('assets/projects', { recursive: true });

// Swiss Technical Monograph Palette (Taste Skill 2.6)
const C = {
  paper: '#faf9f5',
  paperAlt: '#f2f0e8',
  white: '#ffffff',
  line: '#d8d4ca',
  lineLight: '#e8e5dc',
  lineStrong: '#9e9a8f',
  ink: '#14171c',
  ink2: '#393f4a',
  slate: '#505766',
  cobalt: '#1d4ed8',
  cobaltMid: '#7fa2e8',
  cobaltSoft: '#93b4f5',
  cobaltWash: '#dce7fc',
  signal: '#b83b1d',      // Functional alerts ONLY: red-light, >200 MiB block, car dent ROI
  signalWash: '#fae8e3'
};

const SANS = "'Public Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif";
const MONO = "'IBM Plex Mono', ui-monospace, SFMono-Regular, Consolas, monospace";

const esc = value => String(value).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

const txt = (x, y, value, size = 11, color = C.slate, extra = '') =>
  `<text x="${x}" y="${y}" font-family="${SANS}" font-size="${size}" fill="${color}" ${extra}>${esc(value)}</text>`;

const mono = (x, y, value, size = 10, color = C.slate, extra = '') =>
  `<text x="${x}" y="${y}" font-family="${MONO}" font-size="${size}" fill="${color}" ${extra}>${esc(value)}</text>`;

const plate = (title, meta, body, defs = '') => `<svg xmlns="http://www.w3.org/2000/svg" width="760" height="480" viewBox="0 0 760 480">
  ${defs ? `<defs>${defs}</defs>` : ''}
  <rect width="760" height="480" fill="${C.paper}"/>
  ${txt(28, 30, title, 13.5, C.ink, 'font-weight="700"')}
  ${mono(732, 30, meta, 10.5, C.slate, 'text-anchor="end"')}
  <line x1="28" y1="46" x2="732" y2="46" stroke="${C.line}" stroke-width="1"/>
  ${body}
</svg>`;

const arrowHeadDef = (id, color) =>
  `<marker id="${id}" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,1 L7,4 L0,7 Z" fill="${color}"/></marker>`;

const cornerBrackets = (x, y, w, h, color, len = 8) => `
  <path d="M${x},${y + len} V${y} H${x + len} M${x + w - len},${y} H${x + w} V${y + len} M${x},${y + h - len} V${y + h} H${x + len} M${x + w - len},${y + h} H${x + w} V${y + h - len}" fill="none" stroke="${color}" stroke-width="1.8"/>
`;

// =============================================================================
// 1. TRAFFIC (Giamsatgiaothong2 — Orthographic/Perspective Street Geometry Plate)
// =============================================================================
{
  let body = '';
  // Perspective roadway centered at x = 378
  body += `
    <path d="M188,448 L298,74 L458,74 L568,448 Z" fill="${C.paperAlt}" stroke="${C.lineStrong}" stroke-width="1.2"/>
    <line x1="351" y1="74" x2="314" y2="448" stroke="#c8c4b8" stroke-width="1.1" stroke-dasharray="10 9"/>
    <line x1="405" y1="74" x2="442" y2="448" stroke="#c8c4b8" stroke-width="1.1" stroke-dasharray="10 9"/>
  `;

  // Overhead gantry + traffic signal (red active in functional vermilion)
  body += `
    <line x1="274" y1="74" x2="482" y2="74" stroke="${C.slate}" stroke-width="1.5"/>
    <rect x="344" y="62" width="68" height="24" rx="3" fill="${C.white}" stroke="${C.ink}" stroke-width="1.2"/>
    <circle cx="358" cy="74" r="5" fill="${C.signal}"/>
    <circle cx="378" cy="74" r="4" fill="${C.line}"/>
    <circle cx="398" cy="74" r="4" fill="${C.line}"/>
  `;

  // SAM2 calibrated stop-line polygon mask
  body += `
    <polygon points="228,308 528,308 536,336 220,336" fill="${C.cobaltWash}" fill-opacity="0.82" stroke="${C.cobalt}" stroke-width="1.2" stroke-dasharray="5 3"/>
    <line x1="224" y1="322" x2="532" y2="322" stroke="${C.cobalt}" stroke-width="2.2"/>
  `;

  // Vehicle 1: Lane 1 Car (tracked OK)
  body += `
    <rect x="284" y="146" width="44" height="72" rx="6" fill="${C.white}" stroke="${C.ink}" stroke-width="1.3"/>
    <line x1="291" y1="163" x2="321" y2="163" stroke="${C.lineStrong}" stroke-width="1.1"/>
    <line x1="291" y1="201" x2="321" y2="201" stroke="${C.lineStrong}" stroke-width="1.1"/>
    <rect x="278" y="140" width="56" height="84" fill="none" stroke="${C.cobalt}" stroke-width="1" stroke-dasharray="4 3"/>
    ${cornerBrackets(278, 140, 56, 84, C.cobalt, 6)}
    ${mono(278, 133, 'ID 14 · Car', 9.5, C.cobalt, 'font-weight="500"')}
  `;

  // Vehicle 2: Lane 3 Moto + Helmet OK
  body += `
    <rect x="434" y="196" width="28" height="58" rx="8" fill="${C.white}" stroke="${C.ink}" stroke-width="1.3"/>
    <circle cx="448" cy="218" r="6.5" fill="${C.cobaltWash}" stroke="${C.cobalt}" stroke-width="1.2"/>
    <rect x="427" y="189" width="42" height="72" fill="none" stroke="${C.cobalt}" stroke-width="1" stroke-dasharray="4 3"/>
    ${cornerBrackets(427, 189, 42, 72, C.cobalt, 6)}
    ${mono(427, 182, 'ID 21 · Helmet OK', 9.5, C.cobalt, 'font-weight="500"')}
  `;

  // Vehicle 3: Lane 2 Red-Light Violation + Bottom-Edge wheel markers (vermilion)
  body += `
    <rect x="334" y="280" width="56" height="96" rx="7" fill="${C.signalWash}" stroke="${C.signal}" stroke-width="1.5"/>
    <line x1="342" y1="300" x2="382" y2="300" stroke="${C.signal}" stroke-width="1" opacity="0.65"/>
    <line x1="342" y1="354" x2="382" y2="354" stroke="${C.signal}" stroke-width="1" opacity="0.65"/>
    <rect x="347" y="362" width="30" height="9" rx="1.5" fill="${C.white}" stroke="${C.signal}" stroke-width="0.9"/>
    <rect x="327" y="273" width="70" height="110" fill="none" stroke="${C.signal}" stroke-width="1.1"/>
    ${cornerBrackets(327, 273, 70, 110, C.signal, 7)}
    ${mono(327, 266, 'ID 27 · Violation', 9.5, C.signal, 'font-weight="500"')}
    <!-- Bottom-edge wheel contact baseline & points -->
    <line x1="320" y1="376" x2="404" y2="376" stroke="${C.signal}" stroke-width="1" stroke-dasharray="3 2"/>
    <circle cx="344" cy="376" r="4" fill="${C.signal}"/>
    <circle cx="380" cy="376" r="4" fill="${C.signal}"/>
  `;

  // Left-margin drafting callouts (clean leader lines, zero pills)
  body += `
    ${txt(28, 152, 'YOLO11m + ByteTrack', 11.5, C.ink, 'font-weight="600"')}
    ${txt(28, 168, 'Multi-class vehicle & helmet', 10, C.slate)}
    ${mono(28, 184, 'CUDA 12.6 · .pt / .onnx', 9.5, C.slate)}
    <polyline points="194,156 276,156" fill="none" stroke="${C.slate}" stroke-width="1"/>
    <circle cx="276" cy="156" r="2.5" fill="${C.cobalt}"/>

    ${txt(28, 366, 'Bottom-edge geometry', 11.5, C.signal, 'font-weight="600"')}
    ${txt(28, 382, 'Wheel contact vs. stop-line', 10, C.slate)}
    ${mono(28, 398, 'Replaces box-centroid check', 9.5, C.slate)}
    <polyline points="194,376 336,376" fill="none" stroke="${C.signal}" stroke-width="1.1"/>
    <circle cx="336" cy="376" r="2.5" fill="${C.signal}"/>
  `;

  // Right-margin drafting callouts
  body += `
    ${txt(560, 72, 'HSV red-density gate', 11.5, C.ink, 'font-weight="600"')}
    ${txt(560, 88, 'Filters ambient signal glare', 10, C.slate)}
    ${mono(560, 104, 'phathienden.pt + OpenCV', 9.3, C.slate)}
    <polyline points="412,74 552,74" fill="none" stroke="${C.signal}" stroke-width="1"/>
    <circle cx="412" cy="74" r="2.5" fill="${C.signal}"/>

    ${txt(560, 298, 'SAM2 Magic Frame', 11.5, C.cobalt, 'font-weight="600"')}
    ${txt(560, 314, 'One-shot stop-line polygon', 10, C.slate)}
    ${mono(560, 330, 'Freed from VRAM after init', 9.3, C.slate)}
    <polyline points="530,320 552,320" fill="none" stroke="${C.cobalt}" stroke-width="1.1"/>
    <circle cx="530" cy="320" r="2.5" fill="${C.cobalt}"/>

    ${txt(560, 392, 'RapidOCR (CPU) → WS', 11.5, C.ink, 'font-weight="600"')}
    ${txt(560, 408, 'Plate crop + evidence CSV', 10, C.slate)}
    ${mono(560, 424, 'FastAPI → React 19 / UI', 9.3, C.slate)}
    <polyline points="397,366 540,366 540,398 552,398" fill="none" stroke="${C.slate}" stroke-width="1"/>
    <circle cx="397" cy="366" r="2.5" fill="${C.ink}"/>
  `;

  await writeFile('assets/projects/traffic.svg', plate('AI Traffic Monitor (ITS Pro)', '6 models · 4 GB VRAM budget', body));
}

// =============================================================================
// 2. QUERYPILOT (Two-Column Editorial Spec Sheet: Guardrails + EX Bar Chart)
// =============================================================================
{
  const defs = arrowHeadDef('arr-ink', C.slate);
  let body = `<line x1="390" y1="60" x2="390" y2="458" stroke="${C.line}" stroke-width="1"/>`;

  // Left Column: 4-Layer Guardrails + dry_run 3-Tier Cost Gate
  body += txt(28, 72, 'Guardrail & dry_run cost architecture', 11.5, C.ink, 'font-weight="600"');

  const layers = [
    ['Gateway Shields + Planner RAG', 'pgvector 1536d · 85 schema rows · 41 few-shots', 86, C.cobalt],
    ['GoogleSQL Gen + SQLGlot AST', 'Read-only SELECT · blocks PII, cost & DML/DDL', 158, C.cobalt],
    ['Bounded Self-Repair (≤ 2 retries)', '15/15 eligible fixed (1st try) · 5/5 policy halt', 230, C.ink]
  ];
  layers.forEach(([title, sub, y, accent], i) => {
    body += `
      <rect x="28" y="${y}" width="344" height="56" fill="${C.white}" stroke="${C.line}" stroke-width="1"/>
      <rect x="28" y="${y}" width="3" height="56" fill="${accent}"/>
      ${txt(42, y + 23, title, 11.2, C.ink, 'font-weight="600"')}
      ${mono(42, y + 42, sub, 9.5, C.slate)}
    `;
    if (i < 2) {
      body += `<line x1="200" y1="${y + 56}" x2="200" y2="${y + 70}" stroke="${C.slate}" stroke-width="1.1" marker-end="url(#arr-ink)"/>`;
    }
  });
  body += `<line x1="200" y1="286" x2="200" y2="304" stroke="${C.slate}" stroke-width="1.1" marker-end="url(#arr-ink)"/>`;

  // BigQuery dry_run 3-tier proportional bar + specification columns
  body += txt(28, 320, 'BigQuery dry_run cost tiers', 10.5, C.ink, 'font-weight="600"');
  body += `
    <rect x="28" y="330" width="112" height="12" fill="${C.cobalt}"/>
    <rect x="142" y="330" width="112" height="12" fill="${C.slate}"/>
    <rect x="256" y="330" width="116" height="12" fill="${C.signal}"/>
  `;
  const tiers = [
    [28, 110, '< 50 MiB', 'Auto-ready', 'Direct execute', C.cobalt, C.cobaltWash],
    [144, 110, '50–200 MiB', 'HITL gate', 'Owner approve', C.ink, C.paperAlt],
    [260, 112, '> 200 MiB', 'Hard block', 'COST_LIMIT', C.signal, C.signalWash]
  ];
  for (const [x, w, range, state, sub, col, wash] of tiers) {
    body += `
      <rect x="${x}" y="352" width="${w}" height="96" fill="${wash}" stroke="${C.line}" stroke-width="1"/>
      <rect x="${x}" y="352" width="${w}" height="2.5" fill="${col}"/>
      ${mono(x + 10, 376, range, 11, col, 'font-weight="500"')}
      ${txt(x + 10, 400, state, 11, C.ink, 'font-weight="600"')}
      ${mono(x + 10, 420, sub, 9.2, C.slate)}
    `;
  }

  // Right Column: 110-Query Vietnamese EX Progression Bar Chart
  body += txt(410, 72, '110-query Vietnamese EX benchmark', 11.5, C.ink, 'font-weight="600"');
  body += mono(410, 88, '3 runs / query · McNemar p = 0.00002', 9.8, C.slate);

  const bx0 = 410, bwMax = 264;
  // Vertical gridlines 0..100%
  for (const pct of [0, 25, 50, 75, 100]) {
    const gx = bx0 + (pct / 100) * bwMax;
    body += `<line x1="${gx.toFixed(1)}" y1="112" x2="${gx.toFixed(1)}" y2="278" stroke="${pct === 0 ? C.lineStrong : C.lineLight}" stroke-width="1"/>`;
    body += mono(gx.toFixed(1), 292, `${pct}%`, 9, C.slate, 'text-anchor="middle"');
  }
  // 85% target reference line (candidly showing 83.6% vs 85% target)
  const targetX = bx0 + 0.85 * bwMax;
  body += `
    <line x1="${targetX.toFixed(1)}" y1="110" x2="${targetX.toFixed(1)}" y2="278" stroke="${C.slate}" stroke-width="1" stroke-dasharray="3 3"/>
    ${mono(targetX.toFixed(1), 105, '85% target', 8.8, C.slate, 'text-anchor="middle"')}
  `;

  const bars = [
    ['Product prompt', 0.836, '83.6%', C.cobalt, true],
    ['Full + 3 RAG few-shot', 0.800, '80.0%', C.cobaltMid, false],
    ['Full (no few-shot)', 0.609, '60.9%', '#c4bfb3', false]
  ];
  bars.forEach(([label, ratio, val, col, lead], idx) => {
    const y = 122 + idx * 52;
    const w = ratio * bwMax;
    body += `
      ${txt(bx0, y + 11, label, 10.8, lead ? C.ink : C.ink2, lead ? 'font-weight="600"' : '')}
      <rect x="${bx0}" y="${y + 18}" width="${w.toFixed(1)}" height="18" fill="${col}"/>
      ${mono(bx0 + bwMax + 10, y + 31, val, 11, lead ? C.cobalt : C.ink2, lead ? 'font-weight="500"' : '')}
    `;
  });

  // Tabular verification ledger below chart
  body += `<line x1="410" y1="312" x2="732" y2="312" stroke="${C.line}" stroke-width="1"/>`;
  const cells = [
    [410, 332, 'Consistency@3', '90.6%', '92 / 110 exact'],
    [580, 332, 'Faithfulness', '0.986', '570 / 579 claims'],
    [410, 404, 'OWASP LLM UAT', '10 / 10', 'All attacks blocked'],
    [580, 404, 'Backend QA', '852 pytest', '97% prompt cache']
  ];
  for (const [x, y, label, val, sub] of cells) {
    body += `
      ${txt(x, y, label, 10, C.slate)}
      ${mono(x, y + 22, val, 15.5, label === 'OWASP LLM UAT' ? C.cobalt : C.ink, 'font-weight="500"')}
      ${mono(x, y + 38, sub, 9.2, C.slate)}
    `;
  }

  await writeFile('assets/projects/querypilot.svg', plate('QueryPilot · LangGraph Text-to-SQL Agent', 'TheLook BigQuery · 7 tables · 3.2M+ rows', body, defs));
}

// =============================================================================
// 3. VSL WEB (21-Landmark Skeleton + 100-Frame Waveform + 3-Port Runtime)
// =============================================================================
{
  const defs = arrowHeadDef('arr-vsl', C.cobalt) + arrowHeadDef('arr-vsl-ink', C.slate);
  let body = '';

  // Left panel: Deterministic 21-landmark hand skeletal projection
  body += `
    <rect x="28" y="62" width="260" height="390" fill="${C.white}" stroke="${C.line}" stroke-width="1"/>
    ${txt(44, 84, 'Browser @mediapipe/hands', 11.5, C.ink, 'font-weight="600"')}
    ${mono(44, 100, '21 keypoints · 42 (x, y) coords', 9.5, C.slate)}
    <!-- Center-invariant axes -->
    <line x1="158" y1="116" x2="158" y2="410" stroke="${C.lineLight}" stroke-width="1" stroke-dasharray="3 3"/>
    <line x1="44" y1="268" x2="272" y2="268" stroke="${C.lineLight}" stroke-width="1" stroke-dasharray="3 3"/>
  `;
  function projectVslHand(p) {
    const ay = -0.26, ax = 0.12, a = -0.08;
    const x = p[0] * Math.cos(ay) + p[2] * Math.sin(ay);
    const z = -p[0] * Math.sin(ay) + p[2] * Math.cos(ay);
    const y = p[1] * Math.cos(ax) - z * Math.sin(ax);
    const xx = x * Math.cos(a) + y * Math.sin(a);
    const yy = -x * Math.sin(a) + y * Math.cos(a);
    return [158 + xx * 108, 282 - yy * 108];
  }
  for (const [a, b] of connections) {
    const [x1, y1] = projectVslHand(landmarks[a]);
    const [x2, y2] = projectVslHand(landmarks[b]);
    body += `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${C.slate}" stroke-width="1.5"/>`;
  }
  landmarks.forEach((pt, idx) => {
    const [x, y] = projectVslHand(pt);
    const isKey = keyLandmarks.includes(idx);
    if (isKey) {
      body += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="7.5" fill="none" stroke="${C.cobalt}" stroke-width="1" opacity="0.55"/>`;
      body += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="3.8" fill="${C.cobalt}"/>`;
    } else {
      body += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="2.8" fill="${C.white}" stroke="${C.ink}" stroke-width="1.2"/>`;
    }
  });
  for (const [idx, dx, dy, anchor] of [
    [0, 14, 4, 'start'],
    [4, -8, -10, 'end'],
    [8, -10, -8, 'end'],
    [12, 0, -12, 'middle'],
    [16, 10, -8, 'start'],
    [20, 10, 4, 'start']
  ]) {
    const [x, y] = projectVslHand(landmarks[idx]);
    body += mono((x + dx).toFixed(1), (y + dy).toFixed(1), String(idx).padStart(2, '0'), 9, C.cobalt, `text-anchor="${anchor}" font-weight="500"`);
  }
  body += mono(44, 436, 'Center & scale invariant · 100 frames', 9.3, C.slate);

  // Right Upper Panel: 100-frame sequence waveform (100, 42)
  body += txt(312, 76, 'Temporal sequence tensor (100, 42) → Keras LSTM', 11.5, C.ink, 'font-weight="600"');
  const px0 = 312, py0 = 88, pw = 420, ph = 158;
  body += `
    <rect x="${px0}" y="${py0}" width="${pw}" height="${ph}" fill="${C.white}" stroke="${C.line}" stroke-width="1"/>
    <!-- Active gesture window highlight -->
    <rect x="${px0 + 126}" y="${py0 + 1}" width="210" height="${ph - 2}" fill="${C.cobaltWash}" fill-opacity="0.45"/>
    ${mono(px0 + 231, py0 + 16, 'Active gesture window', 9, C.cobalt, 'text-anchor="middle"')}
  `;
  for (let i = 0; i <= 4; i++) {
    const gx = px0 + (i / 4) * pw;
    if (i > 0 && i < 4) body += `<line x1="${gx}" y1="${py0}" x2="${gx}" y2="${py0 + ph}" stroke="${C.lineLight}" stroke-width="1"/>`;
    body += mono(gx, py0 + ph + 16, i === 4 ? '100 frames' : `t=${i * 25}`, 9.2, C.slate, i === 4 ? 'text-anchor="end"' : i === 0 ? 'text-anchor="start"' : 'text-anchor="middle"');
  }
  // Compute 3 smooth deterministic landmark channel waveforms
  const ptsA = [], ptsB = [], ptsC = [];
  for (let t = 0; t <= 100; t += 2) {
    const x = px0 + (t / 100) * pw;
    const env = Math.exp(-Math.pow((t - 56) / 24, 2));
    const yA = py0 + ph * 0.62 - env * (54 * Math.sin(t * 0.11 - 1.2) + 28) - Math.sin(t * 0.05) * 6;
    const yB = py0 + ph * 0.56 + env * (34 * Math.cos(t * 0.09 - 0.6)) + Math.cos(t * 0.04) * 8;
    const yC = py0 + ph * 0.72 - env * (30 * Math.sin(t * 0.07 + 0.3) + 12);
    ptsA.push(`${x.toFixed(1)},${yA.toFixed(1)}`);
    ptsB.push(`${x.toFixed(1)},${yB.toFixed(1)}`);
    ptsC.push(`${x.toFixed(1)},${yC.toFixed(1)}`);
  }
  body += `
    <polyline points="${ptsC.join(' ')}" fill="none" stroke="${C.cobaltSoft}" stroke-width="1.4" stroke-dasharray="4 3"/>
    <polyline points="${ptsB.join(' ')}" fill="none" stroke="${C.ink2}" stroke-width="1.3"/>
    <polyline points="${ptsA.join(' ')}" fill="none" stroke="${C.cobalt}" stroke-width="2.2"/>
    <!-- Inline legend -->
    <line x1="324" y1="104" x2="340" y2="104" stroke="${C.cobalt}" stroke-width="2.2"/>
    ${mono(345, 107, 'INDEX y(t)', 8.8, C.ink)}
    <line x1="324" y1="118" x2="340" y2="118" stroke="${C.ink2}" stroke-width="1.3"/>
    ${mono(345, 121, 'INDEX x(t)', 8.8, C.slate)}
    <line x1="324" y1="132" x2="340" y2="132" stroke="${C.cobaltSoft}" stroke-width="1.4" stroke-dasharray="4 3"/>
    ${mono(345, 135, 'THUMB y(t)', 8.8, C.slate)}
  `;

  // Right Lower Panel: Minimal 3-Port Service Runtime
  body += `
    <line x1="312" y1="284" x2="732" y2="284" stroke="${C.line}" stroke-width="1"/>
    ${txt(312, 306, '3-service runtime topology', 11.5, C.ink, 'font-weight="600"')}

    <!-- Frontend :5173 -->
    <rect x="312" y="346" width="152" height="82" fill="${C.white}" stroke="${C.line}" stroke-width="1"/>
    <rect x="312" y="346" width="152" height="2.5" fill="${C.cobalt}"/>
    ${mono(324, 368, ':5173', 11, C.cobalt, 'font-weight="500"')}
    ${txt(324, 388, 'React 19 + Vite', 11.5, C.ink, 'font-weight="600"')}
    ${txt(324, 406, 'MediaPipe JS + UI', 9.8, C.slate)}

    <!-- Branching arrows to :8000 and :5000 -->
    <path d="M464,387 H486 V354 H504" fill="none" stroke="${C.cobalt}" stroke-width="1.3" marker-end="url(#arr-vsl)"/>
    <path d="M464,387 H486 V422 H504" fill="none" stroke="${C.slate}" stroke-width="1.3" marker-end="url(#arr-vsl-ink)"/>

    <!-- AI Service :8000 -->
    <rect x="508" y="324" width="224" height="58" fill="${C.white}" stroke="${C.line}" stroke-width="1"/>
    <rect x="508" y="324" width="3" height="58" fill="${C.cobalt}"/>
    ${mono(522, 344, ':8000 · FastAPI', 10.5, C.cobalt, 'font-weight="500"')}
    ${txt(522, 364, 'TensorFlow / Keras LSTM inference', 10, C.ink)}

    <!-- Business Backend :5000 -->
    <rect x="508" y="394" width="224" height="58" fill="${C.white}" stroke="${C.line}" stroke-width="1"/>
    <rect x="508" y="394" width="3" height="58" fill="${C.slate}"/>
    ${mono(522, 414, ':5000 · Express + MySQL 8', 10.5, C.ink, 'font-weight="500"')}
    ${txt(522, 434, 'JWT auth, courses, quiz & Gemini 2', 10, C.slate)}
  `;

  await writeFile('assets/projects/vsl.svg', plate('Vietnamese Sign Language Platform', '21 landmarks × 100 frames → LSTM', body, defs));
}

// =============================================================================
// 4. KNOWLEDGE TRACING & LLM AGENT (Publication RQ1 Bar Chart + RQ2 Audit)
// =============================================================================
{
  const defs = arrowHeadDef('arr-kt', C.slate);
  let body = `<line x1="444" y1="60" x2="444" y2="458" stroke="${C.line}" stroke-width="1"/>`;

  // Left Column: RQ1 FoundationalASSIST TEST Benchmark
  body += `
    ${txt(28, 72, 'RQ1 · Student-disjoint TEST (70 / 15 / 15)', 11.5, C.ink, 'font-weight="600"')}
    ${txt(28, 102, 'Model', 10, C.slate, 'font-weight="600"')}
    ${txt(106, 102, 'ROC-AUC (↑)', 10, C.slate, 'font-weight="600"')}
    ${txt(426, 102, 'Brier (↓)', 10, C.slate, 'text-anchor="end" font-weight="600"')}
  `;

  const kx0 = 106, kwMax = 210;
  for (const tick of [0, 0.25, 0.5, 0.75, 1.0]) {
    const gx = kx0 + tick * kwMax;
    body += `<line x1="${gx.toFixed(1)}" y1="112" x2="${gx.toFixed(1)}" y2="368" stroke="${tick === 0.5 ? C.lineStrong : tick === 0 ? C.lineStrong : C.lineLight}" stroke-width="1" ${tick === 0.5 ? 'stroke-dasharray="3 3"' : ''}/>`;
    body += mono(gx.toFixed(1), 384, tick.toFixed(2), 9, C.slate, 'text-anchor="middle"');
  }
  body += mono((kx0 + 0.5 * kwMax).toFixed(1), 398, 'chance', 8.5, C.slate, 'text-anchor="middle"');

  const rq1 = [
    ['XGBoost', 0.7884, '0.1782', C.cobalt, true],
    ['Problem', 0.6971, '0.2090', C.cobaltMid, false],
    ['PFA', 0.6904, '0.2105', C.cobaltSoft, false],
    ['BKT', 0.6866, '0.2102', C.cobaltSoft, false],
    ['Global', 0.5000, '0.2354', '#c4bfb3', false]
  ];
  rq1.forEach(([name, auc, brier, col, lead], idx) => {
    const y = 128 + idx * 48;
    const bw = auc * kwMax;
    body += `
      ${txt(28, y + 15, name, 11.2, lead ? C.ink : C.ink2, lead ? 'font-weight="700"' : '')}
      <rect x="${kx0}" y="${y + 2}" width="${bw.toFixed(1)}" height="18" fill="${col}"/>
      ${mono((kx0 + bw + 7).toFixed(1), y + 15, auc.toFixed(4), 10, lead ? C.cobalt : C.ink2, lead ? 'font-weight="500"' : '')}
      ${mono(426, y + 15, brier, 10.5, lead ? C.ink : C.slate, `text-anchor="end" ${lead ? 'font-weight="500"' : ''}`)}
    `;
  });

  body += `
    <line x1="28" y1="412" x2="426" y2="412" stroke="${C.line}" stroke-width="1"/>
    ${mono(28, 430, '1.61M interactions · 5,000 students (3,500 / 750 / 750)', 9.3, C.slate)}
    ${mono(28, 448, 'XGBoost Log Loss: 0.531971 · Protocol v4 locked', 9.3, C.slate)}
  `;

  // Right Column: RQ2 BKT -> 8 Candidates -> Qwen2.5 Audit
  body += txt(464, 72, 'RQ2 · BKT → Qwen2.5:1.5b Audit', 11.5, C.ink, 'font-weight="600"');

  const stages = [
    ['BKT skill mastery state', 'Per-skill estimate at student cutoff', 92, 56, C.slate],
    ['8 candidate problems', 'Filtered from TRAIN metadata', 166, 56, C.slate],
    ['Policy B+ / Qwen2.5:1.5b', '240/240 schema-valid (Ollama) · 328 runs', 240, 62, C.cobalt]
  ];
  stages.forEach(([title, sub, y, h, accent]) => {
    body += `
      <rect x="464" y="${y}" width="268" height="${h}" fill="${C.white}" stroke="${C.line}" stroke-width="1"/>
      <rect x="464" y="${y}" width="3" height="${h}" fill="${accent}"/>
      ${txt(478, y + 23, title, 11.2, accent === C.cobalt ? C.cobalt : C.ink, 'font-weight="600"')}
      ${mono(478, y + 42, sub, 9.2, C.slate)}
      <line x1="598" y1="${y + h}" x2="598" y2="${y + h + 16}" stroke="${C.slate}" stroke-width="1.1" marker-end="url(#arr-kt)"/>
    `;
  });

  // Candid Permutation Stability Audit Block
  body += `
    <rect x="464" y="320" width="268" height="132" fill="${C.paperAlt}" stroke="${C.lineStrong}" stroke-width="1"/>
    <rect x="464" y="320" width="268" height="2.5" fill="${C.ink}"/>
    ${txt(478, 344, '3-permutation stability gate', 11.2, C.ink, 'font-weight="600"')}
    ${mono(478, 372, '5/40 – 6/40 consistent', 14.5, C.ink, 'font-weight="500"')}
    ${txt(478, 394, 'Below pre-registered 32/40 bar', 10, C.slate)}
    ${txt(478, 412, 'RQ2 TEST halted per Protocol v4', 10, C.ink2, 'font-weight="600"')}
    ${mono(478, 434, 'Blind 40-item review UI (:9411)', 9.3, C.slate)}
  `;

  await writeFile('assets/projects/kt.svg', plate('Knowledge Tracing & Local LLM Agent', 'FoundationalASSIST · 238,330 TEST rows', body, defs));
}

// =============================================================================
// 5. CHURN (Precision-Recall Curve + Converged Ensemble Weight Ledger)
// =============================================================================
{
  let body = `<line x1="490" y1="60" x2="490" y2="458" stroke="${C.line}" stroke-width="1"/>`;
  body += txt(28, 72, 'Precision-Recall curve · PR-AUC = 0.6697', 11.5, C.ink, 'font-weight="600"');

  // Plot geometry
  const x0 = 82, y0 = 90, pw = 382, ph = 304;
  const px = r => x0 + r * pw;
  const py = p => y0 + (1 - p) * ph;

  body += `<rect x="${x0}" y="${y0}" width="${pw}" height="${ph}" fill="${C.white}" stroke="${C.line}" stroke-width="1"/>`;
  // Feasible region: Precision >= 0.50
  body += `<rect x="${x0 + 1}" y="${y0 + 1}" width="${pw - 2}" height="${(py(0.5) - y0 - 1).toFixed(1)}" fill="${C.cobaltWash}" fill-opacity="0.42"/>`;

  // Grid & axes ticks
  for (let i = 0; i <= 4; i++) {
    const v = i * 0.25;
    const gx = px(v), gy = py(v);
    if (i > 0 && i < 4) {
      body += `<line x1="${gx.toFixed(1)}" y1="${y0}" x2="${gx.toFixed(1)}" y2="${y0 + ph}" stroke="${C.lineLight}" stroke-width="1"/>`;
      body += `<line x1="${x0}" y1="${gy.toFixed(1)}" x2="${x0 + pw}" y2="${gy.toFixed(1)}" stroke="${C.lineLight}" stroke-width="1"/>`;
    }
    body += mono(gx.toFixed(1), y0 + ph + 16, v.toFixed(2), 9.2, C.slate, 'text-anchor="middle"');
    body += mono(x0 - 8, (gy + 3.5).toFixed(1), v.toFixed(2), 9.2, C.slate, 'text-anchor="end"');
  }

  // Feasible floor line (P = 0.50) & Prevalence baseline (P = 0.265)
  body += `
    <line x1="${x0}" y1="${py(0.5).toFixed(1)}" x2="${x0 + pw}" y2="${py(0.5).toFixed(1)}" stroke="${C.cobalt}" stroke-width="1" stroke-dasharray="4 3"/>
    ${mono(x0 + 8, (py(0.5) - 7).toFixed(1), 'Feasible floor (Precision ≥ 0.50)', 9, C.cobalt)}
    <line x1="${x0}" y1="${py(0.265).toFixed(1)}" x2="${x0 + pw}" y2="${py(0.265).toFixed(1)}" stroke="${C.slate}" stroke-width="1" stroke-dasharray="4 4"/>
    ${mono(x0 + 8, (py(0.265) - 7).toFixed(1), 'Prevalence baseline (0.265)', 9, C.slate)}
  `;

  // PR Curve passing exactly through (R = 0.8316, P = 0.5041) with realistic empirical bow
  const curvePts = [
    [0.00, 0.96], [0.06, 0.91], [0.14, 0.87], [0.24, 0.82],
    [0.36, 0.77], [0.48, 0.72], [0.60, 0.66], [0.72, 0.59],
    [0.8316, 0.5041], [0.89, 0.42], [0.95, 0.33], [1.00, 0.265]
  ];
  const dCurve = curvePts.map(([r, p], i) => `${i === 0 ? 'M' : 'L'}${px(r).toFixed(1)},${py(p).toFixed(1)}`).join(' ');
  body += `
    <path d="${dCurve} L${px(1).toFixed(1)},${py(0).toFixed(1)} L${px(0).toFixed(1)},${py(0).toFixed(1)} Z" fill="${C.cobalt}" fill-opacity="0.06"/>
    <path d="${dCurve}" fill="none" stroke="${C.cobalt}" stroke-width="2.4"/>
    <!-- Crisp axes -->
    <line x1="${x0}" y1="${y0}" x2="${x0}" y2="${y0 + ph}" stroke="${C.ink}" stroke-width="1.2"/>
    <line x1="${x0}" y1="${y0 + ph}" x2="${x0 + pw}" y2="${y0 + ph}" stroke="${C.ink}" stroke-width="1.2"/>
  `;

  // Operating point τ = 0.460
  const opX = px(0.8316), opY = py(0.5041);
  body += `
    <line x1="${opX.toFixed(1)}" y1="${opY.toFixed(1)}" x2="${opX.toFixed(1)}" y2="${y0 + ph}" stroke="${C.cobalt}" stroke-width="1" stroke-dasharray="3 3"/>
    <line x1="${x0}" y1="${opY.toFixed(1)}" x2="${opX.toFixed(1)}" y2="${opY.toFixed(1)}" stroke="${C.cobalt}" stroke-width="1" stroke-dasharray="3 3"/>
    <circle cx="${opX.toFixed(1)}" cy="${opY.toFixed(1)}" r="5.5" fill="${C.white}" stroke="${C.cobalt}" stroke-width="2.4"/>
    <line x1="366" y1="158" x2="${(opX - 3).toFixed(1)}" y2="${(opY - 7).toFixed(1)}" stroke="${C.cobalt}" stroke-width="1"/>
    <rect x="248" y="114" width="198" height="44" fill="${C.white}" stroke="${C.line}" stroke-width="1"/>
    ${mono(258, 132, 'OOF threshold τ = 0.460', 10, C.cobalt, 'font-weight="500"')}
    ${mono(258, 148, 'Recall 83.2% · F2 0.7359', 9.5, C.ink)}
    ${txt(x0 + pw / 2, 434, 'Recall (Churn = 1)', 10.5, C.ink2, 'text-anchor="middle" font-weight="600"')}
    <text x="36" y="${(y0 + ph / 2).toFixed(1)}" font-family="${SANS}" font-size="10.5" font-weight="600" fill="${C.ink2}" text-anchor="middle" transform="rotate(-90 36 ${(y0 + ph / 2).toFixed(1)})">Precision</text>
  `;

  // Right Spec Rail: Converged Soft Voting Weights & Tabular Verification
  body += `
    ${txt(508, 72, 'Converged voting weights', 11.5, C.ink, 'font-weight="600"')}
    ${mono(508, 88, '7-iter inner-OOF F2 ensemble', 9.5, C.slate)}
    <rect x="508" y="102" width="153.3" height="16" fill="${C.cobalt}"/>
    <rect x="661.3" y="102" width="70.7" height="16" fill="${C.cobaltSoft}"/>

    <rect x="508" y="131" width="8" height="8" fill="${C.cobalt}"/>
    ${txt(522, 139, 'XGBoost', 10.8, C.ink, 'font-weight="600"')}
    ${mono(732, 139, '0.6843', 10.8, C.cobalt, 'text-anchor="end" font-weight="500"')}

    <rect x="508" y="152" width="8" height="8" fill="${C.cobaltSoft}"/>
    ${txt(522, 160, 'LightGBM', 10.8, C.ink2)}
    ${mono(732, 160, '0.3157', 10.8, C.ink2, 'text-anchor="end"')}

    <line x1="508" y1="178" x2="732" y2="178" stroke="${C.line}" stroke-width="1"/>
  `;

  const ledger = [
    ['Fixed-Eval F2', '0.7359', true],
    ['CV F2 (5×3)', '0.7269 ± 0.012', false],
    ['Churners caught', '311 / 374', true],
    ['95% Recall CI', '79.4% – 86.6%', false],
    ['Search space', '132 · 8 NBs', false]
  ];
  ledger.forEach(([k, v, emph], idx) => {
    const y = 204 + idx * 40;
    body += `
      ${txt(508, y, k, 10.5, C.slate)}
      ${mono(732, y, v, 11, emph ? C.cobalt : C.ink, `text-anchor="end" ${emph ? 'font-weight="500"' : ''}`)}
      <line x1="508" y1="${y + 14}" x2="732" y2="${y + 14}" stroke="${C.lineLight}" stroke-width="1"/>
    `;
  });
  body += `
    ${txt(508, 426, 'Serialized single artifact', 9.8, C.slate)}
    ${mono(508, 444, 'robust_churn_pipeline.joblib', 9.8, C.ink, 'font-weight="500"')}
  `;

  await writeFile('assets/projects/churn.svg', plate('Customer Churn Risk Prioritization', 'Fixed Evaluation · n = 1,409 · 5×3 Nested-CV', body));
}

// =============================================================================
// 6. APRIORI RULES (Clean Association Flow Diagram → {Churn=Yes} Ledger)
// =============================================================================
{
  const defs = arrowHeadDef('arr-rule', C.cobalt);
  let body = '';

  // Stage 1: Antecedent itemset
  body += txt(28, 76, 'Antecedent conditions', 11, C.slate, 'font-weight="600"');
  const antecedents = [
    [94, 'Fiber optic', 'InternetService'],
    [192, 'Tenure 0–12m', 'Early lifecycle'],
    [290, 'Electronic check', 'PaymentMethod']
  ];
  for (const [y, title, sub] of antecedents) {
    body += `
      <rect x="28" y="${y}" width="186" height="64" fill="${C.white}" stroke="${C.line}" stroke-width="1"/>
      <rect x="28" y="${y}" width="3" height="64" fill="${C.cobalt}"/>
      ${txt(42, y + 27, title, 12, C.ink, 'font-weight="600"')}
      ${mono(42, y + 46, sub, 9.8, C.slate)}
    `;
  }

  // Smooth cubic Bezier connectors into Apriori Engine
  body += `
    <path d="M214,126 C254,126 250,224 286,224" fill="none" stroke="${C.cobaltSoft}" stroke-width="1.8"/>
    <path d="M214,224 L286,224" fill="none" stroke="${C.cobalt}" stroke-width="2"/>
    <path d="M214,322 C254,322 250,224 286,224" fill="none" stroke="${C.cobaltSoft}" stroke-width="1.8"/>
  `;

  // Stage 2: Apriori Engine block
  body += `
    <rect x="286" y="132" width="166" height="184" fill="${C.paperAlt}" stroke="${C.lineStrong}" stroke-width="1"/>
    <rect x="286" y="132" width="166" height="2.5" fill="${C.ink}"/>
    ${txt(369, 162, 'Apriori Engine', 12, C.ink, 'text-anchor="middle" font-weight="700"')}
    <line x1="304" y1="176" x2="434" y2="176" stroke="${C.line}" stroke-width="1"/>
    ${mono(369, 204, '11,604', 16, C.ink, 'text-anchor="middle" font-weight="500"')}
    ${txt(369, 221, 'frequent itemsets', 9.8, C.slate, 'text-anchor="middle"')}
    ${mono(369, 254, '→ 261 rules', 13, C.cobalt, 'text-anchor="middle" font-weight="500"')}
    ${txt(369, 271, 'non-redundant', 9.8, C.slate, 'text-anchor="middle"')}
    ${mono(369, 300, 'supp ≥ 0.05 · lift ≥ 1.5', 9, C.slate, 'text-anchor="middle"')}
  `;

  // Arrow into consequent
  body += `<line x1="452" y1="224" x2="504" y2="224" stroke="${C.cobalt}" stroke-width="2" marker-end="url(#arr-rule)"/>`;

  // Stage 3: {Churn=Yes} Target + Exact Tabular Metrics
  body += `
    <rect x="508" y="94" width="224" height="58" fill="${C.cobaltWash}" stroke="${C.cobalt}" stroke-width="1.2"/>
    ${txt(524, 114, 'Target consequent', 9.5, C.cobalt, 'font-weight="600"')}
    ${mono(524, 137, '{Churn = Yes}', 14.5, C.ink, 'font-weight="500"')}

    <rect x="508" y="152" width="224" height="202" fill="${C.white}" stroke="${C.line}" stroke-width="1"/>
    ${txt(524, 178, 'Support', 10.5, C.slate)}
    ${mono(716, 180, '9.16%', 15.5, C.ink, 'text-anchor="end" font-weight="500"')}
    ${mono(524, 200, '645 / 7,043 customers', 9.5, C.slate)}
    <line x1="524" y1="218" x2="716" y2="218" stroke="${C.lineLight}" stroke-width="1"/>

    ${txt(524, 244, 'Confidence', 10.5, C.slate)}
    ${mono(716, 246, '69.88%', 15.5, C.cobalt, 'text-anchor="end" font-weight="500"')}
    ${mono(524, 266, '645 / 923 matching', 9.5, C.slate)}
    <line x1="524" y1="284" x2="716" y2="284" stroke="${C.lineLight}" stroke-width="1"/>

    ${txt(524, 310, 'Lift', 10.5, C.slate)}
    ${mono(716, 312, '2.63×', 15.5, C.cobalt, 'text-anchor="end" font-weight="500"')}
    ${mono(524, 332, 'vs. 26.5% churn base', 9.5, C.slate)}
  `;

  // Bottom sensitivity & observational scope footer
  body += `
    <line x1="28" y1="386" x2="732" y2="386" stroke="${C.line}" stroke-width="1"/>
    ${txt(28, 412, 'Sensitivity check:', 10.5, C.ink, 'font-weight="600"')}
    ${mono(138, 412, 'Support ≥ 0.10 → 3,717 itemsets → 137 non-redundant rules', 10, C.slate)}
    ${txt(28, 436, 'Observational co-occurrence across 7,043 accounts (not causal) · SHA256-verified notebooks 01–03.', 10, C.slate)}
  `;

  await writeFile('assets/projects/rules.svg', plate('Telco Churn Apriori Mining', '7,043 customers · 42 Boolean items', body, defs));
}

// =============================================================================
// 7. POSE / HOLISTIC (Anatomical Upper-Body + Bilateral Hands + Interpolation)
// =============================================================================
{
  const defs = arrowHeadDef('arr-pose', C.cobalt);
  let body = '';

  // Central anatomical drafting frame
  body += `
    <rect x="196" y="62" width="368" height="242" fill="${C.white}" stroke="${C.line}" stroke-width="1"/>
    <line x1="380" y1="62" x2="380" y2="304" stroke="${C.lineLight}" stroke-width="1" stroke-dasharray="4 4"/>
    <line x1="196" y1="146" x2="564" y2="146" stroke="${C.lineLight}" stroke-width="1" stroke-dasharray="4 4"/>
  `;

  // Upper-body skeletal joints & edges
  const joints = {
    head: [380, 96],
    neck: [380, 134],
    lSh: [316, 146],
    lEl: [274, 200],
    lWr: [242, 152],
    rSh: [444, 146],
    rEl: [486, 200],
    rWr: [518, 146],
    lHip: [342, 270],
    rHip: [418, 270]
  };
  const bones = [
    ['head', 'neck'], ['neck', 'lSh'], ['lSh', 'lEl'], ['lEl', 'lWr'],
    ['neck', 'rSh'], ['rSh', 'rEl'], ['rEl', 'rWr'],
    ['lSh', 'lHip'], ['rSh', 'rHip'], ['lHip', 'rHip']
  ];
  for (const [a, b] of bones) {
    const [x1, y1] = joints[a], [x2, y2] = joints[b];
    body += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${C.ink}" stroke-width="2"/>`;
  }
  body += `<circle cx="380" cy="96" r="14" fill="${C.paper}" stroke="${C.ink}" stroke-width="1.5"/>`;
  for (const [k, [x, y]] of Object.entries(joints)) {
    body += `<circle cx="${x}" cy="${y}" r="${k === 'head' ? 3 : 4.2}" fill="${C.white}" stroke="${C.cobalt}" stroke-width="2"/>`;
  }

  // Bilateral hand landmark fans + dashed ROI brackets
  for (const [wx, wy, dir, tag, bx] of [
    [242, 152, -1, 'L · 21', 204],
    [518, 146, 1, 'R · 21', 494]
  ]) {
    body += `<rect x="${bx}" y="86" width="62" height="76" fill="${C.cobaltWash}" fill-opacity="0.32" stroke="${C.cobalt}" stroke-width="1" stroke-dasharray="3 3"/>`;
    body += mono(bx + 31, 80, tag, 9, C.cobalt, 'text-anchor="middle" font-weight="500"');
    for (let f = 0; f < 5; f++) {
      const ang = -Math.PI * 0.5 + dir * (-0.55 + f * 0.34);
      const midX = wx + Math.cos(ang) * 20;
      const midY = wy + Math.sin(ang) * 20;
      const tipX = wx + Math.cos(ang) * (34 + (f === 2 ? 7 : f === 1 || f === 3 ? 3 : -4));
      const tipY = wy + Math.sin(ang) * (34 + (f === 2 ? 7 : f === 1 || f === 3 ? 3 : -4));
      body += `
        <line x1="${wx}" y1="${wy}" x2="${midX.toFixed(1)}" y2="${midY.toFixed(1)}" stroke="${C.cobalt}" stroke-width="1.3"/>
        <line x1="${midX.toFixed(1)}" y1="${midY.toFixed(1)}" x2="${tipX.toFixed(1)}" y2="${tipY.toFixed(1)}" stroke="${C.cobalt}" stroke-width="1.2"/>
        <circle cx="${tipX.toFixed(1)}" cy="${tipY.toFixed(1)}" r="2.2" fill="${C.cobalt}"/>
      `;
    }
  }

  // Left & Right margin architectural notes
  body += `
    ${txt(28, 118, 'Upper-body pose', 11.2, C.ink, 'font-weight="600"')}
    ${txt(28, 134, 'Torso & shoulder anchor', 9.8, C.slate)}
    <polyline points="174,124 204,124" fill="none" stroke="${C.slate}" stroke-width="1"/>

    ${txt(28, 212, 'Bilateral context', 11.2, C.ink, 'font-weight="600"')}
    ${txt(28, 228, 'Left + right hand coords', 9.8, C.slate)}
    ${mono(28, 244, 'Relative to upper torso', 9.2, C.slate)}

    ${txt(584, 118, 'Landmark augment', 11.2, C.ink, 'font-weight="600"')}
    ${txt(584, 134, 'Coordinate shift & scale', 9.8, C.slate)}
    <polyline points="556,124 578,124" fill="none" stroke="${C.slate}" stroke-width="1"/>

    ${txt(584, 212, 'Experiment UI', 11.2, C.ink, 'font-weight="600"')}
    ${txt(584, 228, 'TensorFlow sequence', 9.8, C.slate)}
    ${mono(584, 244, 'Streamlit webcam app', 9.2, C.slate)}
  `;

  // Lower strip: Temporal Sequence Interpolation Trace
  body += `<line x1="28" y1="322" x2="732" y2="322" stroke="${C.line}" stroke-width="1"/>`;
  body += txt(28, 344, 'Raw variable-speed clip (uneven frames)', 10.8, C.ink, 'font-weight="600"');
  body += `<rect x="28" y="354" width="314" height="92" fill="${C.white}" stroke="${C.line}" stroke-width="1"/>`;
  const rawT = [0.05, 0.11, 0.16, 0.22, 0.34, 0.49, 0.56, 0.61, 0.66, 0.80, 0.93];
  const waveY = t => 402 - Math.sin(t * Math.PI * 2.1 - 0.5) * 26 - Math.cos(t * Math.PI * 1.2) * 8;
  const rawPts = rawT.map(t => `${(40 + t * 290).toFixed(1)},${waveY(t).toFixed(1)}`).join(' ');
  body += `<polyline points="${rawPts}" fill="none" stroke="${C.lineStrong}" stroke-width="1.2" stroke-dasharray="3 3"/>`;
  for (const t of rawT) {
    const cx = 40 + t * 290, cy = waveY(t);
    body += `<line x1="${cx.toFixed(1)}" y1="${cy.toFixed(1)}" x2="${cx.toFixed(1)}" y2="446" stroke="${C.lineLight}" stroke-width="1"/>`;
    body += `<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="3.2" fill="${C.slate}"/>`;
  }

  // Interpolation arrow
  body += `
    ${mono(376, 390, 'Interp.', 9.2, C.cobalt, 'text-anchor="middle" font-weight="500"')}
    <line x1="352" y1="400" x2="398" y2="400" stroke="${C.cobalt}" stroke-width="1.6" marker-end="url(#arr-pose)"/>
  `;

  // Right interpolated sequence
  body += txt(410, 344, 'Interpolated uniform sequence → TensorFlow', 10.8, C.cobalt, 'font-weight="600"');
  body += `<rect x="410" y="354" width="322" height="92" fill="${C.white}" stroke="${C.line}" stroke-width="1"/>`;
  const smoothPts = [];
  for (let i = 0; i <= 40; i++) {
    const t = i / 40;
    smoothPts.push(`${(424 + t * 294).toFixed(1)},${waveY(t).toFixed(1)}`);
  }
  body += `<polyline points="${smoothPts.join(' ')}" fill="none" stroke="${C.cobalt}" stroke-width="1.8"/>`;
  for (let i = 0; i < 15; i++) {
    const t = i / 14;
    const cx = 424 + t * 294, cy = waveY(t);
    body += `<line x1="${cx.toFixed(1)}" y1="${cy.toFixed(1)}" x2="${cx.toFixed(1)}" y2="446" stroke="${C.cobaltWash}" stroke-width="1"/>`;
    body += `<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="2.8" fill="${C.cobalt}"/>`;
  }

  await writeFile('assets/projects/pose.svg', plate('Holistic Sign Recognition', 'MediaPipe Holistic · TensorFlow + Streamlit', body, defs));
}

// =============================================================================
// 8. CAR DAMAGE (Architectural Side-Profile Wireframe + Crisp ROI Inspection)
// =============================================================================
{
  const defs = arrowHeadDef('arr-car', C.slate);
  let body = '';

  // Elevation baseline + drafting scale ticks
  body += `<line x1="46" y1="334" x2="714" y2="334" stroke="${C.lineStrong}" stroke-width="1.2"/>`;
  for (let i = 0; i <= 4; i++) {
    const tx = 120 + i * 130;
    body += `<line x1="${tx}" y1="334" x2="${tx}" y2="340" stroke="${C.lineStrong}" stroke-width="1"/>`;
    body += mono(tx, 352, `${i}.0 m`, 9, C.slate, 'text-anchor="middle"');
  }

  // Orthographic vehicle side-profile wireframe
  body += `
    <path d="M116,288 L128,236 L216,222 L286,162 L448,162 L528,218 L628,236 L644,274 L636,302 L584,302 A40,40 0 0 0 504,302 L256,302 A40,40 0 0 0 176,302 L124,302 Z" fill="${C.paperAlt}" stroke="${C.ink}" stroke-width="1.6"/>
    <!-- Cabin greenhouse -->
    <path d="M234,218 L294,172 L440,172 L508,218 Z" fill="${C.white}" stroke="${C.slate}" stroke-width="1.2"/>
    <!-- Pillar & panel seams -->
    <line x1="374" y1="172" x2="374" y2="298" stroke="${C.lineStrong}" stroke-width="1"/>
    <line x1="252" y1="222" x2="252" y2="296" stroke="${C.lineStrong}" stroke-width="0.9"/>
    <line x1="496" y1="222" x2="490" y2="296" stroke="${C.lineStrong}" stroke-width="0.9"/>
    <line x1="136" y1="250" x2="622" y2="248" stroke="${C.lineStrong}" stroke-width="0.9" opacity="0.7"/>
  `;
  for (const cx of [216, 544]) {
    body += `
      <circle cx="${cx}" cy="301" r="32" fill="${C.white}" stroke="${C.ink}" stroke-width="1.8"/>
      <circle cx="${cx}" cy="301" r="18" fill="${C.paperAlt}" stroke="${C.slate}" stroke-width="1.2"/>
      <circle cx="${cx}" cy="301" r="4" fill="${C.ink}"/>
    `;
  }

  // ROI 01: Dent / Scratch (vermilion)
  body += `
    <rect x="416" y="224" width="112" height="66" fill="${C.signalWash}" fill-opacity="0.62" stroke="${C.signal}" stroke-width="1.3" stroke-dasharray="5 3"/>
    ${cornerBrackets(416, 224, 112, 66, C.signal, 8)}
    <path d="M440,256 L458,244 L474,260 L492,248 L508,262" fill="none" stroke="${C.signal}" stroke-width="1.8"/>
    <polyline points="472,224 472,118 552,118" fill="none" stroke="${C.signal}" stroke-width="1.1"/>
    <circle cx="472" cy="224" r="2.5" fill="${C.signal}"/>
    ${txt(560, 114, 'ROI 01 · Dent / Scratch', 11.2, C.signal, 'font-weight="600"')}
    ${txt(560, 130, 'Body panel damage class', 9.8, C.slate)}
  `;

  // ROI 02: Glass Check (cobalt)
  body += `
    <rect x="224" y="162" width="134" height="62" fill="${C.cobaltWash}" fill-opacity="0.52" stroke="${C.cobalt}" stroke-width="1.3" stroke-dasharray="5 3"/>
    ${cornerBrackets(224, 162, 134, 62, C.cobalt, 8)}
    <polyline points="274,162 274,118 206,118" fill="none" stroke="${C.cobalt}" stroke-width="1.1"/>
    <circle cx="274" cy="162" r="2.5" fill="${C.cobalt}"/>
    ${txt(46, 114, 'ROI 02 · Glass Check', 11.2, C.cobalt, 'font-weight="600"')}
    ${txt(46, 130, 'Windshield & window class', 9.8, C.slate)}
  `;

  // Concise bottom inference path (hairline-topped editorial columns, zero pills)
  const steps = [
    ['Upload / cURL', 'Multipart HTTP POST', 'Browser or CLI', C.ink],
    ['PIL + OpenCV', 'Resize & tensor norm', 'preprocess.py', C.ink],
    ['PyTorch CNN', 'torchvision classifier', 'model.pth', C.cobalt],
    ['Flask + Docker', 'Predicted class UI', 'routes.py', C.ink]
  ];
  steps.forEach(([title, sub, code, accent], idx) => {
    const x = 28 + idx * 181;
    body += `
      <line x1="${x}" y1="382" x2="${x + 160}" y2="382" stroke="${accent}" stroke-width="2"/>
      ${txt(x, 404, title, 11.2, accent, 'font-weight="600"')}
      ${txt(x, 422, sub, 9.8, C.slate)}
      ${mono(x, 440, code, 9.3, C.slate)}
    `;
    if (idx < 3) {
      body += `<line x1="${x + 164}" y1="412" x2="${x + 176}" y2="412" stroke="${C.slate}" stroke-width="1.2" marker-end="url(#arr-car)"/>`;
    }
  });

  await writeFile('assets/projects/car.svg', plate('Car Damage Classification', 'PyTorch + torchvision CNN · Flask + Docker', body, defs));
}

// =============================================================================
// 9. HAND POSTER (760×820 — Refined Deep-Charcoal Architectural Plate)
//    Warm-chalk (#e8e6df), slate (#7c8596 / #8d96a8), technical cobalt (#60a5fa)
//    Zero neon cyan/teal glow halo, zero baked monospace callout clutter!
// =============================================================================
{
  function project(p) {
    const ay = -0.34, ax = 0.13, a = -0.13;
    const x = p[0] * Math.cos(ay) + p[2] * Math.sin(ay);
    let z = -p[0] * Math.sin(ay) + p[2] * Math.cos(ay);
    const y = p[1] * Math.cos(ax) - z * Math.sin(ax);
    z = p[1] * Math.sin(ax) + z * Math.cos(ax);
    const xx = x * Math.cos(a) + y * Math.sin(a);
    const yy = -x * Math.sin(a) + y * Math.cos(a) - 0.02;
    return [380 + xx * 342, 412 - yy * 342, z];
  }

  const mixHex = (a, b, t) => {
    const u = Math.max(0, Math.min(1, t));
    const r = Math.round(a[0] + (b[0] - a[0]) * u);
    const g = Math.round(a[1] + (b[1] - a[1]) * u);
    const bl = Math.round(a[2] + (b[2] - a[2]) * u);
    return `#${((1 << 24) + (r << 16) + (g << 8) + bl).toString(16).slice(1)}`;
  };
  const slateRgb = [125, 138, 161];  // #7d8aa1
  const chalkRgb = [245, 244, 237];  // #f5f4ed

  let hand = `<rect width="760" height="820" fill="#14171c"/>`;

  // Point cloud: warm-chalk to slate depth ramp (3,600 points)
  for (let i = 0, points = createHandPoints(3600); i < points.length; i += 3) {
    const [x, y, z] = project([points[i], points[i + 1], points[i + 2]]);
    const depth = Math.max(0, Math.min(1, 0.55 + z));
    const col = mixHex(slateRgb, chalkRgb, depth);
    const r = (1.15 + z * 0.38).toFixed(2);
    const op = (0.34 + depth * 0.52).toFixed(2);
    hand += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" fill="${col}" opacity="${op}"/>`;
  }

  // 21-point skeleton lines: crisp architectural slate
  for (const [a, b] of connections) {
    const [x, y] = project(landmarks[a]);
    const [xx, yy] = project(landmarks[b]);
    hand += `<line x1="${x.toFixed(1)}" y1="${y.toFixed(1)}" x2="${xx.toFixed(1)}" y2="${yy.toFixed(1)}" stroke="#96a6bd" stroke-width="1.3" opacity="0.42"/>`;
  }

  // 21 landmark joints: chalk white #f6f5f1, active focus joint (#8) in cobalt #5894ff
  landmarks.forEach((pt, idx) => {
    const [x, y] = project(pt);
    const isKey = keyLandmarks.includes(idx);
    const isFocus = idx === 8;
    const fill = isFocus ? '#5894ff' : '#f6f5f1';
    hand += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${isKey ? 4.2 : 2.5}" fill="${fill}" opacity="${isFocus ? '1' : '0.94'}"/>`;
    if (isKey) {
      hand += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${isFocus ? 10.5 : 8.2}" fill="none" stroke="${isFocus ? '#5894ff' : '#96a6bd'}" stroke-width="${isFocus ? 1.5 : 1.1}" opacity="${isFocus ? '0.95' : '0.56'}"/>`;
    }
  });

  await writeFile('assets/hand-poster.svg', `<svg xmlns="http://www.w3.org/2000/svg" width="760" height="820" viewBox="0 0 760 820">${hand}</svg>`);
}

console.log('Generated 8 light-paper Swiss Monograph SVG plates and refined deep-charcoal hand poster.');
