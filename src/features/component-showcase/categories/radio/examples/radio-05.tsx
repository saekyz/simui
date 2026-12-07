import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { useId, useState } from 'react';

export function Radio05() {
	const id = useId();
	const [value, setValue] = useState<string>('2');
	function uniqueId(suffix: string): string {
		return `radio-05-${id}-${suffix}`;
	}
	return (
		<div>
			<RadioGroup className="flex flex-col gap-6 text-sm font-medium" value={value} onValueChange={setValue}>
				<Label className="flex items-start gap-2" htmlFor={uniqueId('radio-05-1')}>
					<RadioGroupItem className="gap-x-0" value="1" id={uniqueId('radio-05-1')}>
						<div className="relative inline-flex size-4 group-[.brn-radio-disabled]:cursor-not-allowed group-[.brn-radio-disabled]:opacity-50">
							<div className="border-input bg-background absolute inset-0 scale-100 rounded-full border transition-transform duration-100 ease-out group-[.brn-radio-checked]:scale-[0.375] motion-reduce:transition-none" />
							<div className="border-input ring-offset-background group-[.brn-radio-checked]:border-primary group-[.brn-radio-checked]:bg-primary group-[.cdk-keyboard-focused]:ring-ring hover:border-primary/60 aspect-square rounded-full border bg-transparent transition-all duration-100 ease-out group-[.cdk-keyboard-focused]:ring-2 group-[.cdk-keyboard-focused]:ring-offset-2 motion-reduce:transition-none" />
						</div>
					</RadioGroupItem>
					<div className="flex flex-col gap-2">
						<span className="flex items-center gap-1">
							<span className="text-sm leading-4">Radio with expansion</span>
							<span className="text-muted-foreground text-xs leading-[inherit] font-normal">(Sublabel)</span>
						</span>
						<p className="text-muted-foreground text-xs font-normal">
							You can use this radio with a label and a description.
						</p>
						<div
							className="grid transition-all duration-200 ease-in-out data-[state=collapsed]:grid-rows-[0fr] data-[state=collapsed]:opacity-0 data-[state=expanded]:grid-rows-[1fr] data-[state=expanded]:opacity-100 motion-reduce:transition-none"
							data-state={value === '1' ? 'expanded' : 'collapsed'}>
							<div className="pointer-events-none -m-2 overflow-hidden p-2">
								<div className="pointer-events-auto">
									<Input className="h-9 w-full" type="text" placeholder="Enter your data" />
								</div>
							</div>
						</div>
					</div>
				</Label>
				<Label className="flex items-start gap-2" htmlFor={uniqueId('radio-05-2')}>
					<RadioGroupItem className="gap-x-0" value="2" id={uniqueId('radio-05-2')}>
						<div className="relative inline-flex size-4 group-[.brn-radio-disabled]:cursor-not-allowed group-[.brn-radio-disabled]:opacity-50">
							<div className="border-input bg-background absolute inset-0 scale-100 rounded-full border transition-transform duration-100 ease-out group-[.brn-radio-checked]:scale-[0.375] motion-reduce:transition-none" />
							<div className="border-input ring-offset-background group-[.brn-radio-checked]:border-primary group-[.brn-radio-checked]:bg-primary group-[.cdk-keyboard-focused]:ring-ring hover:border-primary/60 aspect-square rounded-full border bg-transparent transition-all duration-100 ease-out group-[.cdk-keyboard-focused]:ring-2 group-[.cdk-keyboard-focused]:ring-offset-2 motion-reduce:transition-none" />
						</div>
					</RadioGroupItem>
					<div className="flex flex-col gap-2">
						<span className="flex items-center gap-1">
							<span className="text-sm leading-4">Radio without expansion</span>
							<span className="text-muted-foreground text-xs leading-[inherit] font-normal">(Sublabel)</span>
						</span>
						<p className="text-muted-foreground text-xs font-normal">This is a small radio button with a sublabel.</p>
					</div>
				</Label>
			</RadioGroup>
		</div>
	);
}
