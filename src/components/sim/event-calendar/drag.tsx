import { addMinutes, differenceInMinutes } from 'date-fns';
import * as React from 'react';
import type { CalendarEvent } from './type';

/** Native HTML drag & drop helpers shared by the month, week and day views. */
let draggedEvent: CalendarEvent | null = null;

export function dragProps(
	event: CalendarEvent,
	enabled = true,
): React.HTMLAttributes<HTMLDivElement> & { draggable: boolean } {
	return {
		draggable: enabled,
		onDragStart: (e) => {
			if (!enabled) return;
			draggedEvent = event;
			e.dataTransfer.effectAllowed = 'move';
			e.dataTransfer.setData('text/plain', event.id);
			e.currentTarget.setAttribute('data-dragging', '');
		},
		onDragEnd: (e) => {
			draggedEvent = null;
			e.currentTarget.removeAttribute('data-dragging');
		},
	};
}

/**
 * Drop-zone props. `resolveStart` returns the new start date for the dropped event; the
 * event duration is preserved.
 */
export function useDropZone(
	resolveStart: (event: CalendarEvent) => Date | null,
	onDrop: (event: CalendarEvent) => void,
) {
	const [over, setOver] = React.useState(false);
	return {
		'data-dragging': over || undefined,
		onDragOver: (e: React.DragEvent) => {
			if (!draggedEvent) return;
			e.preventDefault();
			e.dataTransfer.dropEffect = 'move';
			if (!over) setOver(true);
		},
		onDragLeave: () => setOver(false),
		onDrop: (e: React.DragEvent) => {
			e.preventDefault();
			setOver(false);
			const moved = draggedEvent;
			draggedEvent = null;
			if (!moved) return;
			const newStart = resolveStart(moved);
			if (!newStart) return;
			if (newStart.getTime() === new Date(moved.start).getTime()) return;
			const duration = differenceInMinutes(new Date(moved.end), new Date(moved.start));
			onDrop({ ...moved, start: newStart, end: addMinutes(newStart, duration) });
		},
	};
}

export type DropZoneProps = React.ComponentProps<'div'> & {
	resolveStart: (event: CalendarEvent) => Date | null;
	onEventDrop: (event: CalendarEvent) => void;
};

export function DropZone({ resolveStart, onEventDrop, ...props }: DropZoneProps) {
	const zone = useDropZone(resolveStart, onEventDrop);
	return <div {...zone} {...props} />;
}
