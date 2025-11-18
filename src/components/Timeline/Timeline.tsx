import clsx from "clsx";
import { BaseComponent } from "../../types/root/baseComponent";
import { useTimeline } from "./hooks/useTimeline";
import { TimelineProvider } from "./hooks/useTimelineContext";
import Pagination from "./Pagination/Pagination";
import styles from "./Timeline.module.scss";
import TimelineCircle from "./TimelineCircle/TimelineCircle";
import TimelineYears from "./TimelineYears/TimelineYears";
import { Timeline as TimelineT } from "./types/timeline";

interface TimelineProps extends BaseComponent {
	data: TimelineT[];
}

export default function Timeline({ className, data }: TimelineProps) {
	const timelineData = useTimeline(data);

	const { current } = timelineData;

	return (
		<TimelineProvider value={timelineData}>
			<div className={clsx(styles.timeline, className)}>
				<div className={styles.timelineContainer}>
					<TimelineYears
						className={styles.years}
						start={current.range[0]}
						end={current.range[1]}
					/>

					<TimelineCircle className={styles.circle} data={data} />
				</div>

				<div className={styles.timelineAbsoluteContainer}>
					<Pagination className={styles.pagination} />
				</div>
			</div>
		</TimelineProvider>
	)
}
