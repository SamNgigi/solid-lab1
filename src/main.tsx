import { createSignal, For } from "solid-js";
import { render } from "@solidjs/web";

import "./style.css";
import { css } from "@/styled-system/css";
import { mainContainer } from "@/components/recipes/layout.recipe";
import { button } from "@/components/recipes/button.recipe";

function App() {
  let list!: HTMLUListElement;
  const [entries, setEntries] = createSignal<string[]>([]);
  const [summary, setSummary] = createSignal("No entries yet.");

  const add = () => {
    setEntries((all: string[]) => [...all, `Entry ${all.length + 1}`]);
    setSummary(`${entries().length} entries`);
    list.lastElementChild?.scrollIntoView();
  };

  return (
    <div class={mainContainer()}>
      <button class={button()} onClick={add}>
        Add entry
      </button>
      <span> {summary()}</span>
      <ul
        ref={list}
        class={css({ mt: "2", height: "32", overflowY: "auto", border: "[1px solid #ccc]" })}
      >
        <For each={entries()}>{(entry) => <li>{entry}</li>}</For>
      </ul>
    </div>
  );
}

const root = document.getElementById("app");
if (!root) throw new Error("#app element not found");

render(() => <App />, root);
