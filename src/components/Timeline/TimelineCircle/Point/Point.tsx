import clsx from "clsx";
import { BaseComponent } from "../../../../types/root/baseComponent";
import styles from "./Point.module.scss";

interface PointProps extends BaseComponent {
	title?: string;
	index: number;
	x: number;
  y: number;
}

export default function Point({ className, title, index, x, y }: PointProps) {
	return (
		<div
			className={clsx(styles.point, className)}
			style={{
				left: x,
				top: y,
			}}
		>
			{index}
		</div>
	)
}
