import clsx from "clsx";
import { useCallback } from "react";
import { BaseComponent } from "../../../../types/root/baseComponent";
import styles from "./EventSliderButton.module.scss";

interface EventSliderButtonProps extends BaseComponent {
	type: "prev" | "next";
	isDisabled: boolean;
	onClick?: () => void;
}

export default function EventSliderButton({ className, type, isDisabled, onClick }: EventSliderButtonProps) {
	const isPrev = type === "prev";

	const handleClick = useCallback(() => {
		onClick?.();
	}, [onClick])

	if (isDisabled) return null;

	return (
		<button
			className={clsx(styles.button, className)}
			onClick={handleClick}
		>
			<svg
				className={clsx(styles.arrow, isPrev ? styles.arrowPrev : styles.arrowNext)}
				xmlns="http://www.w3.org/2000/svg"
				viewBox="0 0 9 14"
			>
				<path d="M7.66418 0.707108L1.41419 6.95711L7.66418 13.2071" strokeWidth="2"/>
			</svg>
		</button>
	)
}
