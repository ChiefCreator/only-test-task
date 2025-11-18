import clsx from "clsx";
import { useCallback } from "react";
import { BaseComponent } from "../../../../types/root/baseComponent";
import { useTimelineContext } from "../../hooks/useTimelineContext";
import styles from "./Button.module.scss";

interface ButtonProps extends BaseComponent {
	type: "prev" | "next";
	onClick?: () => void;
}

export default function Button({ className, type, onClick }: ButtonProps) {
	const { prev, next } = useTimelineContext();

	const isPrev = type === "prev";

	const handleClick = useCallback(() => {
		onClick?.();

		return isPrev ? prev() : next();
	}, [prev, next])

	return (
		<button className={clsx(styles.button, className)} type="button" onClick={handleClick}>
			<svg
				className={clsx(styles.arrow, isPrev ? styles.arrowPrev : styles.arrowNext)}
				xmlns="http://www.w3.org/2000/svg"
				viewBox="0 0 9 14"
			>
				<path d="M7.66418 0.707108L1.41419 6.95711L7.66418 13.2071" stroke-width="2"/>
			</svg>
		</button>
	)
}
