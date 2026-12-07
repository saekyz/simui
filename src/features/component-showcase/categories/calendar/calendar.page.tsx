import { ComponentHeader, PageGrid } from '@features/component-showcase/shared';
import { calendarComponents } from './calendar.registry';

export function CalendarPage() {
	return (
		<>
			<ComponentHeader name="Calendar" description="Calendar component." />
			<PageGrid components={calendarComponents} />
		</>
	);
}
