import assert from "node:assert/strict";
import { createRequire } from "node:module";
import test from "node:test";

const require = createRequire(import.meta.url);
const requireFromEditor = createRequire(require.resolve("@keystatic/core"));

test("Keystatic accepts text fragments made by the ProseMirror view", () => {
  const model = requireFromEditor("prosemirror-model");
  const requireFromView = createRequire(requireFromEditor.resolve("prosemirror-view"));
  const viewModel = requireFromView("prosemirror-model");

  const schema = new model.Schema({
    nodes: {
      doc: { content: "paragraph+" },
      paragraph: { content: "text*" },
      text: {},
    },
  });
  const input = viewModel.Fragment.fromArray([schema.text("Tekstinvoer")]);

  assert.equal(schema.nodes.paragraph.create(null, input).textContent, "Tekstinvoer");
});
