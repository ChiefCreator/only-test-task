import clsx from "clsx"
import { BaseComponent } from "../../../../types/root/baseComponent"
import { Event } from "../../types/event"
import styles from "./EventSliderContent.module.scss"

interface EventSliderContentProps extends BaseComponent, Event {

}

export default function EventSliderContent({ className, year, description }: EventSliderContentProps) {
	return (
		<div className={clsx(styles.content, className)}>
			<span className={styles.title}>{year}</span>

			<p className={styles.description}>{description}</p>
		</div>
	)
}
