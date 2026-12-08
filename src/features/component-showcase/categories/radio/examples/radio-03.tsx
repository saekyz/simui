import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { useId } from 'react';

export function Radio03() {
	const id = useId();
	function uniqueId(suffix: string): string {
		return `radio-03-${id}-${suffix}`;
	}
	return (
		<div>
			<RadioGroup className="flex flex-col gap-3 text-sm font-medium" defaultValue="1" disabled>
				<Label className="flex items-center gap-2" htmlFor={uniqueId('radio-03-1')}>
					<RadioGroupItem className="gap-x-0" value="1" id={uniqueId('radio-03-1')}>
						<div className="relative inline-flex size-4 group-data-disabled:cursor-not-allowed group-data-disabled:opacity-50">
							<div className="border-input bg-background absolute inset-0 scale-100 rounded-full border transition-transform duration-100 ease-out group-data-[state=checked]:scale-[0.375] motion-reduce:transition-none" />
							<div className="border-input ring-offset-background group-data-[state=checked]:border-primary group-data-[state=checked]:bg-primary group-focus-visible:ring-ring hover:border-primary/60 aspect-square rounded-full border bg-transparent transition-all duration-100 ease-out group-focus-visible:ring-2 group-focus-visible:ring-offset-2 motion-reduce:transition-none" />
						</div>
					</RadioGroupItem>{' '}
					Option 1
				</Label>
				<Label className="flex items-center gap-2" htmlFor={uniqueId('radio-03-2')}>
					<RadioGroupItem className="gap-x-0" value="2" id={uniqueId('radio-03-2')}>
						<div className="relative inline-flex size-4 group-data-disabled:cursor-not-allowed group-data-disabled:opacity-50">
							<div className="border-input bg-background absolute inset-0 scale-100 rounded-full border transition-transform duration-100 ease-out group-data-[state=checked]:scale-[0.375] motion-reduce:transition-none" />
							<div className="border-input ring-offset-background group-data-[state=checked]:border-primary group-data-[state=checked]:bg-primary group-focus-visible:ring-ring hover:border-primary/60 aspect-square rounded-full border bg-transparent transition-all duration-100 ease-out group-focus-visible:ring-2 group-focus-visible:ring-offset-2 motion-reduce:transition-none" />
						</div>
					</RadioGroupItem>{' '}
					Option 2
				</Label>
				<Label className="flex items-center gap-2" htmlFor={uniqueId('radio-03-3')}>
					<RadioGroupItem className="gap-x-0" value="3" id={uniqueId('radio-03-3')}>
						<div className="relative inline-flex size-4 group-data-disabled:cursor-not-allowed group-data-disabled:opacity-50">
							<div className="border-input bg-background absolute inset-0 scale-100 rounded-full border transition-transform duration-100 ease-out group-data-[state=checked]:scale-[0.375] motion-reduce:transition-none" />
							<div className="border-input ring-offset-background group-data-[state=checked]:border-primary group-data-[state=checked]:bg-primary group-focus-visible:ring-ring hover:border-primary/60 aspect-square rounded-full border bg-transparent transition-all duration-100 ease-out group-focus-visible:ring-2 group-focus-visible:ring-offset-2 motion-reduce:transition-none" />
						</div>
					</RadioGroupItem>{' '}
					Option 3
				</Label>
			</RadioGroup>
		</div>
	);
}
