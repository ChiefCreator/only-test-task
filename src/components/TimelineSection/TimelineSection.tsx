import clsx from "clsx";
import { BaseComponent } from "../../types/root/baseComponent";
import Mesh from "./Mesh/Mesh";
import styles from "./TimelineSection.module.scss";
import Title from "./Title/Title";

interface TimelineSectionProps extends BaseComponent {
	title: string;
}

export default function TimelineSection({ className, title }: TimelineSectionProps) {
	return (
		<section className={clsx(styles.section, className)}>
      <Title>{title}</Title>

			<Mesh />
    </section>
	)
}
