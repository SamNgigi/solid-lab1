import { createEffect, createSignal } from "solid-js";
import { render } from "@solidjs/web";

import "./style.css";
import { css } from "@/styled-system/css";
import { mainContainer } from "@/components/recipes/layout.recipe";

const selectStyle = css({
  m: "1",
  p: "2",
  bg: "zinc.800",
  borderWidth: "1",
  borderColor: "white",
});
const optionStyle = css({ bg: "zinc.800" });

type Theme = "light" | "dark" | "serpia";

function App() {
  const [theme, setTheme] = createSignal<Theme>("light");

  const label = () => `Using the ${theme()} theme!`;

  createEffect(theme, (value) => {
    document.getElementById("main-container")?.classList.add(value);
    return () => document.getElementById("main-container")?.classList.remove(value);
  });

  return (
    <div id="main-container" class={mainContainer({ theme: theme() })}>
      <select
        class={selectStyle}
        name="theme-picker"
        id="theme-picker"
        onChange={(event) => setTheme(event.currentTarget.value as Theme)}
      >
        <option class={optionStyle} value="light">
          Light
        </option>
        <option class={optionStyle} value="dark">
          Dark
        </option>
        <option class={optionStyle} value="serpia">
          Serpia
        </option>
      </select>
      <p class={css({ color: theme() === "dark" ? "white" : "black" })}>{label()}</p>
    </div>
  );
}

const root = document.getElementById("app");
if (!root) throw new Error("#app element not found");

render(() => <App />, root);
