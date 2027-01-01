import { createRibbon } from "./ribbon-draw";

let change: ReturnType<typeof createRibbon>;
addEventListener("message", ({ data }) => {
  if (data.canvas) change = createRibbon(data.canvas, data.page, (fast) => postMessage(fast));
  else change?.(data);
});
