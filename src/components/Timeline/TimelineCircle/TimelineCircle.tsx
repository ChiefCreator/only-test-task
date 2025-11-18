import { memo, useRef } from "react";
import { BaseComponent } from "../../../types/root/baseComponent";
import { Timeline } from "../types/timeline";
import Point from "./Point/Point";

import clsx from "clsx";
import { useCalcCirclePositions } from "../hooks/useCalcCirclePositions";
import styles from "./TimelineCircle.module.scss";

interface TimelineCircleProps extends BaseComponent {
	data: Timeline[];
}

export default memo(function TimelineCircle({ className, data }: TimelineCircleProps) {
	const circleRef = useRef<HTMLDivElement>(null);
	const positions = useCalcCirclePositions(circleRef, data.length);

  return (
    <div className={clsx(styles.circle, className)} ref={circleRef}>
			<div className={styles.points}>
				{data.map(({ title }, i) => (
					<Point
						key={i}
						title={title}
						index={i + 1}
						x={positions[i]?.x}
						y={positions[i]?.y}
					/>
				))}
			</div>
		</div>
  );
})
