import clsx from "clsx";
import { BaseComponent } from "../../../types/root/baseComponent";
import AnimatedNumber from "../../AnimatedNumber/AnimatedNumber";
import styles from "./TimelineYears.module.scss";

interface TimelineYearsProps extends BaseComponent {
	start: number;
	end: number;
}

export default function TimelineYears({ className, start, end }: TimelineYearsProps) {
	return (
		<span className={clsx(styles.years, className)}>
			<AnimatedNumber className={styles.year} value={start} /> <AnimatedNumber className={styles.year} value={end} />
		</span>
	)
}
