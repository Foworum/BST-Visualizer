import test from "node:test";
import assert from "node:assert/strict";
import { calculateTreeLayout } from "../src/utils/treeLayout.js";

const node = (value, left = null, right = null) => ({ value, left, right });

test("centers the root and each pair of children", () => {
    const layout = calculateTreeLayout(node(8, node(3, node(1), node(6)), node(10, null, node(14))));
    const byValue = new Map(layout.nodes.map((item) => [item.value, item]));
    assert.equal(byValue.get(8).x, layout.width / 2);
    assert.equal(byValue.get(8).x, (byValue.get(3).x + byValue.get(10).x) / 2);
    assert.equal(byValue.get(3).x, (byValue.get(1).x + byValue.get(6).x) / 2);
    assert.ok(byValue.get(14).x > byValue.get(10).x);
    assert.equal(layout.edges.length, layout.nodes.length - 1);
});

test("separates overlapping contours in an asymmetric tree", () => {
    const layout = calculateTreeLayout(node(50,
        node(20, null, node(40, node(30))),
        node(80, node(60, null, node(70)), node(90))
    ));
    const levels = new Map();
    for (const item of layout.nodes) {
        assert.ok(item.x >= 0 && item.x <= layout.width);
        const level = levels.get(item.y) ?? [];
        level.push(item.x);
        levels.set(item.y, level);
    }
    for (const level of levels.values()) {
        level.sort((a, b) => a - b);
        for (let index = 1; index < level.length; index++) assert.ok(level[index] - level[index - 1] >= 80);
    }
    assert.deepEqual(calculateTreeLayout(null), { nodes: [], edges: [], width: 0, height: 0 });
});
