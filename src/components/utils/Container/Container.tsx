import type { BaseComponent } from "../../../types/root/baseComponent";

import clsx from "clsx";
import styles from "./Container.module.scss";

interface ContainerProps extends BaseComponent {
  children: React.ReactNode;
}

export default function Container({ className, children }: ContainerProps) {
  return (
    <div className={clsx(styles.container, className)}>{children}</div>
  );
}
