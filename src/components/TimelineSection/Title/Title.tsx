import clsx from "clsx";
import { BaseComponent } from "../../../types/root/baseComponent";
import styles from "./Title.module.scss";

interface TitleProps extends BaseComponent {
	children: React.ReactNode;
}

export default function Title({ children, className }: TitleProps) {
	return (
		<div className={clsx(styles.titleWrapper, className)}>
			<div className={styles.stick}></div>

			<h3 className={styles.title}>{children}</h3>
		</div>
	)
}
