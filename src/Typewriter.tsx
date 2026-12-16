import { useEffect, useState } from "react";

/** Cycles through `words` as if typed: erases one, types the next, waits. Still, on the
 * first word, when the person prefers less motion. */
export function Typewriter({ words }: { words: string[] }) {
  const [text, setText] = useState(words[0]);
  useEffect(() => {
    setText(words[0]);
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let stopped = false;
    let timer = 0;
    const wait = (ms: number) =>
      new Promise<void>((resolve) => {
        timer = window.setTimeout(resolve, ms);
      });
    (async () => {
      let index = 0;
      let current = words[0];
      await wait(1800);
      while (!stopped) {
        while (current.length > 0 && !stopped) {
          current = current.slice(0, -1);
          setText(current);
          await wait(60);
        }
        index = (index + 1) % words.length;
        await wait(250);
        for (let i = 1; i <= words[index].length && !stopped; i++) {
          current = words[index].slice(0, i);
          setText(current);
          await wait(110);
        }
        await wait(1800);
      }
    })();
    return () => {
      stopped = true;
      clearTimeout(timer);
    };
  }, [words]);
  return (
    <span className="typewriter" aria-label={words.join(", ")}>
      <span aria-hidden>{text}</span>
      <span className="typewriter__caret" aria-hidden />
    </span>
  );
}
