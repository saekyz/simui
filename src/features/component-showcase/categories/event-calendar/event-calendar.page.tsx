import { ComponentHeader, PageGrid } from '@features/component-showcase/shared';
import type { ComponentCardItem } from '@features/component-showcase/shared/types';
import { EventCalendar01 } from './examples';

export const eventCalendarComponents: ComponentCardItem[] = [
	{ id: 'event-calendar-01', component: EventCalendar01, layout: 'full', alignment: 'center' },
];

export function EventCalendarPage() {
	return (
		<>
			<ComponentHeader name="Event Calendar" description="A component to display alert messages" />
			<PageGrid components={eventCalendarComponents} />
		</>
	);
}
