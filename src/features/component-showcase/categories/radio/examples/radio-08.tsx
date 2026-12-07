import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { useId } from 'react';

export function Radio08() {
	const id = useId();
	function uniqueId(suffix: string): string {
		return `radio-08-${id}-${suffix}`;
	}
	return (
		<div>
			<RadioGroup className="flex flex-col gap-3 text-sm font-medium" defaultValue="1">
				<div className="border-input has-data-[checked=true]:border-primary/50 relative flex w-full items-start gap-2 rounded-md border p-4 shadow-xs outline-none">
					<Label
						className="flex items-start gap-2 has-data-[disabled=true]:cursor-not-allowed has-data-[disabled=true]:opacity-70"
						htmlFor={uniqueId('radio-08-1')}>
						<div className="flex flex-col gap-2">
							<span className="flex items-center gap-1">
								<span className="text-sm leading-4">Small</span>
								<span className="text-muted-foreground text-xs leading-[inherit] font-normal">(Sublabel)</span>
							</span>
							<p className="text-muted-foreground text-xs font-normal">This is a small radio button with a sublabel.</p>
						</div>
						<RadioGroupItem className="gap-x-0" value="1" id={uniqueId('radio-08-1')}>
							<div className="relative inline-flex size-4 group-[.brn-radio-disabled]:cursor-not-allowed group-[.brn-radio-disabled]:opacity-50">
								<div className="border-input bg-background absolute inset-0 scale-100 rounded-full border transition-transform duration-100 ease-out group-[.brn-radio-checked]:scale-[0.375] motion-reduce:transition-none" />
								<div className="border-input ring-offset-background group-[.brn-radio-checked]:border-primary group-[.brn-radio-checked]:bg-primary group-[.cdk-keyboard-focused]:ring-ring hover:border-primary/60 aspect-square rounded-full border bg-transparent transition-all duration-100 ease-out group-[.cdk-keyboard-focused]:ring-2 group-[.cdk-keyboard-focused]:ring-offset-2 motion-reduce:transition-none" />
							</div>
						</RadioGroupItem>
					</Label>
				</div>
				<div className="border-input has-data-[checked=true]:border-primary/50 relative flex w-full items-start gap-2 rounded-md border p-4 shadow-xs outline-none">
					<Label
						className="flex items-start gap-2 has-data-[disabled=true]:cursor-not-allowed has-data-[disabled=true]:opacity-70"
						htmlFor={uniqueId('radio-08-2')}>
						<div className="flex flex-col gap-2">
							<span className="flex items-center gap-1">
								<span className="text-sm leading-4">Large</span>
								<span className="text-muted-foreground text-xs leading-[inherit] font-normal">(Sublabel)</span>
							</span>
							<p className="text-muted-foreground text-xs font-normal">This is a small radio button with a sublabel.</p>
						</div>
						<RadioGroupItem className="gap-x-0" value="2" id={uniqueId('radio-08-2')}>
							<div className="relative inline-flex size-4 group-[.brn-radio-disabled]:cursor-not-allowed group-[.brn-radio-disabled]:opacity-50">
								<div className="border-input bg-background absolute inset-0 scale-100 rounded-full border transition-transform duration-100 ease-out group-[.brn-radio-checked]:scale-[0.375] motion-reduce:transition-none" />
								<div className="border-input ring-offset-background group-[.brn-radio-checked]:border-primary group-[.brn-radio-checked]:bg-primary group-[.cdk-keyboard-focused]:ring-ring hover:border-primary/60 aspect-square rounded-full border bg-transparent transition-all duration-100 ease-out group-[.cdk-keyboard-focused]:ring-2 group-[.cdk-keyboard-focused]:ring-offset-2 motion-reduce:transition-none" />
							</div>
						</RadioGroupItem>
					</Label>
				</div>
			</RadioGroup>
		</div>
	);
}
