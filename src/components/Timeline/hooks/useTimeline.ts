import { useCallback, useState } from "react";
import { Timeline } from "../types/timeline";

export function useTimeline(items: Timeline[]) {
  const [index, setIndex] = useState(0);
  const [angle, setAngle] = useState(0);

  const length = items.length;
  const step = 360 / length;

  const next = useCallback(() => setIndex((i) => (i + 1) % items.length), [setIndex]);

  const prev = useCallback(() => setIndex((i) => (i - 1 + items.length) % items.length), [setIndex]);

  const changeIndex = useCallback((i: number) => {
    const raw = (i - index) % length;

    const shortest =
      raw > length / 2
        ? raw - length
        : raw < -length / 2
          ? raw + length
          : raw;

    setAngle(prev => prev - shortest * step);
    setIndex(i);
  }, [step, index, setAngle, setIndex]);

  return {
    current: items[index],
    angle,
    index,
    length,
    changeIndex,
    next,
    prev,
  };
};
