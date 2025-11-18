import clsx from "clsx";
import { BaseComponent } from "../../../../types/root/baseComponent";
import { useTimelineContext } from "../../hooks/useTimelineContext";
import styles from "./Point.module.scss";

interface PointProps extends BaseComponent {
	isActive: boolean;
	title?: string;
	index: number;
	x: number;
  y: number;

	onClick: () => void;
}

export default function Point({ className, isActive, title, index, x, y, onClick }: PointProps) {
	const { angle } = useTimelineContext();

	return (
			<button
				className={clsx(styles.point, isActive && styles.pointActive, className)}
				style={{
					left: x,
					top: y,
					rotate: `${-angle}deg`,
				}}
				type="button"
				onClick={onClick}
			>
				<span className={styles.index}>{index}</span>

				<span className={styles.title}>{title}</span>
			</button>
	)
}
