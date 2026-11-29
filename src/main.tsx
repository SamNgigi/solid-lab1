import { createSignal, onSettled, Show } from "solid-js";
import { render } from "@solidjs/web";

import "./style.css";
import { css } from "@/styled-system/css";
import { mainContainer } from "@/components/recipes/layout.recipe";

const [tick, setTicks] = createSignal(0);

function Timer() {
  let input!: HTMLInputElement;
  onSettled(() => {
    input.focus();
    const timer = setInterval(() => setTicks((n) => n + 1), 1000);
    return () => clearInterval(timer);
  });

  return (
    <p>
      Lap label:
      <input ref={input} class={css({ border: "[1px solid #ccc]", p: "1", rounded: "2xl" })} />
    </p>
  );
}

function App() {
  const [running, setRunning] = createSignal(true);

  return (
    <div id="main-container" class={mainContainer()}>
      <label>
        <input
          type="checkbox"
          checked={running()}
          onChange={(event) => setRunning(event.currentTarget.checked)}
        />{" "}
        Show the timer
      </label>
      <p>Total ticks: {tick()}</p>
      <Show when={running()}>
        <Timer />
      </Show>
    </div>
  );
}

const root = document.getElementById("app");
if (!root) throw new Error("#app element not found");

render(() => <App />, root);
