import clsx from "clsx";
import { BaseComponent } from "../../types/root/baseComponent";
import EventSlider from "./EventSlider/EventSlider";
import { useTimeline } from "./hooks/useTimeline";
import { TimelineProvider } from "./hooks/useTimelineContext";
import Pagination from "./Pagination/Pagination";
import styles from "./Timeline.module.scss";
import TimelineCircle from "./TimelineCircle/TimelineCircle";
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
					<TimelineCircle className={styles.circle} data={data} />

					<Pagination className={styles.pagination} />

					<EventSlider className={styles.eventSlider} data={current.events} />

					<div className={styles.mobilePagination}>
						<Pagination className={styles.mobileTimelinePagination} />

						<div className={styles.eventSliderPagination} id="eventSliderPagination"></div>
					</div>
				</div>
			</div>
		</TimelineProvider>
	)
}
