import clsx from "clsx";
import { BaseComponent } from "../../types/root/baseComponent";
import styles from "./Timeline.module.scss";
import TimelineCircle from "./TimelineCircle/TimelineCircle";
import { Timeline as TimelineT } from "./types/timeline";

interface TimelineProps extends BaseComponent {
	data: TimelineT[];
}

export default function Timeline({ className, data }: TimelineProps) {
	return (
		<div className={clsx(styles.timeline, className)}>
			<TimelineCircle data={data} />
		</div>
	)
}
