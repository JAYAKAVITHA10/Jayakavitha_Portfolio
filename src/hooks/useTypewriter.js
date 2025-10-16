import { useEffect, useState } from "react";

export default function useTypewriter(strings = [], speed = 80, pause = 1200) {
  const [index, setIndex] = useState(0); // which string
  const [subIndex, setSubIndex] = useState(0); // which char
  const [blink, setBlink] = useState(true);
  const [reverse, setReverse] = useState(false);

  useEffect(() => {
    if (subIndex === strings[index].length + 1 && !reverse) {
      const timeout = setTimeout(() => setReverse(true), pause);
      return () => clearTimeout(timeout);
    }

    if (subIndex === 0 && reverse) {
      const timeout = setTimeout(() => {
        setReverse(false);
        setIndex((prev) => (prev + 1) % strings.length);
      }, 200);
      return () => clearTimeout(timeout);
    }

    const timeout = setTimeout(() => {
      setSubIndex((prev) => prev + (reverse ? -1 : 1));
    }, reverse ? speed / 2 : speed);

    return () => clearTimeout(timeout);
  }, [subIndex, index, reverse, strings, speed, pause]);

  // blinking cursor
  useEffect(() => {
    const iv = setInterval(() => setBlink((b) => !b), 500);
    return () => clearInterval(iv);
  }, []);

  return {
    text: strings[index].substring(0, subIndex),
    cursor: blink ? "|" : " "
  };
}
