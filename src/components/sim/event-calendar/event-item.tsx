import { cn } from '@/lib/utils';
import { isPast } from 'date-fns';
import type * as React from 'react';
import { EventHeight } from './constants';
import type { CalendarEvent, CalendarView } from './type';
import { formatTimeWithOptionalMinutes, getBorderRadiusClasses, getEventColorClasses } from './utils';

export type EventItemWrapperProps = React.ComponentProps<'div'> & {
	event: CalendarEvent;
	isDragging?: boolean;
	currentTime?: Date;
	isFirstDay?: boolean;
	isLastDay?: boolean;
};

export function EventItemWrapper({
	event,
	isDragging = false,
	currentTime,
	isFirstDay = false,
	isLastDay = false,
	className,
	...props
}: EventItemWrapperProps) {
	const displayEnd = currentTime
		? new Date(new Date(currentTime).getTime() + (new Date(event.end).getTime() - new Date(event.start).getTime()))
		: new Date(event.end);
	return (
		<div
			data-slot="event-item"
			data-dragging={isDragging || undefined}
			data-past-event={isPast(displayEnd) || undefined}
			className={cn(
				'focus-visible:border-ring focus-visible:ring-ring/50 flex size-full overflow-hidden px-1 text-left font-medium backdrop-blur-md transition outline-none select-none focus-visible:ring-[3px] data-dragging:cursor-grabbing data-dragging:shadow-lg data-past-event:line-through sm:px-2',
				getEventColorClasses(event.color),
				getBorderRadiusClasses(isFirstDay, isLastDay),
				className,
			)}
			{...props}
		/>
	);
}

export type EventItemProps = Omit<React.ComponentProps<'div'>, 'children'> & {
	event: CalendarEvent;
	view: CalendarView;
	isDragging?: boolean;
	currentTime?: Date;
	isFirstDay?: boolean;
	isLastDay?: boolean;
	height?: number;
	/** Replaces the default content. */
	children?: React.ReactNode;
};

export function EventItem({
	event,
	view,
	isDragging,
	currentTime,
	isFirstDay = false,
	isLastDay = false,
	height = EventHeight,
	className,
	children,
	...props
}: EventItemProps) {
	const displayStart = currentTime || new Date(event.start);
	const displayEnd = currentTime
		? new Date(new Date(currentTime).getTime() + (new Date(event.end).getTime() - new Date(event.start).getTime()))
		: new Date(event.end);
	const displayTime =
		view === 'month'
			? formatTimeWithOptionalMinutes(displayStart)
			: `${formatTimeWithOptionalMinutes(displayStart)} - ${formatTimeWithOptionalMinutes(displayEnd)}`;

	let content: React.ReactNode = children;
	if (content === undefined) {
		if (view === 'month') {
			content = (
				<span className="truncate">
					{!event.allDay && <span className="truncate font-normal opacity-70 sm:text-[11px]">{displayTime}</span>}{' '}
					{event.title}
				</span>
			);
		} else if (view === 'week' || view === 'day') {
			content = (
				<div className="flex h-full flex-col items-start truncate py-1">
					<span>{event.title}</span>
					{!event.allDay && <span className="truncate font-normal opacity-70 sm:text-[11px]">{displayTime}</span>}
				</div>
			);
		} else {
			content = (
				<div className="py-2">
					<div className="text-sm font-medium">{event.title}</div>
					<div className="text-xs opacity-70">
						{event.allDay ? <span>All day</span> : <span className="uppercase">{displayTime}</span>}
						{event.location && (
							<>
								<span className="px-1 opacity-35">·</span>
								<span>{event.location}</span>
							</>
						)}
					</div>
					{event.description && <div className="my-1 text-xs opacity-90">{event.description}</div>}
				</div>
			);
		}
	}

	return (
		<EventItemWrapper
			event={event}
			isDragging={isDragging}
			currentTime={currentTime}
			isFirstDay={isFirstDay}
			isLastDay={isLastDay}
			className={cn('items-center text-[10px] sm:text-xs', `h-${height / 4}`, className)}
			style={height !== EventHeight ? { height } : undefined}
			{...props}>
			{content}
		</EventItemWrapper>
	);
}
