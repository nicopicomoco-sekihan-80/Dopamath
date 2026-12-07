const missions = [
  {
    title: "対頂角は等しい",
    subtitle: "交わる2直線がつくる、向かい合う角に注目しよう。",
    difficulty: "ENTRY",
    type: "vertical",
    goal: "向かい合う角 ∠AOC と ∠BOD が等しいことを示そう",
    hint: "∠AOC と ∠BOD は、交わる2直線の向かい合う位置にあります。「対頂角は等しい」を選ぼう。",
    goalFact: { type: "equal-angles", angles: ["angle-ac", "angle-bd"] },
    facts: [
      { type: "line", id: "line-ab", points: ["A", "B"] },
      { type: "line", id: "line-cd", points: ["C", "D"] },
      { type: "point-on-line", point: "A", line: "line-ab" },
      { type: "point-on-line", point: "B", line: "line-ab" },
      { type: "point-on-line", point: "C", line: "line-cd" },
      { type: "point-on-line", point: "D", line: "line-cd" },
      { type: "point-on-line", point: "O", line: "line-ab" },
      { type: "point-on-line", point: "O", line: "line-cd" },
      { type: "intersection", point: "O", lines: ["line-ab", "line-cd"] },
      { type: "opposite-rays", rays: ["ray-OA", "ray-OB"] },
      { type: "opposite-rays", rays: ["ray-OC", "ray-OD"] },
      { type: "angle", id: "angle-ac", vertex: "O", rays: ["ray-OA", "ray-OC"] },
      { type: "angle", id: "angle-bd", vertex: "O", rays: ["ray-OB", "ray-OD"] },
    ],
  },
  {
    title: "三角形の内角の和",
    subtitle: "三角形を定めてから、内角を選んで定理を適用しよう。",
    difficulty: "BASIC",
    type: "triangle",
    goal: "∠BAC + ∠ABC + ∠ACB = 180° を示そう",
    hint: "三角形の頂点を3つ選び、続けてその内角を3つ選びます。",
    goalFact: { type: "angle-sum", angles: ["angle-bac", "angle-abc", "angle-acb"], total: 180 },
    facts: [
      { type: "line", id: "line-ab", points: ["A", "B"] },
      { type: "line", id: "line-bc", points: ["B", "C"] },
      { type: "line", id: "line-ca", points: ["C", "A"] },
      { type: "point-on-line", point: "A", line: "line-ab" },
      { type: "point-on-line", point: "B", line: "line-ab" },
      { type: "point-on-line", point: "B", line: "line-bc" },
      { type: "point-on-line", point: "C", line: "line-bc" },
      { type: "point-on-line", point: "C", line: "line-ca" },
      { type: "point-on-line", point: "A", line: "line-ca" },
      { type: "segment", points: ["A", "B"] },
      { type: "segment", points: ["B", "C"] },
      { type: "segment", points: ["C", "A"] },
      { type: "triangle", vertices: ["A", "B", "C"], edges: [["A", "B"], ["B", "C"], ["C", "A"]], angles: ["angle-bac", "angle-abc", "angle-acb"] },
      { type: "angle", id: "angle-bac", vertex: "A", rays: ["ray-AB", "ray-AC"] },
      { type: "angle", id: "angle-abc", vertex: "B", rays: ["ray-BA", "ray-BC"] },
      { type: "angle", id: "angle-acb", vertex: "C", rays: ["ray-CA", "ray-CB"] },
    ],
  },
  {
    title: "同位角は等しい",
    subtitle: "平行な2直線を横切る直線にできる、同じ位置の角を見つけよう。",
    difficulty: "BASIC",
    type: "parallel",
    goal: "AB と CD の同位角 ∠BIF と ∠DJF が等しいことを示そう",
    hint: "平行な直線を2本、横切る直線を1本選び、できる角を選びます。",
    goalFact: { type: "equal-angles", angles: ["angle-bif", "angle-djf"] },
    facts: [
      { type: "line", id: "line-ab", points: ["A", "B"] },
      { type: "line", id: "line-cd", points: ["C", "D"] },
      { type: "line", id: "line-ef", points: ["E", "F"] },
      { type: "point-on-line", point: "A", line: "line-ab" },
      { type: "point-on-line", point: "B", line: "line-ab" },
      { type: "point-on-line", point: "C", line: "line-cd" },
      { type: "point-on-line", point: "D", line: "line-cd" },
      { type: "point-on-line", point: "E", line: "line-ef" },
      { type: "point-on-line", point: "F", line: "line-ef" },
      { type: "point-on-line", point: "I", line: "line-ab" },
      { type: "point-on-line", point: "I", line: "line-ef" },
      { type: "point-on-line", point: "J", line: "line-cd" },
      { type: "point-on-line", point: "J", line: "line-ef" },
      { type: "parallel", lines: ["line-ab", "line-cd"] },
      { type: "transversal", line: "line-ef", parallelLines: ["line-ab", "line-cd"] },
      { type: "intersection", point: "I", lines: ["line-ab", "line-ef"] },
      { type: "intersection", point: "J", lines: ["line-cd", "line-ef"] },
      { type: "angle", id: "angle-bif", vertex: "I", rays: ["ray-IB", "ray-IF"] },
      { type: "angle", id: "angle-djf", vertex: "J", rays: ["ray-JD", "ray-JF"] },
      { type: "angle", id: "angle-cje", vertex: "J", rays: ["ray-JC", "ray-JE"] },
      { type: "angle-position", angle: "angle-bif", parallelLines: ["line-ab", "line-cd"], parallelLine: "line-ab", transversal: "line-ef", intersection: "I", sector: "1:1", interior: true, transversalSide: "left" },
      { type: "angle-position", angle: "angle-djf", parallelLines: ["line-ab", "line-cd"], parallelLine: "line-cd", transversal: "line-ef", intersection: "J", sector: "1:1", interior: false, transversalSide: "left" },
      { type: "angle-position", angle: "angle-cje", parallelLines: ["line-ab", "line-cd"], parallelLine: "line-cd", transversal: "line-ef", intersection: "J", sector: "-1:-1", interior: true, transversalSide: "right" },
    ],
  },
];

const copyFacts = (facts) => facts.map((fact) => JSON.parse(JSON.stringify(fact)));
missions.push(
  {
    ...missions[2],
    title: "平行線の錯角",
    subtitle: "平行線の内側で、横断線を挟んで反対側にある角を見つけよう。",
    difficulty: "BASIC",
    goal: "AB ∥ CD の錯角 ∠BIF と ∠CJE が等しいことを示そう",
    hint: "平行な直線を2本、横断線を1本選び、内側で横断線の反対側にある角を選びます。",
    goalFact: { type: "equal-angles", angles: ["angle-bif", "angle-cje"] },
    facts: copyFacts(missions[2].facts),
  },
  {
    title: "二等辺三角形の底角",
    subtitle: "等しい2辺に向かい合う、底角の組を選ぼう。",
    difficulty: "BASIC",
    type: "triangle",
    goal: "AB = AC なら ∠ABC と ∠ACB が等しいことを示そう",
    hint: "等しい辺 AB と AC を確認し、三角形 ABC の底角 ∠ABC と ∠ACB を選びます。",
    goalFact: { type: "equal-angles", angles: ["angle-abc", "angle-acb"] },
    facts: [
      ...copyFacts(missions[1].facts),
      { type: "equal-segments", segments: [["A", "B"], ["A", "C"]] },
    ],
  },
  {
    title: "一直線上の角の和",
    subtitle: "一直線をつくる2つの角と、その共通の辺に注目しよう。",
    difficulty: "BASIC",
    type: "vertical",
    theorem: "supplementary",
    goal: "∠AOC + ∠COB = 180° を示そう",
    hint: "∠AOC と ∠COB は隣り合い、外側の辺 OA と OB が一直線になっています。",
    goalFact: { type: "angle-sum", angles: ["angle-ac", "angle-cob"], total: 180 },
    facts: [
      ...copyFacts(missions[0].facts),
      { type: "angle", id: "angle-cob", vertex: "O", rays: ["ray-OC", "ray-OB"] },
    ],
  },
);

const theorems = {
  vertical: { id: "vertical", name: "対頂角は等しい", formula: "向かい合う角の大きさは等しい" },
  "triangle-sum": { id: "triangle-sum", name: "三角形の内角の和", formula: "3つの内角の和 = 180°" },
  corresponding: { id: "corresponding", name: "平行線の同位角", formula: "AB ∥ CD なら同位角は等しい" },
  alternate: { id: "alternate", name: "平行線の錯角", formula: "AB ∥ CD なら錯角は等しい" },
  supplementary: { id: "supplementary", name: "隣り合う角の和", formula: "一直線上の角の和 = 180°" },
  isosceles: { id: "isosceles", name: "二等辺三角形の定理", formula: "2辺が等しいなら底角も等しい" },
};

const theoremCatalog = [
  theorems.vertical,
  theorems["triangle-sum"],
  theorems.corresponding,
  theorems.alternate,
  theorems.supplementary,
  theorems.isosceles,
];

const theoremSelectionPlans = {
  vertical: [
    { mode: "angle", count: 2, prompt: "向かい合う角を2つ選んでください。", validation: "theorem" },
  ],
  "triangle-sum": [
    { mode: "point", count: 3, prompt: "三角形の頂点を3つ選んでください。", validation: "triangle-vertices" },
    { mode: "angle", count: 3, prompt: "選んだ三角形の内角を3つ選んでください。", validation: "triangle-angles" },
  ],
  corresponding: [
    { mode: "line", count: 2, prompt: "平行な直線を2本選んでください。", validation: "parallel-lines" },
    { mode: "line", count: 1, prompt: "2本の直線を横切る直線を選んでください。", validation: "transversal" },
    { mode: "angle", count: 2, prompt: "同位角を2つ選んでください。", validation: "theorem-context" },
  ],
  alternate: [
    { mode: "line", count: 2, prompt: "平行な直線を2本選んでください。", validation: "parallel-lines" },
    { mode: "line", count: 1, prompt: "2本の直線を横切る直線を選んでください。", validation: "transversal" },
    { mode: "angle", count: 2, prompt: "錯角を2つ選んでください。", validation: "theorem-context" },
  ],
  supplementary: [
    { mode: "angle", count: 2, prompt: "隣り合う角を2つ選んでください。", validation: "theorem" },
  ],
  isosceles: [
    { mode: "angle", count: 2, prompt: "二等辺三角形の底角を2つ選んでください。", validation: "theorem" },
  ],
};

const objects = {
  "angle-ac": "∠AOC",
  "angle-bd": "∠BOD",
  "angle-bac": "∠BAC",
  "angle-abc": "∠ABC",
  "angle-acb": "∠ACB",
  "angle-bif": "∠BIF",
  "angle-djf": "∠DJF",
  "angle-cje": "∠CJE",
  "angle-cob": "∠COB",
  "point-a": "点A",
  "point-b": "点B",
  "point-c": "点C",
  "point-d": "点D",
  "point-e": "点E",
  "point-f": "点F",
};

const el = (id) => document.getElementById(id);
let constructionBoard = null;
let jsxConstructionObjects = [];
const state = {
  missionIndex: 0,
  panelMode: "proof",
  theoremId: null,
  selected: [],
  log: [],
  hints: 3,
  auxiliaryAction: null,
  auxiliaryOffset: 210,
  auxiliarySnapped: false,
  draggingAuxiliary: false,
  activeTool: null,
  toolPoints: [],
  constructionPoints: [],
  constructionLines: [],
  constructionCircles: [],
  angleDefinitions: [],
  facts: missions[0].facts.map((fact) => JSON.parse(JSON.stringify(fact))),
};

function getSelectionSteps() {
  return state.theoremId ? theoremSelectionPlans[state.theoremId] || [] : [];
}

function getCurrentSelectionStep() {
  let startIndex = 0;
  const steps = getSelectionSteps();
  for (let index = 0; index < steps.length; index += 1) {
    const step = steps[index];
    if (state.selected.length < startIndex + step.count) {
      return {
        index,
        startIndex,
        step,
        selected: state.selected.slice(startIndex),
      };
    }
    startIndex += step.count;
  }
  return null;
}

function getSelectionMode() {
  if (state.panelMode !== "proof" || state.activeTool) return null;
  return getCurrentSelectionStep()?.step.mode || null;
}

function isAngleObjectId(id) {
  return state.facts.some((fact) => fact.type === "angle" && fact.id === id);
}

function shouldShowAngles() {
  return getSelectionMode() === "angle"
    || state.selected.some(isAngleObjectId)
    || (state.panelMode === "construction" && state.angleDefinitions.length > 0);
}

function isLineObjectId(id) {
  return state.facts.some((fact) => fact.type === "line" && fact.id === id);
}

function samePointId(first, second) {
  if (first === second) return true;
  const visited = new Set([first]);
  const pending = [first];
  while (pending.length > 0) {
    const current = pending.pop();
    state.facts
      .filter((fact) => fact.type === "same-point" && fact.points.includes(current))
      .forEach((fact) => {
        const alias = fact.points.find((point) => point !== current);
        if (alias === second) visited.add(alias);
        else if (!visited.has(alias)) {
          visited.add(alias);
          pending.push(alias);
        }
      });
    if (visited.has(second)) return true;
  }
  return false;
}

function sameLineSet(first, second) {
  return first.length === second.length
    && first.every((lineId) => second.includes(lineId));
}

function isKnownParallelPair(lines) {
  return state.facts.some((fact) => (
    fact.type === "parallel" && sameLineSet(fact.lines, lines)
  ));
}

function isKnownTransversal(lineId, parallelLines) {
  const isRegistered = state.facts.some((fact) => (
    fact.type === "transversal"
    && fact.line === lineId
    && sameLineSet(fact.parallelLines, parallelLines)
  ));
  if (isRegistered) return true;
  return parallelLines.every((parallelLine) => state.facts.some((fact) => (
    fact.type === "intersection"
    && Array.isArray(fact.lines)
    && fact.lines.includes(lineId)
    && fact.lines.includes(parallelLine)
  )));
}

function anglePairMatchesSelectionContext(angleIds, selectedLines) {
  if (selectedLines.length !== 3) return false;
  const parallelLines = selectedLines.slice(0, 2);
  const transversal = selectedLines[2];
  return angleIds.every((angleId) => state.facts.some((fact) => (
    fact.type === "angle-position"
    && fact.angle === angleId
    && sameLineSet(fact.parallelLines, parallelLines)
    && fact.transversal === transversal
  )));
}

function validateCompletedSelectionStep(theoremId, step, selection, priorSelection) {
  if (step.validation === "parallel-lines" && !isKnownParallelPair(selection)) {
    return { valid: false, reason: "平行関係が確認できる直線を2本選んでください。" };
  }

  if (step.validation === "transversal") {
    const parallelLines = priorSelection.filter(isLineObjectId);
    if (selection.length !== 1 || !isKnownTransversal(selection[0], parallelLines)) {
      return { valid: false, reason: "選んだ2本の両方と交わる直線を選んでください。" };
    }
  }

  const angleIds = [...priorSelection, ...selection].filter(isAngleObjectId);
  if (step.validation === "triangle-vertices") {
    const pointIds = selection.map((id) => id.replace(/^point-/, "").toUpperCase());
    const formsTriangle = state.facts.some((fact) => (
      fact.type === "triangle"
      && fact.vertices.length === pointIds.length
      && fact.vertices.every((vertex) => pointIds.some((pointId) => samePointId(pointId, vertex)))
    ));
    if (!formsTriangle) {
      return { valid: false, reason: "同じ三角形を作る3つの頂点を選んでください。" };
    }
  }

  if (step.validation === "triangle-angles") {
    const pointIds = priorSelection
      .filter((id) => id.startsWith("point-"))
      .map((id) => id.replace(/^point-/, "").toUpperCase());
    const belongsToSelectedTriangle = state.facts.some((fact) => (
      fact.type === "triangle"
      && fact.vertices.every((vertex) => pointIds.some((pointId) => samePointId(pointId, vertex)))
      && angleIds.length === fact.angles.length
      && angleIds.every((angleId) => fact.angles.includes(angleId))
    ));
    if (!belongsToSelectedTriangle) {
      return { valid: false, reason: "選んだ三角形の内角を3つ選んでください。" };
    }
  }

  if (step.validation === "theorem" || step.validation === "theorem-context" || step.validation === "triangle-angles") {
    const evaluation = GeometryCore.applyTheorem(theoremId, angleIds, state.facts);
    if (!evaluation.valid) return evaluation;
    if (
      step.validation === "theorem-context"
      && !anglePairMatchesSelectionContext(
        angleIds,
        priorSelection.filter(isLineObjectId),
      )
    ) {
      return { valid: false, reason: "選んだ角は、選択した直線と横切る直線からできる角ではありません。" };
    }
  }

  return { valid: true };
}

function lineDisplayName(id) {
  if (objects[id]) return objects[id].replace(/^直線\s*/, "");
  const line = state.facts.find((fact) => fact.type === "line" && fact.id === id);
  if (line && Array.isArray(line.points) && line.points.length >= 2) {
    return line.points.slice(0, 2).join("");
  }
  return id.replace(/^line-/, "").toUpperCase();
}

function selectionObjectLabel(id) {
  if (objects[id]) return objects[id];
  if (id.startsWith("point-")) return `点${id.slice("point-".length).toUpperCase()}`;
  if (isLineObjectId(id)) return `直線 ${lineDisplayName(id)}`;
  return id;
}

function svgElement(name, attrs = {}, text = "") {
  const node = document.createElementNS("http://www.w3.org/2000/svg", name);
  Object.entries(attrs).forEach(([key, value]) => node.setAttribute(key, value));
  if (text) node.textContent = text;
  return node;
}

function addLabel(svg, x, y, text, className = "geo-label", anchor = "middle") {
  svg.appendChild(svgElement("text", { x, y, class: className, "text-anchor": anchor }, text));
}

function addLine(svg, x1, y1, x2, y2, className = "geo-line", lineId = null) {
  svg.appendChild(svgElement("line", {
    x1,
    y1,
    x2,
    y2,
    class: `${className}${lineId && getHighlightedLineIds().has(lineId) ? " is-selected" : ""}`,
    ...(lineId ? { "data-line-id": lineId } : {}),
  }));
  if (lineId) addLineHitArea(svg, x1, y1, x2, y2, lineId);
}

function addLineHitArea(svg, x1, y1, x2, y2, lineId) {
  const selectable = getSelectionMode() === "line" || state.selected.includes(lineId);
  const hitArea = svgElement("line", {
    x1,
    y1,
    x2,
    y2,
    class: `line-hit-area${state.selected.includes(lineId) ? " is-selected" : ""}`,
    "data-selection-line": lineId,
    tabindex: selectable ? "0" : "-1",
    ...(selectable
      ? { role: "button", "aria-label": `選択: ${selectionObjectLabel(lineId)}` }
      : { "aria-hidden": "true" }),
  });
  hitArea.addEventListener("click", (event) => {
    if (getSelectionMode() !== "line" && !state.selected.includes(lineId)) return;
    event.stopPropagation();
    selectObject(lineId);
  });
  hitArea.addEventListener("keydown", (event) => {
    if (
      (getSelectionMode() !== "line" && !state.selected.includes(lineId))
      || (event.key !== "Enter" && event.key !== " ")
    ) return;
    event.preventDefault();
    selectObject(lineId);
  });
  svg.appendChild(hitArea);
}

function handlePointClick(event, id, x, y) {
  event.stopPropagation();
  if (["point-line", "point-circle", "intersection"].includes(state.activeTool)) {
    handleBoardConstruction(event);
  } else if (state.activeTool) {
    handleConstructionPoint(id, x, y);
  } else if (
    getSelectionMode() === "point"
    || state.selected.includes(`point-${id.toLowerCase()}`)
  ) {
    selectObject(`point-${id.toLowerCase()}`);
  }
}

function addPoint(svg, x, y, label, dx, dy, id = label, hitOnly = false) {
  const selected = state.selected.includes(`point-${id.toLowerCase()}`) || state.selected.includes(id);
  const selectable = getSelectionMode() === "point" || selected;
  const point = svgElement("circle", {
    cx: x,
    cy: y,
    r: hitOnly ? 11 : 7,
    class: hitOnly
      ? `construction-point-hit${selected ? " is-selected" : ""}`
      : `geo-point construction-point${selected ? " is-selected" : ""}`,
    "data-point": id,
  });
  const selectionHitArea = svgElement("circle", {
    cx: x,
    cy: y,
    r: 15,
    class: `point-hit-area${selected ? " is-selected" : ""}`,
    "data-point-selection": id,
    tabindex: selectable ? "0" : "-1",
    ...(selectable
      ? { role: "button", "aria-label": `選択: 点${id}` }
      : { "aria-hidden": "true" }),
  });
  point.addEventListener("click", (event) => handlePointClick(event, id, x, y));
  selectionHitArea.addEventListener("click", (event) => handlePointClick(event, id, x, y));
  selectionHitArea.addEventListener("keydown", (event) => {
    if (
      (getSelectionMode() !== "point" && !selected)
      || (event.key !== "Enter" && event.key !== " ")
    ) return;
    event.preventDefault();
    selectObject(`point-${id.toLowerCase()}`);
  });
  svg.appendChild(point);
  svg.appendChild(selectionHitArea);
  addLabel(svg, x + dx, y + dy, label);
}

function constructionToolPrompt(tool) {
  const prompts = {
    line: "直線：始点と終点になる2点を選んでください",
    compass: "コンパス：中心と半径の点を選んでください",
    "point-line": "線上に点：直線の近くをクリックしてください",
    "point-circle": "円周上に点：円の近くをクリックしてください",
    angle: "角を指定：始点・頂点・終点の順に3点を選んでください",
    intersection: "交点に名前：交点の近くをクリックしてください",
    parallel: "○○と平行に：基準線の始点・終点、通過点の順に選んでください",
  };
  return prompts[tool] || "作図ツールを選択";
}

function pointCoordinates(id) {
  const missionType = missions[state.missionIndex].type;
  const fixed = missionType === "triangle"
    ? { A: [320, 55], B: [160, 300], C: [490, 300] }
    : missionType === "vertical"
      ? { O: [320, 180], A: [230, 306], B: [410, 54], C: [495, 180], D: [145, 180] }
      : missionType === "parallel"
      ? { A: [95, 105], B: [545, 105], C: [95, 255], D: [545, 255], E: [320, 35], F: [320, 325], I: [320, 105], J: [320, 255] }
        : {};
  if (fixed[id]) return { x: fixed[id][0], y: fixed[id][1], label: id };

  const custom = state.constructionPoints.find((point) => point.id === id);
  return custom ? { x: custom.x, y: custom.y, label: custom.label } : null;
}

function addFact(fact) {
  return GeometryCore.addFact(state.facts, fact);
}

function rayId(vertexId, pointId) {
  return `ray-${vertexId}${pointId}`;
}

function lineThroughPoints(firstId, secondId) {
  const firstLines = state.facts
    .filter((fact) => fact.type === "point-on-line" && fact.point === firstId)
    .map((fact) => fact.line);
  return state.facts.find((fact) => (
    fact.type === "point-on-line"
    && fact.point === secondId
    && firstLines.includes(fact.line)
  ))?.line || null;
}

function getHighlightedLineIds() {
  const highlighted = new Set();
  const selectedPointIds = new Set(state.selected.map((id) => (
    id.startsWith("point-") ? id.slice("point-".length).toUpperCase() : id
  )));
  const lines = state.facts.filter((fact) => fact.type === "line");

  lines.forEach((line) => {
    const selectedEndpoints = Array.isArray(line.points)
      ? line.points.filter((pointId) => selectedPointIds.has(pointId)).length
      : 0;
    const selectedIncidences = state.facts.filter((fact) => (
      fact.type === "point-on-line"
      && fact.line === line.id
      && selectedPointIds.has(fact.point)
    )).length;
    if (selectedEndpoints >= 2 || selectedIncidences >= 2 || state.selected.includes(line.id)) {
      highlighted.add(line.id);
    }
  });

  state.facts
    .filter((fact) => fact.type === "angle" && state.selected.includes(fact.id))
    .forEach((angle) => {
      angle.rays.forEach((ray) => {
        state.facts
          .filter((fact) => (
            fact.type === "point-on-line"
            && fact.point !== angle.vertex
            && rayId(angle.vertex, fact.point) === ray
          ))
          .forEach((endpoint) => {
            const lineId = lineThroughPoints(angle.vertex, endpoint.point);
            if (lineId) highlighted.add(lineId);
          });
      });
    });

  return highlighted;
}

function registerOppositeRays(lineId) {
  const pointIds = state.facts
    .filter((fact) => fact.type === "point-on-line" && fact.line === lineId)
    .map((fact) => fact.point);
  pointIds.forEach((vertexId) => {
    const vertex = pointCoordinates(vertexId);
    if (!vertex) return;
    const otherPoints = pointIds.filter((pointId) => pointId !== vertexId);
    for (let firstIndex = 0; firstIndex < otherPoints.length; firstIndex += 1) {
      for (let secondIndex = firstIndex + 1; secondIndex < otherPoints.length; secondIndex += 1) {
        const firstId = otherPoints[firstIndex];
        const secondId = otherPoints[secondIndex];
        const first = pointCoordinates(firstId);
        const second = pointCoordinates(secondId);
        if (!first || !second) continue;
        const firstRay = { x: first.x - vertex.x, y: first.y - vertex.y };
        const secondRay = { x: second.x - vertex.x, y: second.y - vertex.y };
        const dot = firstRay.x * secondRay.x + firstRay.y * secondRay.y;
        const cross = firstRay.x * secondRay.y - firstRay.y * secondRay.x;
        const scale = Math.hypot(firstRay.x, firstRay.y) * Math.hypot(secondRay.x, secondRay.y);
        if (Math.abs(cross) > scale * 0.0001) continue;
        if (dot < -0.01) {
          addFact({ type: "opposite-rays", rays: [rayId(vertexId, firstId), rayId(vertexId, secondId)] });
        } else if (dot > 0.01) {
          addFact({ type: "same-rays", rays: [rayId(vertexId, firstId), rayId(vertexId, secondId)] });
        }
      }
    }
  });
}

function registerLine(first, second, options = {}) {
  if (Math.hypot(first.x - second.x, first.y - second.y) < 0.01) return null;
  const existingId = lineThroughPoints(first.id, second.id);
  if (existingId) return existingId;

  const lineNumber = state.facts.filter((fact) => fact.type === "line" && fact.id.startsWith("line-custom-")).length;
  const id = `line-custom-${lineNumber}`;
  const label = `${first.id}${second.id}`;
  const line = {
    first: { ...first },
    second: { ...second },
    id,
    label,
    parallelTo: options.parallelTo || null,
  };
  state.constructionLines.push(line);
  objects[id] = `直線 ${label}`;
  addFact({ type: "line", id, points: [first.id, second.id] });
  addFact({ type: "segment", points: [first.id, second.id] });
  addFact({ type: "point-on-line", point: first.id, line: id });
  addFact({ type: "point-on-line", point: second.id, line: id });
  registerOppositeRays(id);
  return id;
}

function registerRayRelationsForMission() {
  state.facts.filter((fact) => fact.type === "line").forEach((line) => registerOppositeRays(line.id));
}

function handleConstructionPoint(id, x, y) {
  if (!state.activeTool) return;

  if (state.toolPoints.some((point) => point.id === id)) {
    el("selection-status").textContent = "異なる点を選んでください";
    return;
  }

  if (state.activeTool === "parallel") {
    state.toolPoints.push({ id, x, y });
    if (state.toolPoints.length === 1) {
      el("selection-status").textContent = "基準線の終点を選んでください";
    } else if (state.toolPoints.length === 2) {
      el("selection-status").textContent = "補助線を通る点を選んでください";
    } else if (state.toolPoints.length === 3) {
      const [baseFirst, baseSecond, through] = state.toolPoints;
      const baseLineId = registerLine(baseFirst, baseSecond);
      if (!baseLineId) {
        state.toolPoints = [];
        el("selection-status").textContent = "異なる2点で基準線を作図してください";
        return;
      }
      const dx = baseSecond.x - baseFirst.x;
      const dy = baseSecond.y - baseFirst.y;
      const length = Math.hypot(dx, dy) || 1;
      const ux = dx / length;
      const uy = dy / length;
      const autoPoint = createPointOnLine(through, ux, uy);
      const pointLabel = getNextPointLabel();
      const autoPointId = addConstructionPoint(autoPoint, pointLabel);
      const throughPoint = { ...through, id: through.id };
      const parallelLineId = registerLine(throughPoint, { ...autoPoint, id: autoPointId }, { parallelTo: baseLineId });
      if (!parallelLineId) {
        state.toolPoints = [];
        el("selection-status").textContent = "平行線を作図できませんでした。通過点を選び直してください";
        return;
      }
      const parallelFact = { type: "parallel", lines: [baseLineId, parallelLineId] };
      addFact(parallelFact);
      state.toolPoints = [];
      el("selection-status").textContent = `${selectionObjectLabel(parallelLineId)}（${selectionObjectLabel(baseLineId)}と平行）を作図しました`;
      render();
    } else {
      el("selection-status").textContent = "基準になる線の始点を選んでください";
    }
  }

  if (state.activeTool === "line" || state.activeTool === "compass") {
    state.toolPoints.push({ id, x, y });
    if (state.toolPoints.length === 2) {
      if (state.activeTool === "line") {
        const [first, second] = state.toolPoints;
        registerLine(first, second);
      } else {
        const [center, edge] = state.toolPoints;
        const radius = Math.hypot(edge.x - center.x, edge.y - center.y);
        const circleId = `circle-custom-${state.constructionCircles.length}`;
        state.constructionCircles.push({ id: circleId, center, radius });
        addFact({
          type: "circle",
          id: circleId,
          center: center.id,
          edge: edge.id,
          radius,
        });
      }
      state.toolPoints = [];
      el("selection-status").textContent = state.activeTool === "line"
        ? "直線を作図しました"
        : "コンパス円を作図しました";
      render();
    } else {
      el("selection-status").textContent = "2つ目の点を選んでください";
    }
  }

  if (state.activeTool === "angle") {
    state.toolPoints.push({ id, x, y });
    if (state.toolPoints.length === 3) {
      const [first, vertex, third] = state.toolPoints;
      const firstRay = { x: first.x - vertex.x, y: first.y - vertex.y };
      const thirdRay = { x: third.x - vertex.x, y: third.y - vertex.y };
      const cross = firstRay.x * thirdRay.y - firstRay.y * thirdRay.x;
      if (
        Math.hypot(firstRay.x, firstRay.y) < 0.01
        || Math.hypot(thirdRay.x, thirdRay.y) < 0.01
        || Math.abs(cross) < 0.01
      ) {
        state.toolPoints = [];
        el("selection-status").textContent = "角を作る3点は一直線上にないよう選んでください";
        return;
      }

      [first.id, third.id].forEach((endpointId) => {
        const lineId = lineThroughPoints(vertex.id, endpointId);
        if (lineId) registerOppositeRays(lineId);
      });
      const proposedAngle = {
        vertex: vertex.id,
        rays: [rayId(vertex.id, first.id), rayId(vertex.id, third.id)],
      };
      const equivalentAngle = state.facts.find((fact) => (
        fact.type === "angle" && GeometryCore.sameAngle(state.facts, fact, proposedAngle)
      ));
      const customAngleCount = state.facts.filter((fact) => (
        fact.type === "angle" && fact.id.startsWith("angle-custom-")
      )).length;
      const angleId = equivalentAngle ? equivalentAngle.id : `angle-custom-${customAngleCount}`;
      const angleLabel = equivalentAngle
        ? objects[equivalentAngle.id]
        : `∠${first.id}${vertex.id}${third.id}`;
      objects[angleId] = angleLabel;
      if (!equivalentAngle) {
        state.angleDefinitions.push({
          id: angleId,
          label: angleLabel,
          points: [first.id, vertex.id, third.id],
        });
        addFact({ type: "angle", id: angleId, ...proposedAngle });
      }
      registerAnglePosition(
        { id: angleId, ...proposedAngle },
        first.id,
        vertex.id,
        third.id,
      );
      state.toolPoints = [];
      render();
      el("selection-status").textContent = `${angleLabel}を指定しました`;
    } else {
      el("selection-status").textContent = `角を指定：${state.toolPoints.length}/3点`;
    }
  }
}

function addSelectable(svg, id, label, shape, hit, description = label) {
  const selectableAngle = isAngleObjectId(id);
  const selectable = (getSelectionMode() === "angle" && selectableAngle) || state.selected.includes(id);
  const group = svgElement("g", {
    class: `diagram-item${selectableAngle ? " selectable-angle" : " selectable-line"}${state.selected.includes(id) ? " selected" : ""}`,
    "data-object": id,
    tabindex: selectable ? "0" : "-1",
    ...(selectable
      ? {
        role: "button",
        "aria-label": `選択: ${description}`,
        "aria-pressed": String(state.selected.includes(id)),
      }
      : { "aria-hidden": "true" }),
  });
  if (shape) group.appendChild(shape);
  group.appendChild(svgElement("text", { x: hit.x + hit.width / 2, y: hit.y + hit.height / 2 + 5, class: "geo-label", "text-anchor": "middle", "pointer-events": "none" }, label));
  group.appendChild(svgElement("rect", { x: hit.x, y: hit.y, width: hit.width, height: hit.height, rx: 9, class: "hit-area" }));
  group.addEventListener("click", () => {
    if (!state.activeTool) selectObject(id);
  });
  group.addEventListener("keydown", (event) => {
    if (
      (getSelectionMode() !== "angle" || !selectableAngle)
      && !state.selected.includes(id)
    ) return;
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      selectObject(id);
    }
  });
  svg.appendChild(group);
}

function addAngleArc(svg, cx, cy, startDegrees, endDegrees, radius = 42, className = "angle-fill") {
  const toPoint = (degrees) => {
    const radians = degrees * Math.PI / 180;
    return {
      x: cx + Math.cos(radians) * radius,
      y: cy + Math.sin(radians) * radius,
    };
  };

  let delta = (endDegrees - startDegrees + 360) % 360;
  if (delta > 180) delta -= 360;
  const sweep = delta >= 0 ? 1 : 0;
  const start = toPoint(startDegrees);
  const end = toPoint(endDegrees);
  const path = svgElement("path", {
    d: `M ${cx} ${cy} L ${start.x} ${start.y} A ${radius} ${radius} 0 0 ${sweep} ${end.x} ${end.y} Z`,
    class: className,
  });
  return path;
}

function drawVertical(svg) {
  addLine(svg, 130, 180, 510, 180, "geo-line major", "line-cd");
  addLine(svg, 220, 320, 420, 40, "geo-line major", "line-ab");
  if (shouldShowAngles()) {
    if (missions[state.missionIndex].theorem === "supplementary") {
      addSelectable(svg, "angle-ac", "∠AOC", addAngleArc(svg, 320, 180, 0, 125, 45, "angle-fill target"), { x: 329, y: 188, width: 94, height: 54 });
      addSelectable(svg, "angle-cob", "∠COB", addAngleArc(svg, 320, 180, -55, 0, 45, "angle-fill"), { x: 336, y: 122, width: 96, height: 54 });
    } else {
      addSelectable(svg, "angle-ac", "∠AOC", addAngleArc(svg, 320, 180, 0, 125, 45, "angle-fill target"), { x: 329, y: 188, width: 94, height: 54 });
      addSelectable(svg, "angle-bd", "∠BOD", addAngleArc(svg, 320, 180, 180, 305, 45, "angle-fill"), { x: 300, y: 122, width: 96, height: 54 });
    }
  }
  addPoint(svg, 320, 180, "O", 0, 25, "O");
  addPoint(svg, 230, 306, "A", -16, 15, "A");
  addPoint(svg, 410, 54, "B", 15, -7, "B");
  addPoint(svg, 495, 180, "C", 13, 5, "C");
  addPoint(svg, 145, 180, "D", -12, 5, "D");
  addLabel(svg, 320, 30, "2直線が交わる", "geo-note");
}

function drawTriangle(svg) {
  const a = { x: 320, y: 55 };
  const b = { x: 160, y: 300 };
  const c = { x: 490, y: 300 };
  addLine(svg, a.x, a.y, b.x, b.y, "geo-line major", "line-ab");
  addLine(svg, b.x, b.y, c.x, c.y, "geo-line major", "line-bc");
  addLine(svg, c.x, c.y, a.x, a.y, "geo-line major", "line-ca");
  const selectedVertices = ["point-a", "point-b", "point-c"].every((id) => state.selected.includes(id));
  if (selectedVertices || state.theoremId === "isosceles") {
    if (selectedVertices) {
      addSelectable(svg, "angle-bac", "∠BAC", addAngleArc(svg, 320, 55, 56, 123, 38, "angle-fill target"), { x: 283, y: 77, width: 75, height: 49 });
    }
    addSelectable(svg, "angle-abc", "∠ABC", addAngleArc(svg, 160, 300, 303, 360, 38, "angle-fill"), { x: 174, y: 250, width: 70, height: 48 });
    addSelectable(svg, "angle-acb", "∠ACB", addAngleArc(svg, 490, 300, 180, 235, 38, "angle-fill"), { x: 421, y: 250, width: 70, height: 48 });
  }
  addPoint(svg, a.x, a.y, "A", 0, -14, "A");
  addPoint(svg, b.x, b.y, "B", -14, 17, "B");
  addPoint(svg, c.x, c.y, "C", 16, 17, "C");
  addLabel(svg, 320, 335, "三角形 ABC", "geo-note");
}

function drawParallel(svg) {
  addLine(svg, 95, 105, 545, 105, "geo-line parallel", "line-ab");
  addLine(svg, 95, 255, 545, 255, "geo-line parallel", "line-cd");
  addLine(svg, 320, 325, 320, 35, "geo-line major", "line-ef");
  if (shouldShowAngles()) {
    addSelectable(svg, "angle-bif", "∠BIF", addAngleArc(svg, 320, 105, 0, 90, 42, "angle-fill target"), { x: 342, y: 112, width: 86, height: 52 }, "上側の同位角 ∠BIF");
    if (state.theoremId === "alternate") {
      addSelectable(svg, "angle-cje", "∠CJE", addAngleArc(svg, 320, 255, 180, 270, 42, "angle-fill"), { x: 223, y: 195, width: 86, height: 52 }, "下側の錯角 ∠CJE");
    } else {
      addSelectable(svg, "angle-djf", "∠DJF", addAngleArc(svg, 320, 255, 0, 90, 42, "angle-fill"), { x: 342, y: 262, width: 86, height: 52 }, "下側の同位角 ∠DJF");
    }
  }

  addPoint(svg, 95, 105, "A", -13, -12, "A");
  addPoint(svg, 545, 105, "B", 14, -12, "B");
  addPoint(svg, 95, 255, "C", -13, 18, "C");
  addPoint(svg, 545, 255, "D", 14, 18, "D");
  addPoint(svg, 320, 35, "E", 14, -8, "E");
  addPoint(svg, 320, 325, "F", 14, 17, "F");
  addPoint(svg, 320, 105, "I", -13, -11, "I");
  addPoint(svg, 320, 255, "J", -13, 18, "J");
  addLabel(svg, 320, 84, "直線 AB", "geo-note");
  addLabel(svg, 320, 235, "直線 CD", "geo-note");
  addLabel(svg, 338, 183, "直線 EF", "geo-note", "start");
  addLine(svg, 273, 105, 291, 105, "parallel-mark");
  addLine(svg, 280, 255, 298, 255, "parallel-mark");
  addLabel(svg, 320, 30, "AB ∥ CD", "geo-note");
  addLabel(svg, 320, 345, "選択モードに従って直線と角を選ぼう", "geo-note");
}

function getParallelTarget() {
  const type = missions[state.missionIndex].type;
  if (type === "triangle") return { x: 320, y: 55, label: "P" };
  if (type === "vertical") return { x: 320, y: 180, label: "P" };
  return { x: 320, y: 105, label: "P" };
}

function svgPointFromEvent(event) {
  const svg = el("diagram");
  const rect = svg.getBoundingClientRect();
  const viewWidth = 640;
  const viewHeight = 360;
  return {
    x: ((event.clientX - rect.left) / rect.width) * viewWidth,
    y: ((event.clientY - rect.top) / rect.height) * viewHeight,
  };
}

function updateParallelLine(event) {
  if (!state.draggingAuxiliary) return;
  const point = svgPointFromEvent(event);
  const target = getParallelTarget();
  const snapped = Math.abs(point.y - target.y) <= 18
    && Math.abs(point.x - target.x) <= 130;

  if (snapped) {
    state.auxiliaryOffset = target.y;
    if (!state.auxiliarySnapped) {
      state.auxiliarySnapped = true;
      if (navigator.vibrate) navigator.vibrate(18);
    }
  } else {
    state.auxiliaryOffset = Math.max(50, Math.min(310, point.y));
    state.auxiliarySnapped = false;
  }
  renderDiagram();
  el("selection-status").textContent = state.auxiliarySnapped
    ? "Pを通る補助線にカチッと固定"
    : "補助線を移動中";
}

function drawDraggableParallelLine(svg) {
  const target = getParallelTarget();
  const y = state.auxiliaryOffset;

  addPoint(svg, target.x, target.y, target.label, 14, -12);

  const snapHalo = state.auxiliarySnapped
    ? svgElement("circle", { cx: target.x, cy: target.y, r: 20, class: "selection-halo" })
    : null;
  if (snapHalo) svg.appendChild(snapHalo);

  const line = svgElement("line", {
    x1: 110,
    y1: y,
    x2: 530,
    y2: y,
    class: `geo-line geo-dash auxiliary-line${state.auxiliarySnapped ? " snapped" : ""}`,
  });
  const handle = svgElement("circle", {
    cx: target.x,
    cy: y,
    r: 10,
    class: "auxiliary-handle",
  });
  const handleLabel = svgElement("text", {
    x: target.x,
    y: y - 16,
    class: "geo-note",
    "text-anchor": "middle",
  });
  handleLabel.textContent = "ドラッグ";

  svg.appendChild(line);
  svg.appendChild(handle);
  svg.appendChild(handleLabel);
  addLabel(svg, 520, y - 10, "補助線 AP ∥ BC", "geo-note", "end");

  const startDrag = (event) => {
    event.preventDefault();
    state.draggingAuxiliary = true;
    svg.setPointerCapture?.(event.pointerId);
  };
  const stopDrag = () => {
    state.draggingAuxiliary = false;
  };

  line.addEventListener("pointerdown", startDrag);
  handle.addEventListener("pointerdown", startDrag);
}

function svgCoordinates(event) {
  const svg = el("diagram");
  const rect = svg.getBoundingClientRect();
  return {
    x: ((event.clientX - rect.left) / rect.width) * 640,
    y: ((event.clientY - rect.top) / rect.height) * 360,
  };
}

function projectPointToSegment(point, first, second) {
  const dx = second.x - first.x;
  const dy = second.y - first.y;
  const lengthSquared = dx * dx + dy * dy;
  if (lengthSquared === 0) return first;
  const t = ((point.x - first.x) * dx + (point.y - first.y) * dy) / lengthSquared;
  return { x: first.x + t * dx, y: first.y + t * dy };
}

function getNextPointLabel() {
  const used = new Set(state.constructionPoints.map((point) => point.id));
  state.constructionLines.forEach((line) => {
    used.add(line.first.id);
    used.add(line.second.id);
  });
  const candidate = "PQRSTUVWXYZ";
  for (const label of candidate) {
    if (!used.has(label) && !pointCoordinates(label)) return label;
  }
  let suffix = 1;
  while (used.has(`P${suffix}`)) suffix += 1;
  return `P${suffix}`;
}

function createPointOnLine(through, ux, uy) {
  const minDistance = 28;
  const maxDistance = 85;
  const candidates = [1, -1].map((direction) => {
    let distance = maxDistance;
    const dx = ux * direction;
    const dy = uy * direction;
    if (dx > 0) distance = Math.min(distance, (620 - through.x) / dx);
    if (dx < 0) distance = Math.min(distance, (20 - through.x) / dx);
    if (dy > 0) distance = Math.min(distance, (340 - through.y) / dy);
    if (dy < 0) distance = Math.min(distance, (20 - through.y) / dy);
    return {
      x: through.x + dx * Math.max(0, distance),
      y: through.y + dy * Math.max(0, distance),
      distance,
    };
  });
  const candidate = candidates.find((point) => point.distance >= minDistance)
    || candidates.sort((first, second) => second.distance - first.distance)[0];
  return { x: candidate.x, y: candidate.y };
}

function clipInfiniteLine(first, second) {
  const dx = second.x - first.x;
  const dy = second.y - first.y;
  const intersections = [];
  const addIfInBounds = (x, y) => {
    if (x >= -0.01 && x <= 640.01 && y >= -0.01 && y <= 360.01) {
      if (!intersections.some((point) => Math.hypot(point.x - x, point.y - y) < 0.01)) {
        intersections.push({ x, y });
      }
    }
  };
  if (Math.abs(dx) > 0.0001) {
    addIfInBounds(0, first.y - first.x * dy / dx);
    addIfInBounds(640, first.y + (640 - first.x) * dy / dx);
  }
  if (Math.abs(dy) > 0.0001) {
    addIfInBounds(first.x - first.y * dx / dy, 0);
    addIfInBounds(first.x + (360 - first.y) * dx / dy, 360);
  }
  return intersections.length >= 2 ? intersections.slice(0, 2) : null;
}

function addConstructionPoint(point, label) {
  const used = new Set(state.constructionPoints.map((item) => item.id));
  state.constructionLines.forEach((line) => {
    used.add(line.first.id);
    used.add(line.second.id);
  });
  let id = label;
  let suffix = 1;
  while (used.has(id) || pointCoordinates(id)) {
    id = `${label}${suffix}`;
    suffix += 1;
  }
  state.constructionPoints.push({ id, label: id, x: point.x, y: point.y });
  objects[id] = `点${id}`;
  addFact({ type: "point", id, x: point.x, y: point.y });
  return id;
}

function infiniteLineIntersection(firstA, firstB, secondA, secondB) {
  const rX = firstB.x - firstA.x;
  const rY = firstB.y - firstA.y;
  const sX = secondB.x - secondA.x;
  const sY = secondB.y - secondA.y;
  const denominator = rX * sY - rY * sX;
  if (Math.abs(denominator) < 0.0001) return null;
  const qPx = secondA.x - firstA.x;
  const qPy = secondA.y - firstA.y;
  const t = (qPx * sY - qPy * sX) / denominator;
  return { x: firstA.x + t * rX, y: firstA.y + t * rY };
}

function getFixedSegments() {
  const missionType = missions[state.missionIndex].type;
  if (missionType === "vertical") {
    return [
      { id: "line-ab", first: { x: 230, y: 306 }, second: { x: 410, y: 54 } },
      { id: "line-cd", first: { x: 495, y: 180 }, second: { x: 145, y: 180 } },
    ];
  }
  if (missionType === "triangle") {
    return [
      { id: "line-ab", first: { x: 320, y: 55 }, second: { x: 160, y: 300 } },
      { id: "line-bc", first: { x: 160, y: 300 }, second: { x: 490, y: 300 } },
      { id: "line-ca", first: { x: 490, y: 300 }, second: { x: 320, y: 55 } },
    ];
  }
  return [
    { id: "line-ab", first: { x: 95, y: 105 }, second: { x: 545, y: 105 } },
    { id: "line-cd", first: { x: 95, y: 255 }, second: { x: 545, y: 255 } },
    { id: "line-ef", first: { x: 320, y: 35 }, second: { x: 320, y: 325 } },
  ];
}

function geometryForLine(lineId) {
  return getFixedSegments().find((line) => line.id === lineId)
    || state.constructionLines.find((line) => line.id === lineId)
    || null;
}

function canonicalLineDirection(lineId) {
  const line = geometryForLine(lineId);
  if (!line) return null;
  let dx = line.second.x - line.first.x;
  let dy = line.second.y - line.first.y;
  const length = Math.hypot(dx, dy);
  if (length === 0) return null;
  if (dx < -0.0001 || (Math.abs(dx) <= 0.0001 && dy < 0)) {
    dx *= -1;
    dy *= -1;
  }
  return { x: dx / length, y: dy / length };
}

function registerTransversalFacts() {
  const parallelFacts = state.facts.filter((fact) => fact.type === "parallel");
  const lineFacts = state.facts.filter((fact) => fact.type === "line");
  const knownPointIds = new Set();
  state.facts.forEach((fact) => {
    if (fact.type === "point" || fact.type === "point-on-line" || fact.type === "intersection") {
      knownPointIds.add(fact.type === "point" ? fact.id : fact.point);
    }
    if (fact.type === "angle") knownPointIds.add(fact.vertex);
  });

  const ensureIntersection = (firstLine, secondLine, coordinates) => {
    const pointId = [...knownPointIds].find((id) => {
      const point = pointCoordinates(id);
      return point && Math.hypot(point.x - coordinates.x, point.y - coordinates.y) < 0.1;
    }) || `intersection-${[firstLine, secondLine].sort().join("-")}`;
    addFact({ type: "intersection", point: pointId, lines: [firstLine, secondLine] });
    addFact({ type: "point-on-line", point: pointId, line: firstLine });
    addFact({ type: "point-on-line", point: pointId, line: secondLine });
    return pointId;
  };

  parallelFacts.forEach((parallelFact) => {
    lineFacts.forEach((lineFact) => {
      if (parallelFact.lines.includes(lineFact.id)) return;
      const transversalGeometry = geometryForLine(lineFact.id);
      if (!transversalGeometry) return;
      const crossesBoth = parallelFact.lines.every((parallelLine) => {
        const parallelGeometry = geometryForLine(parallelLine);
        if (!parallelGeometry) return false;
        const intersection = infiniteLineIntersection(
          parallelGeometry.first,
          parallelGeometry.second,
          transversalGeometry.first,
          transversalGeometry.second,
        );
        if (!intersection) return false;
        ensureIntersection(parallelLine, lineFact.id, intersection);
        return true;
      });
      if (crossesBoth) {
        addFact({
          type: "transversal",
          line: lineFact.id,
          parallelLines: parallelFact.lines,
        });
      }
    });
  });
}

function registerAnglePosition(angle, firstPointId, vertexId, thirdPointId) {
  const firstLine = lineThroughPoints(vertexId, firstPointId);
  const thirdLine = lineThroughPoints(vertexId, thirdPointId);
  if (!firstLine || !thirdLine || firstLine === thirdLine) return;

  const parallelFact = state.facts.find((fact) => (
    fact.type === "parallel"
    && fact.lines.includes(firstLine) !== fact.lines.includes(thirdLine)
  ));
  if (!parallelFact) return;

  const parallelLine = parallelFact.lines.includes(firstLine) ? firstLine : thirdLine;
  const transversal = firstLine === parallelLine ? thirdLine : firstLine;
  registerTransversalFacts();
  const intersectionExists = state.facts.some((fact) => (
    fact.type === "intersection"
    && fact.point === vertexId
    && fact.lines
    && fact.lines.length === 2
    && fact.lines.includes(parallelLine)
    && fact.lines.includes(transversal)
  ));
  if (!intersectionExists) return;

  if (!state.facts.some((fact) => (
    fact.type === "transversal"
    && fact.line === transversal
    && fact.parallelLines.length === 2
    && fact.parallelLines.every((lineId) => parallelFact.lines.includes(lineId))
  ))) return;
  const otherParallelLine = parallelFact.lines.find((lineId) => lineId !== parallelLine);
  const otherParallelGeometry = geometryForLine(otherParallelLine);
  const transversalGeometry = geometryForLine(transversal);
  if (!otherParallelGeometry || !transversalGeometry) return;
  const otherIntersection = infiniteLineIntersection(
    otherParallelGeometry.first,
    otherParallelGeometry.second,
    transversalGeometry.first,
    transversalGeometry.second,
  );
  const vertex = pointCoordinates(vertexId);
  const firstPoint = pointCoordinates(firstPointId);
  const thirdPoint = pointCoordinates(thirdPointId);
  const parallelPoint = firstLine === parallelLine ? firstPoint : thirdPoint;
  const transversalPoint = firstLine === transversal ? firstPoint : thirdPoint;
  const parallelDirection = canonicalLineDirection(parallelLine);
  const transversalDirection = canonicalLineDirection(transversal);
  if (!otherIntersection || !vertex || !parallelPoint || !transversalPoint || !parallelDirection || !transversalDirection) return;

  const signAlong = (point, direction) => (
    (point.x - vertex.x) * direction.x + (point.y - vertex.y) * direction.y >= 0 ? 1 : -1
  );
  const parallelSign = signAlong(parallelPoint, parallelDirection);
  const transversalSign = signAlong(transversalPoint, transversalDirection);
  const towardOtherIntersection = (
    (transversalPoint.x - vertex.x) * (otherIntersection.x - vertex.x)
    + (transversalPoint.y - vertex.y) * (otherIntersection.y - vertex.y)
  ) > 0;
  const parallelRay = {
    x: parallelPoint.x - vertex.x,
    y: parallelPoint.y - vertex.y,
  };
  const cross = transversalDirection.x * parallelRay.y - transversalDirection.y * parallelRay.x;

  addFact({
    type: "angle-position",
    angle: angle.id,
    parallelLines: parallelFact.lines,
    parallelLine,
    transversal,
    intersection: vertexId,
    sector: `${parallelSign}:${transversalSign}`,
    interior: towardOtherIntersection,
    transversalSide: cross >= 0 ? "right" : "left",
  });
}

function coordinatesForIntersection(fact) {
  const namedPoint = pointCoordinates(fact.point);
  if (namedPoint) return namedPoint;
  if (!Array.isArray(fact.lines) || fact.lines.length !== 2) return null;
  const firstLine = geometryForLine(fact.lines[0]);
  const secondLine = geometryForLine(fact.lines[1]);
  if (!firstLine || !secondLine) return null;
  return infiniteLineIntersection(firstLine.first, firstLine.second, secondLine.first, secondLine.second);
}

function registerSamePointAliases(pointId, coordinates) {
  state.facts
    .filter((fact) => (
      fact.type === "intersection"
      && fact.point !== pointId
      && Array.isArray(fact.lines)
      && fact.lines.length === 2
    ))
    .forEach((fact) => {
      const existing = coordinatesForIntersection(fact);
      if (existing && Math.hypot(existing.x - coordinates.x, existing.y - coordinates.y) < 0.01) {
        addFact({ type: "same-point", points: [pointId, fact.point] });
        state.facts
          .filter((item) => item.type === "point-on-line" && item.point === pointId)
          .forEach((incidence) => {
            state.facts
              .filter((item) => item.type === "point-on-line" && item.line === incidence.line)
              .filter((item) => item.point !== pointId && item.point !== fact.point)
              .forEach((endpoint) => {
                addFact({
                  type: "same-rays",
                  rays: [rayId(pointId, endpoint.point), rayId(fact.point, endpoint.point)],
                });
              });
          });
      }
    });
}

function lineCircleIntersections(line, circle) {
  const dx = line.second.x - line.first.x;
  const dy = line.second.y - line.first.y;
  const lengthSquared = dx * dx + dy * dy;
  if (lengthSquared === 0) return [];
  const ux = dx / Math.sqrt(lengthSquared);
  const uy = dy / Math.sqrt(lengthSquared);
  const cx = circle.center.x;
  const cy = circle.center.y;
  const fx = line.first.x - cx;
  const fy = line.first.y - cy;
  const c = fx * fx + fy * fy - circle.radius * circle.radius;
  const b = 2 * (fx * ux + fy * uy);
  const discriminant = b * b - 4 * c;
  if (discriminant < 0) return [];
  const roots = [(-b - Math.sqrt(discriminant)) / 2, (-b + Math.sqrt(discriminant)) / 2];
  return roots.map((distance) => ({
    x: line.first.x + ux * distance,
    y: line.first.y + uy * distance,
  }));
}

function handleBoardConstruction(event) {
  const point = svgCoordinates(event);
  if (!["point-line", "point-circle", "intersection"].includes(state.activeTool)) return;

  if (state.activeTool === "point-line") {
    const segments = [...getFixedSegments(), ...state.constructionLines];

    let nearest = null;
    let nearestLineId = null;
    let nearestDistance = Infinity;
    segments.forEach((segment) => {
      const visibleLine = clipInfiniteLine(segment.first, segment.second);
      if (!visibleLine) return;
      const projected = projectPointToSegment(point, visibleLine[0], visibleLine[1]);
      const distance = Math.hypot(projected.x - point.x, projected.y - point.y);
      if (distance < nearestDistance) {
        nearest = projected;
        nearestLineId = segment.id;
        nearestDistance = distance;
      }
    });

    if (nearest && nearestDistance < 22) {
      const label = getNextPointLabel();
      const pointId = addConstructionPoint(nearest, label);
      addFact({ type: "point-on-line", point: pointId, line: nearestLineId });
      registerOppositeRays(nearestLineId);
      el("selection-status").textContent = `${label}を線上にとりました`;
      render();
    } else {
      el("selection-status").textContent = "線の近くをクリックしてください";
    }
  }

  if (state.activeTool === "point-circle" && state.constructionCircles.length > 0) {
    const circle = state.constructionCircles[state.constructionCircles.length - 1];
    const dx = point.x - circle.center.x;
    const dy = point.y - circle.center.y;
    const distance = Math.hypot(dx, dy);
    if (distance > 1) {
      const ratio = circle.radius / distance;
      const onCircle = {
        x: circle.center.x + dx * ratio,
        y: circle.center.y + dy * ratio,
      };
      const label = getNextPointLabel();
      const pointId = addConstructionPoint(onCircle, label);
      addFact({ type: "point-on-circle", point: pointId, circle: circle.id });
      el("selection-status").textContent = `${label}を円周上にとりました`;
      render();
    }
  }

  if (state.activeTool === "intersection") {
    const candidates = [];
    const fixedSegments = getFixedSegments();
    const constructionLines = state.constructionLines;

    for (let i = 0; i < fixedSegments.length; i += 1) {
      for (let j = i + 1; j < fixedSegments.length; j += 1) {
        const candidate = infiniteLineIntersection(
          fixedSegments[i].first,
          fixedSegments[i].second,
          fixedSegments[j].first,
          fixedSegments[j].second,
        );
        if (candidate) candidates.push({
          point: candidate,
          lines: [fixedSegments[i].id, fixedSegments[j].id],
        });
      }
    }

    constructionLines.forEach((line) => {
      fixedSegments.forEach((fixed) => {
        const candidate = infiniteLineIntersection(
          line.first,
          line.second,
          fixed.first,
          fixed.second,
        );
        if (candidate) candidates.push({ point: candidate, lines: [line.id, fixed.id] });
      });

      state.constructionCircles.forEach((circle) => {
        lineCircleIntersections(line, circle).forEach((candidate) => {
          candidates.push({ point: candidate, lines: [line.id], circle: circle.id });
        });
      });
    });

    for (let i = 0; i < constructionLines.length; i += 1) {
      for (let j = i + 1; j < constructionLines.length; j += 1) {
        const candidate = infiniteLineIntersection(
          constructionLines[i].first,
          constructionLines[i].second,
          constructionLines[j].first,
          constructionLines[j].second,
        );
        if (candidate) candidates.push({
          point: candidate,
          lines: [constructionLines[i].id, constructionLines[j].id],
        });
      }
    }

    let nearest = null;
    let nearestDistance = Infinity;
    candidates.forEach((candidate) => {
      const distance = Math.hypot(candidate.point.x - point.x, candidate.point.y - point.y);
      if (distance < nearestDistance) {
        nearest = candidate;
        nearestDistance = distance;
      }
    });

    if (nearest && nearestDistance < 24) {
      const labelInput = document.getElementById("intersection-label");
      const label = (labelInput?.value || "P").trim().slice(0, 3).toUpperCase() || "P";
      const pointId = addConstructionPoint(nearest.point, label);
      if (nearest.lines.length === 2) {
        addFact({ type: "intersection", point: pointId, lines: nearest.lines });
        nearest.lines.forEach((lineId) => addFact({ type: "point-on-line", point: pointId, line: lineId }));
        nearest.lines.forEach((lineId) => registerOppositeRays(lineId));
        registerSamePointAliases(pointId, nearest.point);
        registerTransversalFacts();
      } else {
        addFact({ type: "intersection", point: pointId, lines: nearest.lines, circle: nearest.circle });
        addFact({ type: "point-on-line", point: pointId, line: nearest.lines[0] });
        addFact({ type: "point-on-circle", point: pointId, circle: nearest.circle });
        nearest.lines.forEach((lineId) => registerOppositeRays(lineId));
      }
      el("selection-status").textContent = `交点 ${pointId} に名前を付けました`;
      render();
    } else {
      el("selection-status").textContent = "交点の近くをクリックしてください";
    }
  }
}

function drawCustomAngles(svg) {
  if (!shouldShowAngles()) return;
  state.angleDefinitions.forEach((angle) => {
    const [firstId, vertexId, thirdId] = angle.points;
    const first = pointCoordinates(firstId);
    const vertex = pointCoordinates(vertexId);
    const third = pointCoordinates(thirdId);
    if (!first || !vertex || !third) return;

    const start = Math.atan2(first.y - vertex.y, first.x - vertex.x) * 180 / Math.PI;
    const end = Math.atan2(third.y - vertex.y, third.x - vertex.x) * 180 / Math.PI;
    const shape = addAngleArc(svg, vertex.x, vertex.y, start, end, 34, "angle-fill");
    addSelectable(
      svg,
      angle.id,
      angle.label,
      shape,
      { x: vertex.x - 38, y: vertex.y - 25, width: 76, height: 50 },
      angle.label,
    );
  });
}

function renderDiagram() {
  const svg = el("diagram");
  svg.replaceChildren();
  svg.classList.toggle("construction-active", Boolean(state.activeTool));
  ["point", "line", "angle", "none"].forEach((mode) => {
    svg.classList.toggle(`selection-mode-${mode}`, (getSelectionMode() || "none") === mode);
  });
  const usesJsxGraph = Boolean(window.JXG);
  const type = missions[state.missionIndex].type;
  if (type === "vertical") drawVertical(svg);
  if (type === "triangle") drawTriangle(svg);
  if (type === "parallel") drawParallel(svg);

  if (state.auxiliaryAction === "parallel-bc") {
    drawDraggableParallelLine(svg);
  } else if (state.auxiliaryAction === "equal-ad") {
    addLine(svg, 320, 55, 410, 300, "geo-line geo-dash");
    addLabel(svg, 420, 300, "AP = AD", "geo-note");
  } else if (state.auxiliaryAction === "perpendicular") {
    addLine(svg, 320, 55, 320, 300, "geo-line geo-dash");
    addLabel(svg, 332, 305, "垂線", "geo-note");
  }

  state.constructionLines.forEach((line) => {
    const clipped = clipInfiniteLine(line.first, line.second);
    if (!usesJsxGraph && clipped) {
      addLine(svg, clipped[0].x, clipped[0].y, clipped[1].x, clipped[1].y, "geo-line geo-dash", line.id);
    } else if (clipped) {
      addLineHitArea(svg, clipped[0].x, clipped[0].y, clipped[1].x, clipped[1].y, line.id);
    }
    if (line.id) {
      const labelPosition = clipped
        ? {
          x: (clipped[0].x + clipped[1].x) / 2,
          y: (clipped[0].y + clipped[1].y) / 2,
        }
        : {
          x: (line.first.x + line.second.x) / 2,
          y: (line.first.y + line.second.y) / 2,
        };
      addSelectable(
        svg,
        line.id,
        line.label || "補助線",
        null,
        { x: labelPosition.x - 42, y: labelPosition.y - 14, width: 84, height: 28 },
        `補助線 ${line.label || ""}`,
      );
    }
  });

  if (!usesJsxGraph) {
    state.constructionCircles.forEach((circle) => {
      svg.appendChild(svgElement("circle", {
        cx: circle.center.x,
        cy: circle.center.y,
        r: circle.radius,
        class: "construction-circle",
      }));
    });
  }

  state.constructionPoints.forEach((point) => {
    addPoint(svg, point.x, point.y, point.label, 12, -10, point.id, usesJsxGraph);
  });

  drawCustomAngles(svg);

  svg.removeEventListener("click", handleBoardConstruction);
  svg.addEventListener("click", handleBoardConstruction);
  if (usesJsxGraph) renderJsxGraphConstructions();
  el("construction-engine-note").textContent = usesJsxGraph
    ? "作図: JSXGraph"
    : "JSXGraph未読み込み・内蔵描画で表示";
}

function renderJsxGraphConstructions() {
  if (!constructionBoard) {
    constructionBoard = window.JXG.JSXGraph.initBoard("construction-board", {
      boundingbox: [0, 360, 640, 0],
      axis: false,
      showCopyright: false,
      showNavigation: false,
      showInfobox: false,
      keepaspectratio: true,
      pan: { enabled: false },
      zoom: { enabled: false },
      keyboard: { enabled: false },
    });
  }

  constructionBoard.suspendUpdate();
  try {
    jsxConstructionObjects.slice().reverse().forEach((object) => {
      constructionBoard.removeObject(object);
    });
    jsxConstructionObjects = [];

    const addHiddenPoint = (point) => {
      const object = constructionBoard.create("point", [point.x, 360 - point.y], {
        name: "",
        withLabel: false,
        visible: false,
        fixed: true,
        size: 0,
        strokeOpacity: 0,
        fillOpacity: 0,
        showInfobox: false,
      });
      jsxConstructionObjects.push(object);
      return object;
    };

    state.constructionLines.forEach((line) => {
      const first = addHiddenPoint(line.first);
      const second = addHiddenPoint(line.second);
      const selected = getHighlightedLineIds().has(line.id);
      jsxConstructionObjects.push(constructionBoard.create("line", [first, second], {
        straightFirst: true,
        straightLast: true,
        strokeColor: selected ? "#68edb2" : "#ffe178",
        strokeWidth: selected ? 4.5 : 3,
        dash: 2,
        fixed: true,
        highlight: false,
        withLabel: false,
        showInfobox: false,
      }));
    });

    state.constructionCircles.forEach((circle) => {
      const center = addHiddenPoint(circle.center);
      const edge = addHiddenPoint({
        x: circle.center.x + circle.radius,
        y: circle.center.y,
      });
      jsxConstructionObjects.push(constructionBoard.create("circle", [center, edge], {
        strokeColor: "#9d7cff",
        strokeWidth: 2,
        dash: 2,
        fillColor: "#9d7cff",
        fillOpacity: 0.035,
        fixed: true,
        highlight: false,
        withLabel: false,
        showInfobox: false,
      }));
    });

    state.constructionPoints.forEach((point) => {
      const selected = state.selected.includes(`point-${point.id.toLowerCase()}`)
        || state.selected.includes(point.id);
      jsxConstructionObjects.push(constructionBoard.create("point", [point.x, 360 - point.y], {
        name: "",
        withLabel: false,
        size: selected ? 6 : 4,
        face: "o",
        strokeColor: selected ? "#68edb2" : "#bdf1ff",
        strokeWidth: selected ? 4 : 2.5,
        fillColor: selected ? "#68edb2" : "#07111e",
        fixed: true,
        highlight: false,
        showInfobox: false,
      }));
    });
  } finally {
    constructionBoard.unsuspendUpdate();
  }
}

function renderTheorems() {
  const container = el("theorem-cards");
  container.replaceChildren();
  theoremCatalog.forEach((theorem, index) => {
    const button = document.createElement("button");
    button.type = "button";
    const verified = theorem.id === state.theoremId && Boolean(evaluateApplication()?.valid);
    button.className = `theorem-card${state.theoremId === theorem.id ? " selected" : ""}${verified ? " verified" : ""}`;
    button.dataset.theorem = theorem.id;
    button.setAttribute("aria-pressed", String(state.theoremId === theorem.id));
    button.innerHTML = `<span class="card-index">${String(index + 1).padStart(2, "0")}</span><strong></strong><small></small>`;
    button.querySelector("strong").textContent = theorem.name;
    button.querySelector("small").textContent = theorem.formula;
    button.addEventListener("click", () => {
      state.panelMode = "proof";
      state.activeTool = null;
      state.toolPoints = [];
      state.theoremId = theorem.id;
      state.selected = [];
      render();
    });
    container.appendChild(button);
  });
}

function renderLog() {
  const log = el("proof-log");
  log.replaceChildren();
  if (state.log.length === 0) {
    const empty = document.createElement("div");
    empty.className = "log-empty";
    empty.textContent = "定理を適用すると、ここに証明が追加されます";
    log.appendChild(empty);
  } else {
    state.log.forEach((entry, index) => {
      const row = document.createElement("div");
      row.className = "proof-step";
      const number = document.createElement("span");
      number.className = "proof-step-index";
      number.textContent = String(index + 1).padStart(2, "0");
      const result = document.createElement("strong");
      result.textContent = entry.conclusion;
      const reason = document.createElement("span");
      reason.className = "proof-step-reason";
      reason.textContent = entry.reason;
      row.append(number, result, reason);
      log.appendChild(row);
    });
  }
  log.scrollTop = log.scrollHeight;
  el("step-count").textContent = String(state.log.length);
  el("undo-btn").disabled = state.log.length === 0;
}

function evaluateApplication() {
  if (!state.theoremId) return null;
  if (getCurrentSelectionStep()) {
    return { valid: false, reason: "選択手順を完了してください。" };
  }
  const angleIds = state.selected.filter(isAngleObjectId);
  const evaluation = GeometryCore.applyTheorem(state.theoremId, angleIds, state.facts);
  if (
    evaluation.valid
    && ["corresponding", "alternate"].includes(state.theoremId)
    && !anglePairMatchesSelectionContext(
      angleIds,
      state.selected.filter(isLineObjectId),
    )
  ) {
    return { valid: false, reason: "選んだ角は、選択した直線と横切る直線からできる角ではありません。" };
  }
  return evaluation;
}

function formatFact(fact) {
  const angleName = (id) => objects[id] || `∠${id}`;
  if (fact.type === "equal-angles") {
    return `${angleName(fact.angles[0])} = ${angleName(fact.angles[1])}`;
  }
  if (fact.type === "angle-sum") {
    return `${fact.angles.map(angleName).join(" + ")} = ${fact.total}°`;
  }
  return GeometryCore.factKey(fact);
}

function formatPremises(premises) {
  const parts = premises
    .filter((fact) => fact.type === "angle")
    .map((fact) => objects[fact.id] || `∠${fact.id}`)
    .join("・");
  const position = premises.find((fact) => fact.type === "angle-position");
  if (!position) return parts;
  const lineName = lineDisplayName;
  const parallelNames = position.parallelLines.map(lineName).join(" ∥ ");
  return [parts, parallelNames, `横断線 ${lineName(position.transversal)}`].filter(Boolean).join("、");
}

function render() {
  const mission = missions[state.missionIndex];
  const selection = getCurrentSelectionStep();
  const modeNames = { point: "点選択", line: "直線選択", angle: "角選択" };
  const isProofMode = state.panelMode === "proof";
  el("proof-mode").hidden = !isProofMode;
  el("construction-mode").hidden = isProofMode;
  document.querySelectorAll(".workspace-tab").forEach((tab) => {
    const selected = tab.dataset.panelMode === state.panelMode;
    tab.classList.toggle("selected", selected);
    tab.setAttribute("aria-selected", String(selected));
  });
  el("mission-title").textContent = mission.title;
  el("mission-subtitle").textContent = mission.subtitle;
  el("difficulty").textContent = mission.difficulty;
  el("goal-text").textContent = mission.goal;
  el("level-label").textContent = `MISSION ${state.missionIndex + 1} / ${missions.length}`;
  el("progress-bar").style.width = `${((state.missionIndex + 1) / missions.length) * 100}%`;
  el("hint-count").textContent = String(state.hints);
  el("selected-name").textContent = !isProofMode
    ? state.activeTool ? constructionToolPrompt(state.activeTool).split("：")[0] : "作図ツールを選択"
    : state.theoremId
    ? theoremCatalog.find((item) => item.id === state.theoremId)?.name || "定理を選択"
    : "定理を選択";
  if (!isProofMode) {
    if (!state.activeTool) el("selection-status").textContent = "作図ツールを選んでください。";
  } else if (!state.activeTool) {
    if (!state.theoremId) {
      el("selection-status").textContent = "定理カードを選択してください。";
    } else if (selection) {
      el("selection-status").textContent = `${selection.step.prompt}（${selection.selected.length}/${selection.step.count}）`;
    } else {
      const evaluation = evaluateApplication();
      el("selection-status").textContent = evaluation.valid
        ? "必要な要素がそろいました。定理を適用できます。"
        : evaluation.reason;
    }
  }
  const selectionMode = getSelectionMode();
  el("selection-mode-label").textContent = !isProofMode
    ? "作図モード"
    : state.activeTool
    ? "作図モード"
    : selectionMode ? `${modeNames[selectionMode]}モード` : state.theoremId ? "選択完了" : "選択モード";
  el("diagram-instruction").textContent = !isProofMode
    ? state.activeTool ? constructionToolPrompt(state.activeTool) : "作図モード"
    : state.activeTool
    ? ""
    : selection
    ? `${modeNames[selection.step.mode]} ${selection.selected.length} / ${selection.step.count}`
    : state.theoremId ? "選択完了" : "";
  const chips = el("selection-chips");
  chips.replaceChildren();
  el("undo-selection").disabled = state.selected.length === 0;
  if (state.selected.length === 0) {
    const empty = document.createElement("span");
    empty.className = "empty-selection";
    empty.textContent = "まだ選択されていません";
    chips.appendChild(empty);
  } else {
    state.selected.forEach((id) => {
      const chip = document.createElement("span");
      chip.className = "selection-chip";
      chip.textContent = selectionObjectLabel(id);
      chips.appendChild(chip);
    });
  }
  const evaluation = evaluateApplication();
  const ready = Boolean(evaluation && evaluation.valid);
  el("apply-btn").disabled = !ready;
  el("apply-btn").textContent = ready ? "定理を適用する" : state.theoremId ? "選択条件を確認してください" : "定理を選択してください";
  renderTheorems();
  document.querySelectorAll(".construction-tool").forEach((card) => {
    card.classList.toggle("selected", card.dataset.tool === state.activeTool);
  });
  renderDiagram();
  renderLog();
}

function selectObject(id) {
  if (!state.theoremId) {
    el("selection-status").textContent = "先に定理カードを選んでください";
    return;
  }
  const selectedIndex = state.selected.indexOf(id);
  if (selectedIndex >= 0) {
    state.selected = state.selected.slice(0, selectedIndex);
    render();
    return;
  }
  const selection = getCurrentSelectionStep();
  if (!selection || state.activeTool) return;

  const isExpectedType = selection.step.mode === "line"
    ? isLineObjectId(id)
    : selection.step.mode === "angle"
      ? isAngleObjectId(id)
      : id.startsWith("point-") && Boolean(pointCoordinates(id.slice("point-".length).toUpperCase()));
  if (!isExpectedType) {
    el("selection-status").textContent = `今は${{ point: "点", line: "直線", angle: "角" }[selection.step.mode]}を選択してください。`;
    return;
  }

  state.selected.push(id);
  const currentStepSelection = state.selected.slice(selection.startIndex);
  if (currentStepSelection.length === selection.step.count) {
    const validation = validateCompletedSelectionStep(
      state.theoremId,
      selection.step,
      currentStepSelection,
      state.selected.slice(0, selection.startIndex),
    );
    if (!validation.valid) {
      state.selected.pop();
      render();
      el("selection-status").textContent = validation.reason;
      return;
    }
  }

  render();
}

function applyTheorem() {
  const evaluation = evaluateApplication();
  if (!evaluation || !evaluation.valid) return;
  const theorem = theoremCatalog.find((item) => item.id === state.theoremId);
  if (!GeometryCore.addFact(state.facts, evaluation.conclusion)) {
    el("selection-status").textContent = "この結論はすでに証明ログにあります。";
    return;
  }
  state.log.push({
    conclusion: formatFact(evaluation.conclusion),
    conclusionFact: evaluation.conclusion,
    reason: `${theorem.name}${formatPremises(evaluation.premises) ? `（${formatPremises(evaluation.premises)}より）` : ""}`,
  });
  state.selected = [];
  el("hint-box").hidden = true;
  const completed = GeometryCore.hasFact(state.facts, missions[state.missionIndex].goalFact);
  if (completed) el("success-result").textContent = formatFact(missions[state.missionIndex].goalFact);
  render();
  el("success-modal").hidden = !completed;
  if (completed) el("next-btn").focus();
}

function undo() {
  if (state.log.length === 0) return;
  const entry = state.log.pop();
  GeometryCore.removeFact(state.facts, entry.conclusionFact);
  state.selected = [];
  el("success-modal").hidden = true;
  render();
}

function changeMission(index) {
  state.missionIndex = (index + missions.length) % missions.length;
  state.panelMode = "proof";
  state.theoremId = null;
  state.selected = [];
  state.log = [];
  state.auxiliaryAction = null;
  state.auxiliaryOffset = 210;
  state.auxiliarySnapped = false;
  state.activeTool = null;
  state.toolPoints = [];
  state.constructionPoints = [];
  state.constructionLines = [];
  state.constructionCircles = [];
  state.angleDefinitions = [];
  state.facts = missions[state.missionIndex].facts.map((fact) => JSON.parse(JSON.stringify(fact)));
  registerRayRelationsForMission();
  el("hint-box").hidden = true;
  el("success-modal").hidden = true;
  render();
}

function showHint() {
  const hint = missions[state.missionIndex].hint;
  if (state.hints > 0) {
    state.hints -= 1;
    el("hint-box").textContent = hint;
  } else {
    el("hint-box").textContent = `ヒントは使い切りました。${hint}`;
  }
  el("hint-box").hidden = false;
  el("hint-count").textContent = String(state.hints);
}

el("apply-btn").addEventListener("click", applyTheorem);
el("undo-btn").addEventListener("click", undo);
el("hint-btn").addEventListener("click", showHint);
el("clear-selection").addEventListener("click", () => {
  state.selected = [];
  render();
});
el("undo-selection").addEventListener("click", () => {
  state.selected.pop();
  render();
});
el("next-mission-btn").addEventListener("click", () => changeMission(state.missionIndex + 1));
el("next-btn").addEventListener("click", () => changeMission(state.missionIndex + 1));
document.querySelectorAll(".workspace-tab").forEach((tab) => {
  tab.addEventListener("click", () => {
    state.panelMode = tab.dataset.panelMode;
    state.activeTool = null;
    state.toolPoints = [];
    state.selected = [];
    render();
  });
});
window.addEventListener("pointermove", updateParallelLine);
window.addEventListener("pointerup", () => {
  state.draggingAuxiliary = false;
});
window.addEventListener("pointercancel", () => {
  state.draggingAuxiliary = false;
});
document.querySelectorAll(".construction-tool").forEach((card) => {
  card.addEventListener("click", () => {
    state.activeTool = state.activeTool === card.dataset.tool ? null : card.dataset.tool;
    state.toolPoints = [];
    render();
    if (state.activeTool) {
      el("selection-status").textContent = constructionToolPrompt(state.activeTool);
    }
  });
});
el("success-modal").addEventListener("click", (event) => {
  if (event.target === el("success-modal")) el("success-modal").hidden = true;
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") el("success-modal").hidden = true;
});

registerRayRelationsForMission();
render();
