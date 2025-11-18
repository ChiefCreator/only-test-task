import { createContext, useContext } from 'react';
import { useTimeline } from "./useTimeline";

interface TimelineContextType extends ReturnType<typeof useTimeline> { 

};

export const TimelineContext = createContext<TimelineContextType | undefined>(undefined);

export const TimelineProvider = TimelineContext.Provider;

export function useTimelineContext() {
	const context = useContext(TimelineContext);

	if (!context) {
		throw new Error('useTimelineContext must be used within a provider');
	}

	return context;
}