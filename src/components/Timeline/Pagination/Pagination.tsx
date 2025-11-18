import clsx from "clsx"
import { BaseComponent } from "../../../types/root/baseComponent"
import { useTimelineContext } from "../hooks/useTimelineContext"
import Button from "./Button/Button"
import styles from "./Pagination.module.scss"

interface PaginationProps extends BaseComponent {

}

export default function Pagination({ className }: PaginationProps) {
	const { length, index } = useTimelineContext();

	return (
		<div className={clsx(styles.pagination, className)}>
			<div className={styles.pages}>{index + 1}/{length}</div>

			<div className={styles.buttonsWrapper}>
				<Button
					className={styles.button}
					type="prev"
				/>

				<Button
					className={styles.button}
					type="next"
				/>
			</div>
		</div>
	)
}
