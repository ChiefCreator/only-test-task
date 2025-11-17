import { Event } from "./event";

export interface Timeline {
	title?: string;
	range: [number, number];
	events: Event[];
}