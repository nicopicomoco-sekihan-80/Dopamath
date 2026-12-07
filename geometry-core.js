(function attachGeometryCore(root, factory) {
  const GeometryCore = factory();
  if (typeof module !== "undefined" && module.exports) module.exports = GeometryCore;
  root.GeometryCore = GeometryCore;
}(typeof globalThis === "undefined" ? this : globalThis, function createGeometryCore() {
  const theoremNames = {
    vertical: "対頂角は等しい",
    "triangle-sum": "三角形の内角の和",
    corresponding: "平行線の同位角",
    alternate: "平行線の錯角",
    supplementary: "隣り合う角の和",
    isosceles: "二等辺三角形の定理",
  };

  function sorted(values) {
    return [...values].sort();
  }

  function segmentKey(segment) {
    return sorted(segment).join("|");
  }

  function stableStringify(value) {
    if (Array.isArray(value)) return `[${value.map(stableStringify).join(",")}]`;
    if (value && typeof value === "object") {
      return `{${Object.keys(value).sort().map((key) => (
        `${JSON.stringify(key)}:${stableStringify(value[key])}`
      )).join(",")}}`;
    }
    return JSON.stringify(value);
  }

  function factKey(fact) {
    switch (fact.type) {
      case "parallel":
        return `parallel:${sorted(fact.lines).join("|")}`;
      case "opposite-rays":
        return `opposite-rays:${sorted(fact.rays).join("|")}`;
      case "same-rays":
        return `same-rays:${sorted(fact.rays).join("|")}`;
      case "point-on-line":
        return `point-on-line:${fact.point}|${fact.line}`;
      case "same-point":
        return `same-point:${sorted(fact.points).join("|")}`;
      case "intersection":
        return `intersection:${fact.point}|${sorted(fact.lines).join("|")}`;
      case "transversal":
        return `transversal:${fact.line}|${sorted(fact.parallelLines).join("|")}`;
      case "angle":
        return `angle:${fact.id}`;
      case "angle-position":
        return [
          "angle-position",
          fact.angle,
          sorted(fact.parallelLines).join("|"),
          fact.transversal,
          fact.parallelLine,
          fact.intersection,
          fact.sector,
          fact.interior ? "inside" : "outside",
          fact.transversalSide,
        ].join(":");
      case "triangle":
        return `triangle:${sorted(fact.vertices).join("|")}`;
      case "equal-segments":
        return `equal-segments:${sorted(fact.segments.map(segmentKey)).join("|")}`;
      case "segment":
        return `segment:${segmentKey(fact.points)}`;
      case "equal-angles":
        return `equal-angles:${sorted(fact.angles).join("|")}`;
      case "angle-sum":
        return `angle-sum:${sorted(fact.angles).join("|")}:${fact.total}`;
      default:
        return stableStringify(fact);
    }
  }

  function hasFact(facts, candidate) {
    if (candidate.type === "equal-angles" || candidate.type === "angle-sum") {
      return facts.some((fact) => (
        fact.type === candidate.type
        && (candidate.type !== "angle-sum" || fact.total === candidate.total)
        && sameAngleSet(facts, fact.angles, candidate.angles)
      ));
    }
    const key = factKey(candidate);
    return facts.some((fact) => factKey(fact) === key);
  }

  function addFact(facts, fact) {
    if (hasFact(facts, fact)) return false;
    facts.push(fact);
    return true;
  }

  function removeFact(facts, fact) {
    const index = facts.findIndex((item) => equivalentFact(facts, item, fact));
    if (index < 0) return false;
    facts.splice(index, 1);
    return true;
  }

  function sameSet(first, second) {
    if (!Array.isArray(first) || !Array.isArray(second)) return false;
    return first.length === second.length
      && new Set(first).size === first.length
      && first.every((item) => second.includes(item));
  }

  function samePoint(facts, first, second) {
    if (first === second) return true;
    const visited = new Set([first]);
    const pending = [first];
    while (pending.length > 0) {
      const current = pending.pop();
      facts.filter((fact) => (
        fact.type === "same-point"
        && Array.isArray(fact.points)
        && fact.points.includes(current)
      ))
        .forEach((fact) => {
          fact.points.forEach((point) => {
            if (point === second) visited.add(point);
            if (!visited.has(point)) {
              visited.add(point);
              pending.push(point);
            }
          });
        });
    }
    return visited.has(second);
  }

  function sameRay(facts, first, second) {
    if (first === second) return true;
    const visited = new Set([first]);
    const pending = [first];
    while (pending.length > 0) {
      const current = pending.pop();
      facts.filter((fact) => (
        fact.type === "same-rays"
        && Array.isArray(fact.rays)
        && fact.rays.includes(current)
      )).forEach((fact) => {
        fact.rays.forEach((ray) => {
          if (ray === second) visited.add(ray);
          if (!visited.has(ray)) {
            visited.add(ray);
            pending.push(ray);
          }
        });
      });
    }
    return visited.has(second);
  }

  function samePointSet(facts, firstPoints, secondPoints) {
    if (!Array.isArray(firstPoints) || !Array.isArray(secondPoints) || firstPoints.length !== secondPoints.length) {
      return false;
    }
    const unmatched = [...secondPoints];
    return firstPoints.every((first) => {
      const index = unmatched.findIndex((second) => samePoint(facts, first, second));
      if (index < 0) return false;
      unmatched.splice(index, 1);
      return true;
    }) && unmatched.length === 0;
  }

  function angleById(facts, id) {
    return facts.find((fact) => isValidAngle(fact) && fact.id === id) || null;
  }

  function isValidAngle(angle) {
    return angle.type === "angle"
      && typeof angle.id === "string"
      && typeof angle.vertex === "string"
      && angle.vertex.length > 0
      && Array.isArray(angle.rays)
      && angle.rays.length === 2
      && angle.rays.every((ray) => typeof ray === "string" && ray.length > 0);
  }

  function sameAngle(facts, first, second) {
    if (!first || !second || !isValidAngle(first) || !isValidAngle(second)) return false;
    if (!samePoint(facts, first.vertex, second.vertex) || first.rays.length !== 2 || second.rays.length !== 2) {
      return false;
    }
    return (
      sameRay(facts, first.rays[0], second.rays[0])
      && sameRay(facts, first.rays[1], second.rays[1])
    ) || (
      sameRay(facts, first.rays[0], second.rays[1])
      && sameRay(facts, first.rays[1], second.rays[0])
    );
  }

  function sameAngleSet(facts, firstIds, secondIds) {
    if (!Array.isArray(firstIds) || !Array.isArray(secondIds) || firstIds.length !== secondIds.length) return false;
    const unmatched = [...secondIds];
    return firstIds.every((firstId) => {
      const first = angleById(facts, firstId);
      const index = unmatched.findIndex((secondId) => sameAngle(facts, first, angleById(facts, secondId)));
      if (index < 0) return false;
      unmatched.splice(index, 1);
      return true;
    }) && unmatched.length === 0;
  }

  function equivalentFact(facts, first, second) {
    if (first.type !== second.type) return false;
    if (first.type === "equal-angles") return sameAngleSet(facts, first.angles, second.angles);
    if (first.type === "angle-sum") {
      return first.total === second.total && sameAngleSet(facts, first.angles, second.angles);
    }
    return factKey(first) === factKey(second);
  }

  function selectedAngles(facts, selectedIds, expectedCount) {
    const angles = selectedIds
      .map((id) => angleById(facts, id))
      .filter(Boolean);
    if (angles.length !== expectedCount || new Set(angles.map((angle) => angle.id)).size !== expectedCount) {
      return null;
    }
    if (angles.some((angle, index) => angles.slice(0, index).some((other) => sameAngle(facts, angle, other)))) {
      return null;
    }
    return angles;
  }

  function isOppositeRayPair(facts, first, second) {
    return facts.some((fact) => (
      fact.type === "opposite-rays"
      && Array.isArray(fact.rays)
      && fact.rays.length === 2
      && fact.rays.every((ray) => typeof ray === "string" && ray.length > 0)
      && (
        (sameRay(facts, fact.rays[0], first) && sameRay(facts, fact.rays[1], second))
        || (sameRay(facts, fact.rays[0], second) && sameRay(facts, fact.rays[1], first))
      )
    ));
  }

  function oppositeAngles(facts, first, second) {
    if (!samePoint(facts, first.vertex, second.vertex)) return false;
    const [a, b] = first.rays;
    const [c, d] = second.rays;
    return (
      isOppositeRayPair(facts, a, c) && isOppositeRayPair(facts, b, d)
    ) || (
      isOppositeRayPair(facts, a, d) && isOppositeRayPair(facts, b, c)
    );
  }

  function findAnglePositions(facts, angleId) {
    const angle = angleById(facts, angleId);
    return facts.filter((fact) => (
      fact.type === "angle-position"
      && (fact.angle === angleId || sameAngle(facts, angle, angleById(facts, fact.angle)))
    ));
  }

  function sameParallelContext(facts, first, second) {
    return sameSet(first.parallelLines, second.parallelLines)
      && first.transversal === second.transversal
      && first.parallelLine !== second.parallelLine
      && !samePoint(facts, first.intersection, second.intersection);
  }

  function hasParallelIntersectionFacts(facts, position) {
    return facts.some((fact) => (
      fact.type === "intersection"
      && samePoint(facts, fact.point, position.intersection)
      && sameSet(fact.lines, [position.parallelLine, position.transversal])
    ));
  }

  function hasParallelRulePremises(facts, firstPosition, secondPosition) {
    const lines = firstPosition.parallelLines;
    const parallelExists = facts.some((fact) => (
      fact.type === "parallel" && sameSet(fact.lines, lines)
    ));
    const transversalExists = facts.some((fact) => (
      fact.type === "transversal"
      && fact.line === firstPosition.transversal
      && sameSet(fact.parallelLines, lines)
    ));
    return parallelExists
      && transversalExists
      && hasParallelIntersectionFacts(facts, firstPosition)
      && hasParallelIntersectionFacts(facts, secondPosition);
  }

  function validTriangleAngles(facts, angles) {
    const vertices = angles.map((angle) => angle.vertex);
    return facts.some((fact) => (
      fact.type === "triangle"
      && Array.isArray(fact.vertices)
      && Array.isArray(fact.angles)
      && sameAngleSet(facts, fact.angles, angles.map((angle) => angle.id))
      && samePointSet(facts, fact.vertices, vertices)
      && Array.isArray(fact.edges)
      && fact.edges.length === 3
      && fact.edges.every((edge) => facts.some((item) => (
        item.type === "segment" && sameSet(item.points, edge)
      )))
    ));
  }

  function validIsoscelesBaseAngles(facts, angles) {
    const vertices = angles.map((angle) => angle.vertex);
    if (new Set(vertices).size !== 2) return false;

    return facts.some((triangle) => {
      if (
        triangle.type !== "triangle"
        || !Array.isArray(triangle.vertices)
        || !vertices.every((vertex) => triangle.vertices.some((item) => samePoint(facts, vertex, item)))
      ) {
        return false;
      }
      if (
        !Array.isArray(triangle.edges)
        || triangle.edges.length !== 3
        || !Array.isArray(triangle.angles)
        || !triangle.edges.every((edge) => facts.some((item) => (
          item.type === "segment" && sameSet(item.points, edge)
        )))
      ) return false;
      if (!angles.every((angle) => triangle.angles.some((id) => (
        sameAngle(facts, angle, angleById(facts, id))
      )))) return false;

      const equalSides = facts.filter((fact) => (
        fact.type === "equal-segments" && Array.isArray(fact.segments)
      ));
      return equalSides.some((equalFact) => {
        if (equalFact.segments.length !== 2) return false;
        const [first, second] = equalFact.segments;
        const common = first.find((point) => second.includes(point));
        if (!common) return false;
        const edgeKeys = new Set(triangle.edges.map(segmentKey));
        if (!edgeKeys.has(segmentKey(first)) || !edgeKeys.has(segmentKey(second))) return false;
        const baseVertices = new Set([...first, ...second].filter((point) => point !== common));
        return triangle.vertices.some((vertex) => samePoint(facts, vertex, common))
          && samePointSet(facts, [...baseVertices], vertices);
      });
    });
  }

  function invalid(reason) {
    return { valid: false, reason };
  }

  function valid(conclusion, premises, facts) {
    if (hasFact(facts, conclusion)) return invalid("その結論はすでに証明ログにあります。");
    return { valid: true, conclusion, premises };
  }

  function applyTheorem(theoremId, selectedIds, facts) {
    if (!theoremNames[theoremId]) return invalid("この定理はまだ判定に対応していません。");

    if (theoremId === "vertical") {
      const angles = selectedAngles(facts, selectedIds, 2);
      if (!angles) return invalid("対頂角を2つ選択してください。");
      if (!oppositeAngles(facts, angles[0], angles[1])) {
        return invalid("選んだ角は同じ頂点で向かい合っていません。");
      }
      return valid({ type: "equal-angles", angles: angles.map((angle) => angle.id) }, angles, facts);
    }

    if (theoremId === "triangle-sum") {
      const angles = selectedAngles(facts, selectedIds, 3);
      if (!angles) return invalid("三角形の内角を3つ選択してください。");
      if (!validTriangleAngles(facts, angles)) {
        return invalid("選んだ3つの角が、辺で閉じた同じ三角形の内角ではありません。");
      }
      return valid(
        { type: "angle-sum", angles: angles.map((angle) => angle.id), total: 180 },
        angles,
        facts,
      );
    }

    if (theoremId === "corresponding" || theoremId === "alternate") {
      const angles = selectedAngles(facts, selectedIds, 2);
      if (!angles) return invalid("平行線にできる角を2つ選択してください。");
      const firstPositions = findAnglePositions(facts, angles[0].id);
      const secondPositions = findAnglePositions(facts, angles[1].id);
      const matchingPositions = firstPositions.flatMap((firstPosition) => (
        secondPositions
          .filter((secondPosition) => (
            samePoint(facts, firstPosition.intersection, angles[0].vertex)
            && samePoint(facts, secondPosition.intersection, angles[1].vertex)
            && sameParallelContext(facts, firstPosition, secondPosition)
          ))
          .map((secondPosition) => [firstPosition, secondPosition])
      ));
      if (matchingPositions.length === 0) {
        return invalid("選んだ角は、同じ平行線と横断線が作る角ではありません。");
      }

      const [firstPosition, secondPosition] = matchingPositions.find(([first, second]) => (
        hasParallelRulePremises(facts, first, second)
      )) || [];
      if (!firstPosition || !secondPosition) {
        return invalid("平行関係または横断線との交点が確認できません。");
      }

      if (theoremId === "corresponding" && firstPosition.sector !== secondPosition.sector) {
        return invalid("同位角は、交点ごとに同じ位置にある角の組です。");
      }
      if (
        theoremId === "alternate"
        && (!firstPosition.interior || !secondPosition.interior
          || firstPosition.transversalSide === secondPosition.transversalSide)
      ) {
        return invalid("錯角は、平行線の内側で横断線を挟んで反対側にある角の組です。");
      }
      return valid(
        { type: "equal-angles", angles: angles.map((angle) => angle.id) },
        [...angles, firstPosition, secondPosition],
        facts,
      );
    }

    if (theoremId === "supplementary") {
      const angles = selectedAngles(facts, selectedIds, 2);
      if (!angles) return invalid("隣り合う角を2つ選択してください。");
      if (!samePoint(facts, angles[0].vertex, angles[1].vertex)) {
        return invalid("隣り合う角は同じ頂点を持つ必要があります。");
      }
      const sharedRays = angles[0].rays.filter((ray) => (
        angles[1].rays.some((otherRay) => sameRay(facts, ray, otherRay))
      ));
      const outerRays = [
        angles[0].rays.find((ray) => !sharedRays.some((sharedRay) => sameRay(facts, ray, sharedRay))),
        angles[1].rays.find((ray) => !sharedRays.some((sharedRay) => sameRay(facts, ray, sharedRay))),
      ];
      if (sharedRays.length !== 1 || !isOppositeRayPair(facts, outerRays[0], outerRays[1])) {
        return invalid("隣り合う角の外側の辺が一直線になっていません。");
      }
      return valid(
        { type: "angle-sum", angles: angles.map((angle) => angle.id), total: 180 },
        angles,
        facts,
      );
    }

    if (theoremId === "isosceles") {
      const angles = selectedAngles(facts, selectedIds, 2);
      if (!angles) return invalid("二等辺三角形の底角を2つ選択してください。");
      if (!validIsoscelesBaseAngles(facts, angles)) {
        return invalid("底角が等しい三角形と、その二辺が等しい事実が必要です。");
      }
      return valid(
        { type: "equal-angles", angles: angles.map((angle) => angle.id) },
        angles,
        facts,
      );
    }

    return invalid("この定理の判定に失敗しました。");
  }

  return {
    theoremNames,
    addFact,
    applyTheorem,
    factKey,
    hasFact,
    removeFact,
    sameAngle,
    sameRay,
  };
}));
