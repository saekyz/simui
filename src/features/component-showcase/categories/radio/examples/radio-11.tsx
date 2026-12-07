import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { FrameIcon, HandIcon, MousePointer2Icon, PenToolIcon, type LucideIcon } from 'lucide-react';
import { useId } from 'react';

interface RadioItem {
	id: number;
	value: string;
	label: string;
	icon: LucideIcon;
}
const items: RadioItem[] = [
	{ id: 1, value: 'frame', label: 'Frame', icon: FrameIcon },
	{ id: 2, value: 'pointer', label: 'Pointer', icon: MousePointer2Icon },
	{ id: 3, value: 'pen', label: 'Pen', icon: PenToolIcon },
	{ id: 4, value: 'handTool', label: 'Hand tool', icon: HandIcon },
];

export function Radio11() {
	const id = useId();
	function uniqueId(suffix: string): string {
		return `radio-11-${id}-${suffix}`;
	}
	return (
		<div>
			<RadioGroup className="grid grid-cols-2 justify-between gap-3 text-sm font-medium" defaultValue="frame">
				{items.map((item, index) => (
					<div
						key={item.id}
						className="border-input has-data-[checked=true]:border-primary/50 relative flex w-full items-start gap-2 rounded-md border shadow-xs outline-none">
						<Label
							className="flex w-full items-start justify-between gap-2 p-4 has-data-[disabled=true]:cursor-not-allowed has-data-[disabled=true]:opacity-70"
							htmlFor={uniqueId('radio-11-' + item.value)}>
							<div className="flex flex-col gap-2">
								<item.icon className="size-4 opacity-60" />
								<p className="text-muted-foreground text-xs font-normal">{item.label}</p>
							</div>
							<RadioGroupItem
								className="gap-x-0"
								value={item.value}
								id={uniqueId('radio-11-' + item.value)}
								disabled={item.value === 'handTool'}>
								<div className="relative inline-flex size-4 group-[.brn-radio-disabled]:cursor-not-allowed group-[.brn-radio-disabled]:opacity-50">
									<div className="border-input bg-background absolute inset-0 scale-100 rounded-full border transition-transform duration-100 ease-out group-[.brn-radio-checked]:scale-[0.375] motion-reduce:transition-none" />
									<div className="border-input ring-offset-background group-[.brn-radio-checked]:border-primary group-[.brn-radio-checked]:bg-primary group-[.cdk-keyboard-focused]:ring-ring hover:border-primary/60 aspect-square rounded-full border bg-transparent transition-all duration-100 ease-out group-[.cdk-keyboard-focused]:ring-2 group-[.cdk-keyboard-focused]:ring-offset-2 motion-reduce:transition-none" />
								</div>
							</RadioGroupItem>
						</Label>
					</div>
				))}
			</RadioGroup>
		</div>
	);
}
