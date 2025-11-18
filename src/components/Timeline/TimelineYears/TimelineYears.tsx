import clsx from "clsx";
import { BaseComponent } from "../../../types/root/baseComponent";
import AnimatedNumber from "../../AnimatedNumber/AnimatedNumber";
import { useTimelineContext } from "../hooks/useTimelineContext";
import styles from "./TimelineYears.module.scss";

interface TimelineYearsProps extends BaseComponent {
	start: number;
	end: number;
}

export default function TimelineYears({ className, start, end }: TimelineYearsProps) {
	const { angle } = useTimelineContext();

	return (
		<span className={clsx(styles.years, className)} style={{ transform: `rotate(${-angle}deg)` }}>
			<AnimatedNumber className={styles.year} value={start} /> <AnimatedNumber className={styles.year} value={end} />
		</span>
	)
}
