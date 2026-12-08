import {
	ChevronDownIcon,
	ChevronLeftIcon,
	ChevronsUpIcon,
	ChevronUpIcon,
	CircleCheckBigIcon,
	CircleDashedIcon,
	CircleDotIcon,
	CircleHelpIcon,
	CircleIcon,
	CircleOffIcon,
	type LucideIcon,
} from 'lucide-react';
import type { TaskPriority, TaskStatus } from '../services/tasks.models';

export function priorityIcon(value: TaskPriority): LucideIcon {
	switch (value) {
		case 'Low':
			return ChevronDownIcon;
		case 'Medium':
			return ChevronLeftIcon;
		case 'High':
			return ChevronUpIcon;
		case 'Critical':
			return ChevronsUpIcon;
		default:
			return CircleHelpIcon;
	}
}

export function statusIcon(value: TaskStatus): LucideIcon {
	switch (value) {
		case 'Todo':
			return CircleIcon;
		case 'In Progress':
			return CircleDotIcon;
		case 'Backlog':
			return CircleDashedIcon;
		case 'Canceled':
			return CircleOffIcon;
		case 'Done':
			return CircleCheckBigIcon;
		default:
			return CircleHelpIcon;
	}
}
