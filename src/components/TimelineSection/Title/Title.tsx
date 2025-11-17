import styles from "./Title.module.scss";

interface TitleProps {
	children: React.ReactNode;
}

export default function Title({ children }: TitleProps) {
	return (
		<div className={styles.titleWrapper}>
			<div className={styles.stick}></div>

			<h3 className={styles.title}>{children}</h3>
		</div>
	)
}
