import clsx from "clsx";
import { BaseComponent } from "../../../types/root/baseComponent";
import styles from "./TimelineYears.module.scss";

interface TimelineYearsProps extends BaseComponent {
	start: number;
	end: number;
}

export default function TimelineYears({ className, start, end }: TimelineYearsProps) {
	return (
		<div className={clsx(styles.years, className)}>
			<span className={styles.year}>{start}  </span>
    	<span className={styles.year}>{end}</span>
		</div>
	)
}
