import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { useId } from 'react';

export function Radio04() {
	const id = useId();
	function uniqueId(suffix: string): string {
		return `radio-04-${id}-${suffix}`;
	}
	return (
		<div>
			<RadioGroup className="flex flex-col gap-6 text-sm font-medium" defaultValue="1">
				<Label className="flex items-start gap-2" htmlFor={uniqueId('radio-04-1')}>
					<RadioGroupItem className="gap-x-0" value="1" id={uniqueId('radio-04-1')}>
						<div className="relative inline-flex size-4 group-data-disabled:cursor-not-allowed group-data-disabled:opacity-50">
							<div className="border-input bg-background absolute inset-0 scale-100 rounded-full border transition-transform duration-100 ease-out group-data-[state=checked]:scale-[0.375] motion-reduce:transition-none" />
							<div className="border-input ring-offset-background group-data-[state=checked]:border-primary group-data-[state=checked]:bg-primary group-focus-visible:ring-ring hover:border-primary/60 aspect-square rounded-full border bg-transparent transition-all duration-100 ease-out group-focus-visible:ring-2 group-focus-visible:ring-offset-2 motion-reduce:transition-none" />
						</div>
					</RadioGroupItem>
					<div className="flex flex-col gap-2">
						<span className="flex items-center gap-1">
							<span className="text-sm leading-4">Small</span>
							<span className="text-muted-foreground text-xs leading-[inherit] font-normal">(Sublabel)</span>
						</span>
						<p className="text-muted-foreground text-xs font-normal">This is a small radio button with a sublabel.</p>
					</div>
				</Label>
				<Label className="flex items-start gap-2" htmlFor={uniqueId('radio-04-2')}>
					<RadioGroupItem className="gap-x-0" value="2" id={uniqueId('radio-04-2')}>
						<div className="relative inline-flex size-4 group-data-disabled:cursor-not-allowed group-data-disabled:opacity-50">
							<div className="border-input bg-background absolute inset-0 scale-100 rounded-full border transition-transform duration-100 ease-out group-data-[state=checked]:scale-[0.375] motion-reduce:transition-none" />
							<div className="border-input ring-offset-background group-data-[state=checked]:border-primary group-data-[state=checked]:bg-primary group-focus-visible:ring-ring hover:border-primary/60 aspect-square rounded-full border bg-transparent transition-all duration-100 ease-out group-focus-visible:ring-2 group-focus-visible:ring-offset-2 motion-reduce:transition-none" />
						</div>
					</RadioGroupItem>
					<div className="flex flex-col gap-2">
						<span className="flex items-center gap-1">
							<span className="text-sm leading-4">Large</span>
							<span className="text-muted-foreground text-xs leading-[inherit] font-normal">(Sublabel)</span>
						</span>
						<p className="text-muted-foreground text-xs font-normal">This is a small radio button with a sublabel.</p>
					</div>
				</Label>
			</RadioGroup>
		</div>
	);
}
