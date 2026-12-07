import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { FrameIcon, HandIcon, MousePointer2Icon, PenToolIcon, type LucideIcon } from 'lucide-react';
import { useId } from 'react';

interface CheckboxItem {
	id: number;
	value: string;
	label: string;
	icon: LucideIcon;
}
const items: CheckboxItem[] = [
	{ id: 1, value: 'frame', label: 'Frame', icon: FrameIcon },
	{ id: 2, value: 'pointer', label: 'Pointer', icon: MousePointer2Icon },
	{ id: 3, value: 'pen', label: 'Pen', icon: PenToolIcon },
	{ id: 4, value: 'handTool', label: 'Hand tool', icon: HandIcon },
];

export function Checkbox17() {
	const id = useId();
	function uniqueId(suffix: string): string {
		return `checkbox-17-${id}-${suffix}`;
	}
	return (
		<div className="w-full max-w-[500px]">
			<div className="grid grid-cols-2 gap-3">
				{items.map((item, index) => (
					<Label
						key={item.id}
						className="border-input has-data-[state=checked]:border-ring tran ease relative grid w-full items-start gap-3 rounded-md border p-4 shadow-xs transition-colors duration-200 motion-reduce:transition-none"
						htmlFor={uniqueId('checkbox' + item.value)}>
						<div className="flex flex-1 items-center justify-between">
							<item.icon className="size-4 opacity-60" />
							<Checkbox id={uniqueId('checkbox' + item.value)} />
						</div>
						<div className="text-md text-primary select-none">{item.label}</div>
					</Label>
				))}
			</div>
		</div>
	);
}
