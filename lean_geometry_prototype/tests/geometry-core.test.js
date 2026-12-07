const test = require("node:test");
const assert = require("node:assert/strict");
const GeometryCore = require("../geometry-core.js");

function parallelFacts() {
  return [
    { type: "parallel", lines: ["AB", "CD"] },
    { type: "transversal", line: "EF", parallelLines: ["AB", "CD"] },
    { type: "intersection", point: "X", lines: ["AB", "EF"] },
    { type: "intersection", point: "Y", lines: ["CD", "EF"] },
    { type: "angle", id: "corresponding-upper", vertex: "X", rays: ["AB-east", "EF-down"] },
    { type: "angle", id: "corresponding-lower", vertex: "Y", rays: ["CD-east", "EF-down"] },
    { type: "angle", id: "alternate-lower", vertex: "Y", rays: ["CD-west", "EF-up"] },
    {
      type: "angle-position",
      angle: "corresponding-upper",
      parallelLines: ["AB", "CD"],
      parallelLine: "AB",
      transversal: "EF",
      intersection: "X",
      sector: "SE",
      interior: true,
      transversalSide: "right",
    },
    {
      type: "angle-position",
      angle: "corresponding-lower",
      parallelLines: ["AB", "CD"],
      parallelLine: "CD",
      transversal: "EF",
      intersection: "Y",
      sector: "SE",
      interior: false,
      transversalSide: "right",
    },
    {
      type: "angle-position",
      angle: "alternate-lower",
      parallelLines: ["AB", "CD"],
      parallelLine: "CD",
      transversal: "EF",
      intersection: "Y",
      sector: "NW",
      interior: true,
      transversalSide: "left",
    },
  ];
}

test("vertical-angle rule accepts opposite rays only", () => {
  const facts = [
    { type: "angle", id: "ac", vertex: "O", rays: ["OA", "OC"] },
    { type: "angle", id: "bd", vertex: "O", rays: ["OB", "OD"] },
    { type: "angle", id: "ab", vertex: "O", rays: ["OA", "OB"] },
    { type: "opposite-rays", rays: ["OA", "OB"] },
    { type: "opposite-rays", rays: ["OC", "OD"] },
  ];

  assert.equal(GeometryCore.applyTheorem("vertical", ["ac", "bd"], facts).valid, true);
  assert.match(GeometryCore.applyTheorem("vertical", ["ac", "ab"], facts).reason, /向かい合っていません/);
});

test("triangle-sum rule requires the three angles and all triangle sides", () => {
  const facts = [
    { type: "angle", id: "A", vertex: "A", rays: ["AB", "AC"] },
    { type: "angle", id: "B", vertex: "B", rays: ["BA", "BC"] },
    { type: "angle", id: "C", vertex: "C", rays: ["CA", "CB"] },
    { type: "triangle", vertices: ["A", "B", "C"], edges: [["A", "B"], ["B", "C"], ["C", "A"]], angles: ["A", "B", "C"] },
    { type: "segment", points: ["A", "B"] },
    { type: "segment", points: ["B", "C"] },
    { type: "segment", points: ["C", "A"] },
  ];

  assert.equal(GeometryCore.applyTheorem("triangle-sum", ["C", "A", "B"], facts).valid, true);
  assert.match(GeometryCore.applyTheorem("triangle-sum", ["A", "B"], facts).reason, /3つ選択/);
  assert.equal(GeometryCore.applyTheorem("triangle-sum", ["A", "B", "C"], facts.slice(0, -1)).valid, false);

  const malformedTriangle = facts.map((fact) => (
    fact.type === "triangle" ? { ...fact, edges: undefined } : fact
  ));
  assert.equal(GeometryCore.applyTheorem("triangle-sum", ["A", "B", "C"], malformedTriangle).valid, false);
});

test("parallel-angle rules distinguish corresponding and alternate pairs", () => {
  const facts = parallelFacts();

  assert.equal(GeometryCore.applyTheorem("corresponding", ["corresponding-lower", "corresponding-upper"], facts).valid, true);
  assert.equal(GeometryCore.applyTheorem("alternate", ["corresponding-upper", "alternate-lower"], facts).valid, true);
  assert.match(GeometryCore.applyTheorem("corresponding", ["corresponding-upper", "alternate-lower"], facts).reason, /同じ位置/);
  assert.match(GeometryCore.applyTheorem("alternate", ["corresponding-upper", "corresponding-lower"], facts).reason, /錯角は/);

  const withoutParallelGiven = facts.filter((fact) => fact.type !== "parallel");
  assert.match(GeometryCore.applyTheorem("corresponding", ["corresponding-upper", "corresponding-lower"], withoutParallelGiven).reason, /交点が確認できません/);

  const wrongIntersection = facts.map((fact) => (
    fact.type === "angle-position" && fact.angle === "corresponding-upper"
      ? { ...fact, intersection: "unrelated-point" }
      : fact
  ));
  assert.equal(GeometryCore.applyTheorem("corresponding", ["corresponding-upper", "corresponding-lower"], wrongIntersection).valid, false);

  const sameCrossing = [...facts, { type: "same-point", points: ["X", "Y"] }];
  assert.equal(GeometryCore.applyTheorem("corresponding", ["corresponding-upper", "corresponding-lower"], sameCrossing).valid, false);
});

test("supplementary rule requires adjacent angles with opposite outer rays", () => {
  const facts = [
    { type: "angle", id: "left", vertex: "O", rays: ["OA", "OB"] },
    { type: "angle", id: "right", vertex: "O", rays: ["OB", "OC"] },
    { type: "angle", id: "wrong", vertex: "O", rays: ["OB", "OD"] },
    { type: "opposite-rays", rays: ["OA", "OC"] },
  ];

  assert.equal(GeometryCore.applyTheorem("supplementary", ["left", "right"], facts).valid, true);
  assert.match(GeometryCore.applyTheorem("supplementary", ["left", "wrong"], facts).reason, /一直線/);
});

test("isosceles rule requires equal sides of the same triangle and its base angles", () => {
  const facts = [
    { type: "angle", id: "angle-A", vertex: "A", rays: ["AB", "AC"] },
    { type: "angle", id: "angle-B", vertex: "B", rays: ["BA", "BC"] },
    { type: "angle", id: "angle-C", vertex: "C", rays: ["CA", "CB"] },
    { type: "triangle", vertices: ["A", "B", "C"], edges: [["A", "B"], ["B", "C"], ["C", "A"]], angles: ["angle-A", "angle-B", "angle-C"] },
    { type: "equal-segments", segments: [["A", "B"], ["A", "C"]] },
    { type: "segment", points: ["A", "B"] },
    { type: "segment", points: ["B", "C"] },
    { type: "segment", points: ["C", "A"] },
  ];

  assert.equal(GeometryCore.applyTheorem("isosceles", ["angle-C", "angle-B"], facts).valid, true);
  assert.match(GeometryCore.applyTheorem("isosceles", ["angle-A", "angle-B"], facts).reason, /底角/);
  assert.equal(GeometryCore.applyTheorem("isosceles", ["angle-C", "angle-B"], facts.slice(0, 5)).valid, false);
});

test("symmetric facts are deduplicated and duplicate theorem conclusions are rejected", () => {
  const facts = [
    { type: "angle", id: "a", vertex: "O", rays: ["OA", "OC"] },
    { type: "angle", id: "b", vertex: "O", rays: ["OB", "OD"] },
    { type: "opposite-rays", rays: ["OA", "OB"] },
    { type: "opposite-rays", rays: ["OC", "OD"] },
  ];
  assert.equal(GeometryCore.addFact(facts, { type: "parallel", lines: ["AB", "CD"] }), true);
  assert.equal(GeometryCore.addFact(facts, { type: "parallel", lines: ["CD", "AB"] }), false);

  const result = GeometryCore.applyTheorem("vertical", ["a", "b"], facts);
  GeometryCore.addFact(facts, result.conclusion);
  assert.match(GeometryCore.applyTheorem("vertical", ["b", "a"], facts).reason, /すでに証明/);
});

test("angles sharing the same vertex and directed rays are one logical angle", () => {
  const facts = [
    { type: "angle", id: "angle-first", vertex: "I", rays: ["IB", "IF"] },
    { type: "angle", id: "angle-alias", vertex: "P", rays: ["PF", "PB"] },
    { type: "angle", id: "angle-other", vertex: "J", rays: ["JC", "JD"] },
    { type: "same-point", points: ["I", "P"] },
    { type: "same-rays", rays: ["IB", "PB"] },
    { type: "same-rays", rays: ["IF", "PF"] },
  ];

  assert.equal(GeometryCore.sameAngle(facts, facts[0], facts[1]), true);
  const canonicalConclusion = { type: "equal-angles", angles: ["angle-first", "angle-other"] };
  const aliasConclusion = { type: "equal-angles", angles: ["angle-alias", "angle-other"] };
  assert.equal(GeometryCore.addFact(facts, canonicalConclusion), true);
  assert.equal(GeometryCore.addFact(facts, aliasConclusion), false);
  assert.equal(GeometryCore.removeFact(facts, aliasConclusion), true);
  assert.equal(GeometryCore.hasFact(facts, canonicalConclusion), false);

  const duplicateSelection = GeometryCore.applyTheorem("vertical", ["angle-first", "angle-alias"], facts);
  assert.equal(duplicateSelection.valid, false);

  const malformedAngle = { type: "angle", id: "angle-malformed", vertex: "I", rays: ["IB"] };
  facts.push(malformedAngle);
  assert.equal(GeometryCore.sameAngle(facts, facts[0], malformedAngle), false);
  assert.equal(GeometryCore.applyTheorem("vertical", ["angle-malformed", "angle-other"], facts).valid, false);
});
