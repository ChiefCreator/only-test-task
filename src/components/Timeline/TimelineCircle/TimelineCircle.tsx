import { memo, useRef } from "react";
import { BaseComponent } from "../../../types/root/baseComponent";
import { Timeline } from "../types/timeline";
import Point from "./Point/Point";

import clsx from "clsx";
import { useCalcCirclePositions } from "../hooks/useCalcCirclePositions";
import { useTimelineContext } from "../hooks/useTimelineContext";
import TimelineYears from "../TimelineYears/TimelineYears";
import styles from "./TimelineCircle.module.scss";

interface TimelineCircleProps extends BaseComponent {
	data: Timeline[];
}

export default memo(function TimelineCircle({ className, data }: TimelineCircleProps) {
	const circleRef = useRef<HTMLDivElement>(null);
	const positions = useCalcCirclePositions(circleRef, data.length);

	const { current, index, angle, changeIndex } = useTimelineContext();

  return (
		<div className={clsx(styles.circleWrapper, className)} style={{ transform: `rotate(${angle}deg)` }}>
			<div className={styles.circle} ref={circleRef}>
				<div className={styles.points}>
					{data.map(({ title }, i) => (
						<Point
							key={i}
							isActive={index === i}
							title={title}
							index={i + 1}
							x={positions[i]?.x}
							y={positions[i]?.y}
							onClick={() => changeIndex(i)}
						/>
					))}
				</div>
			</div>

			<TimelineYears
				className={styles.years}
				start={current.range[0]}
				end={current.range[1]}
			/>
		</div>
  );
})
