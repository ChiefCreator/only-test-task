import clsx from "clsx";
import { BaseComponent } from "../../types/root/baseComponent";
import Timeline from "../Timeline/Timeline";
import { Timeline as TimelineT } from "../Timeline/types/timeline";
import Mesh from "./Mesh/Mesh";
import styles from "./TimelineSection.module.scss";
import Title from "./Title/Title";

interface TimelineSectionProps extends BaseComponent {
	title: string;
	data: TimelineT[];
}

export default function TimelineSection({ className, title, data }: TimelineSectionProps) {
	return (
		<section className={clsx(styles.section, className)}>
			<Mesh className={styles.mesh} />

      <Title className={styles.title}>{title}</Title>

			<Timeline data={data} />
    </section>
	)
}
