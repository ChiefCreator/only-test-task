import { useEffect, useState } from 'react';

interface Position {
  x: number;
  y: number;
}

export function useCalcCirclePositions(
  ref: React.RefObject<HTMLDivElement | null>,
	count: number,
): Position[] {
	const [positions, setPositions] = useState<Position[]>([]);

	useEffect(() => {
		const circle = ref.current;

		if (!circle) return;

		const radius = circle.offsetWidth / 2;
		const newPositions: Position[] = [];
    const additionAngle = -(2 * Math.PI) / count;

    for (let i = 0; i < count; i++) {
      const angle = (2 * Math.PI * i) / count + additionAngle;

      const x = radius + radius * Math.cos(angle);
      const y = radius + radius * Math.sin(angle);

      newPositions.push({ x, y });
    }

    setPositions(newPositions);
	}, [ref.current]);

	return positions;
}
