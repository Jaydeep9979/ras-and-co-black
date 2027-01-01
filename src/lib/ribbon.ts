/** Tells the moving background what the page is doing. The drawing runs in a worker, so the page never waits for it. */
import type { Page, Scene } from "./ribbon-draw";

export function startRibbon(canvas: HTMLCanvasElement) {
  const sections = [...document.querySelectorAll<HTMLElement>("[data-shape]")];
  const footer = document.querySelector(".footer");
  if (!sections.length) return;
  const still = matchMedia("(prefers-reduced-motion: reduce)");
  let paused = false;

  function scene(): Scene {
    // The section that covers the middle of the screen
    let el = sections[0];
    for (const s of sections) if (s.getBoundingClientRect().top < innerHeight * 0.55) el = s;
    // At the top of a page the ribbon fills the space kept free for it, and scrolls away with it
    const stage = el.querySelector("[data-stage]")?.getBoundingClientRect();
    if (stage?.width) return {
      shape: el.dataset.shape!, light: 1, calm: 0, inStage: true,
      x: ((stage.left + stage.width / 2) / innerWidth) * 2 - 1,
      y: 1 - ((stage.top + scrollY + stage.height / 2) / canvas.clientHeight) * 2,
      // Height and width each shape needs, with room to turn. The ring is wide, the rest are tall
      size: Math.min(stage.height / 3.15, stage.width / (el.dataset.shape === "ring" ? 3.6 : 2.7)) / canvas.clientHeight,
    };
    const [x = 0, y = 0, size = 1, light = 1] = (el.dataset.place ?? "").split(" ").map(Number);
    return { shape: el.dataset.shape!, x, y, size, light, calm: el === sections[0] ? 0 : 1 };
  }
  const box = () => ({ w: canvas.clientWidth, h: canvas.clientHeight, ratio: devicePixelRatio || 1 });
  const state = () => ({
    scene: scene(),
    scroll: scrollY,
    play: !paused && !still.matches,
    visible: !document.hidden && !(footer && footer.getBoundingClientRect().top <= 0),
  });

  let send: (change: Partial<Page>) => void = () => {};
  const update = () => send(state());
  const button = document.querySelector<HTMLButtonElement>("[data-motion]");
  function ready(fast: boolean) {
    // Without a graphics chip the ribbon still changes shape on scroll, but rests in between unless asked to play
    paused = !fast;
    try { const chosen = sessionStorage.getItem("motion"); if (chosen) paused = chosen === "off"; } catch {}
    canvas.classList.add("on");
    if (button && !still.matches) {
      const label = () => { button.textContent = paused ? "Play background motion" : "Pause background motion"; };
      button.hidden = false;
      button.addEventListener("click", () => {
        paused = !paused;
        try { sessionStorage.setItem("motion", paused ? "off" : "on"); } catch {}
        label();
        update();
      });
      label();
    }
    setTimeout(update);
  }

  const page: Page = { ...state(), ...box(), mx: 0, my: 0 };
  if ("transferControlToOffscreen" in canvas && "Worker" in window) {
    const worker = new Worker(new URL("./ribbon.worker.ts", import.meta.url), { type: "module" });
    const surface = canvas.transferControlToOffscreen();
    worker.onmessage = (e) => ready(e.data);
    worker.postMessage({ canvas: surface, page }, [surface]);
    send = (change) => worker.postMessage(change);
  } else {
    import("./ribbon-draw").then(({ createRibbon }) => { send = createRibbon(canvas, page, ready) ?? send; });
  }

  document.fonts.ready.then(update);
  new ResizeObserver(() => send({ ...state(), ...box() })).observe(canvas);
  addEventListener("scroll", update, { passive: true });
  document.addEventListener("visibilitychange", update);
  still.addEventListener("change", update);
  addEventListener("pointermove", (e) => {
    if (e.pointerType === "mouse") send({ mx: (e.clientX / innerWidth) * 2 - 1, my: (e.clientY / innerHeight) * 2 - 1 });
  }, { passive: true });
}
