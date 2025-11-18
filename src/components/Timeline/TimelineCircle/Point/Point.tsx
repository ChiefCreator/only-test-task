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
		<div
			className={styles.pointWrapper}
			style={{
				left: x,
				top: y,
				rotate: `${-angle}deg`,
			}}
		>
			<button
				className={clsx(styles.point, isActive && styles.pointActive, className)}
				type="button"
				onClick={onClick}
			>
				<span className={styles.index}>{index}</span>
			</button>

			<span className={clsx(styles.title, isActive && styles.titleActive)}>{title}</span>
		</div>
	)
}
