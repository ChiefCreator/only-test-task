import clsx from "clsx"
import { BaseComponent } from "../../../types/root/baseComponent"
import styles from "./Mesh.module.scss"

interface MeshProps extends BaseComponent {

}

export default function Mesh({ className }: MeshProps) {
	return (
		<div className={clsx(styles.mesh, className)}></div>
	)
}
