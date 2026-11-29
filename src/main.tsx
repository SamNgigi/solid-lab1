import { createSignal, onSettled, Show } from "solid-js";
import { render } from "@solidjs/web";

import "./style.css";
import { css } from "@/styled-system/css";
import { mainContainer } from "@/components/recipes/layout.recipe";
import { button } from "@/components/recipes/button.recipe";

/**
 * TODO:
 * Listen for a pointerdown on the document and call `close()` when the
 * target is outside element. Return cleanup that removes the listener.
 * */
function clickOutside(close: () => void) {
  let element: HTMLElement | undefined;
  onSettled(() => {
    const onPointerDown = (event: PointerEvent) => {
      if (element && !element.contains(event.target as Node)) {
        return close();
      }
    };
    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  });
  return (el: HTMLElement) => {
    element = el;
  };
}

type ModalPropsT = { close: () => void };
function Modal(props: ModalPropsT) {
  const outside = clickOutside(() => props.close());
  return (
    <div
      ref={outside}
      class={css({
        m: "4",
        p: "4",
        border: "[1px solid #444]",
        boxShadow: "[4px 4px #88888866]",
      })}
    >
      Click anywhere outside to close.
    </div>
  );
}

function App() {
  const [show, setShow] = createSignal(false);
  return (
    <div class={mainContainer()}>
      <button class={button()} onClick={() => setShow(true)}>
        Open Modal
      </button>
      <Show when={show()}>
        <Modal close={() => setShow(false)} />
      </Show>
    </div>
  );
}

const root = document.getElementById("app");
if (!root) throw new Error("#app element not found");

render(() => <App />, root);
