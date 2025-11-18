import { useCallback, useState } from "react";
import { Timeline } from "../types/timeline";

export function useTimeline(items: Timeline[]) {
  const [index, setIndex] = useState(0);
  const [angle, setAngle] = useState(0);

  const length = items.length;
  const step = 360 / length;

  const changeAngle = (newIndex: number) => {
    const raw = (newIndex - index) % length;

    const shortest =
      raw > length / 2
        ? raw - length
        : raw < -length / 2
          ? raw + length
          : raw;

    setAngle(prev => prev - shortest * step);
  }

  const next = useCallback(() => {
    const newIndex = (index + 1) % length;

    changeAngle(newIndex);
    setIndex(newIndex);
  }, [index, setAngle, setIndex]);

  const prev = useCallback(() => {
    const newIndex = (index - 1 + length) % length % length;

    changeAngle(newIndex);
    setIndex(newIndex);
  }, [index, setAngle, setIndex]);

  const changeIndex = useCallback((i: number) => {
    changeAngle(i);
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
