import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { RiStarFill } from '@remixicon/react';
import { useId } from 'react';

export function Radio06() {
	const id = useId();
	function uniqueId(suffix: string): string {
		return `radio-06-${id}-${suffix}`;
	}
	return (
		<div>
			<RadioGroup className="flex flex-col gap-3 text-sm font-medium" defaultValue="6">
				<Label className="flex items-center gap-2" htmlFor={uniqueId('radio-06-1')}>
					<RadioGroupItem className="gap-x-0" value="6" id={uniqueId('radio-06-1')}>
						<div className="relative inline-flex size-4 group-[.brn-radio-disabled]:cursor-not-allowed group-[.brn-radio-disabled]:opacity-50">
							<div className="border-input bg-background absolute inset-0 scale-100 rounded-full border transition-transform duration-100 ease-out group-[.brn-radio-checked]:scale-[0.375] motion-reduce:transition-none" />
							<div className="border-input ring-offset-background group-[.brn-radio-checked]:border-primary group-[.brn-radio-checked]:bg-primary group-[.cdk-keyboard-focused]:ring-ring hover:border-primary/60 aspect-square rounded-full border bg-transparent transition-all duration-100 ease-out group-[.cdk-keyboard-focused]:ring-2 group-[.cdk-keyboard-focused]:ring-offset-2 motion-reduce:transition-none" />
						</div>
					</RadioGroupItem>
					<span className="flex items-center gap-1">
						<span className="text-sm leading-4">All reviews</span>
						<span className="text-muted-foreground text-xs leading-[inherit] font-normal">(10,480)</span>
					</span>
				</Label>
				<Label className="flex items-center gap-2" htmlFor={uniqueId('radio-06-2')}>
					<RadioGroupItem className="gap-x-0" value="5" id={uniqueId('radio-06-2')}>
						<div className="relative inline-flex size-4 group-[.brn-radio-disabled]:cursor-not-allowed group-[.brn-radio-disabled]:opacity-50">
							<div className="border-input bg-background absolute inset-0 scale-100 rounded-full border transition-transform duration-100 ease-out group-[.brn-radio-checked]:scale-[0.375] motion-reduce:transition-none" />
							<div className="border-input ring-offset-background group-[.brn-radio-checked]:border-primary group-[.brn-radio-checked]:bg-primary group-[.cdk-keyboard-focused]:ring-ring hover:border-primary/60 aspect-square rounded-full border bg-transparent transition-all duration-100 ease-out group-[.cdk-keyboard-focused]:ring-2 group-[.cdk-keyboard-focused]:ring-offset-2 motion-reduce:transition-none" />
						</div>
					</RadioGroupItem>
					<span className="flex items-center gap-1">
						<div className="text-sm leading-4 text-amber-500">
							<RiStarFill className="size-4" />
							<RiStarFill className="size-4" />
							<RiStarFill className="size-4" />
							<RiStarFill className="size-4" />
							<RiStarFill className="size-4" />
						</div>
						<span className="text-muted-foreground text-xs leading-[inherit] font-normal">(4,238)</span>
					</span>
				</Label>
				<Label className="flex items-center gap-2" htmlFor={uniqueId('radio-06-3')}>
					<RadioGroupItem className="gap-x-0" value="4" id={uniqueId('radio-06-3')}>
						<div className="relative inline-flex size-4 group-[.brn-radio-disabled]:cursor-not-allowed group-[.brn-radio-disabled]:opacity-50">
							<div className="border-input bg-background absolute inset-0 scale-100 rounded-full border transition-transform duration-100 ease-out group-[.brn-radio-checked]:scale-[0.375] motion-reduce:transition-none" />
							<div className="border-input ring-offset-background group-[.brn-radio-checked]:border-primary group-[.brn-radio-checked]:bg-primary group-[.cdk-keyboard-focused]:ring-ring hover:border-primary/60 aspect-square rounded-full border bg-transparent transition-all duration-100 ease-out group-[.cdk-keyboard-focused]:ring-2 group-[.cdk-keyboard-focused]:ring-offset-2 motion-reduce:transition-none" />
						</div>
					</RadioGroupItem>
					<span className="flex items-center gap-1">
						<div className="text-sm leading-4 text-amber-500">
							<RiStarFill className="size-4" />
							<RiStarFill className="size-4" />
							<RiStarFill className="size-4" />
							<RiStarFill className="size-4" />
							<RiStarFill className="size-4 opacity-30" />
						</div>
						<span className="text-muted-foreground text-xs leading-[inherit] font-normal">(2,435)</span>
					</span>
				</Label>
				<Label className="flex items-center gap-2" htmlFor={uniqueId('radio-06-4')}>
					<RadioGroupItem className="gap-x-0" value="3" id={uniqueId('radio-06-4')}>
						<div className="relative inline-flex size-4 group-[.brn-radio-disabled]:cursor-not-allowed group-[.brn-radio-disabled]:opacity-50">
							<div className="border-input bg-background absolute inset-0 scale-100 rounded-full border transition-transform duration-100 ease-out group-[.brn-radio-checked]:scale-[0.375] motion-reduce:transition-none" />
							<div className="border-input ring-offset-background group-[.brn-radio-checked]:border-primary group-[.brn-radio-checked]:bg-primary group-[.cdk-keyboard-focused]:ring-ring hover:border-primary/60 aspect-square rounded-full border bg-transparent transition-all duration-100 ease-out group-[.cdk-keyboard-focused]:ring-2 group-[.cdk-keyboard-focused]:ring-offset-2 motion-reduce:transition-none" />
						</div>
					</RadioGroupItem>
					<span className="flex items-center gap-1">
						<div className="text-sm leading-4 text-amber-500">
							<RiStarFill className="size-4" />
							<RiStarFill className="size-4" />
							<RiStarFill className="size-4" />
							<RiStarFill className="size-4 opacity-30" />
							<RiStarFill className="size-4 opacity-30" />
						</div>
						<span className="text-muted-foreground text-xs leading-[inherit] font-normal">(1,983)</span>
					</span>
				</Label>
				<Label className="flex items-center gap-2" htmlFor={uniqueId('radio-06-5')}>
					<RadioGroupItem className="gap-x-0" value="2" id={uniqueId('radio-06-5')}>
						<div className="relative inline-flex size-4 group-[.brn-radio-disabled]:cursor-not-allowed group-[.brn-radio-disabled]:opacity-50">
							<div className="border-input bg-background absolute inset-0 scale-100 rounded-full border transition-transform duration-100 ease-out group-[.brn-radio-checked]:scale-[0.375] motion-reduce:transition-none" />
							<div className="border-input ring-offset-background group-[.brn-radio-checked]:border-primary group-[.brn-radio-checked]:bg-primary group-[.cdk-keyboard-focused]:ring-ring hover:border-primary/60 aspect-square rounded-full border bg-transparent transition-all duration-100 ease-out group-[.cdk-keyboard-focused]:ring-2 group-[.cdk-keyboard-focused]:ring-offset-2 motion-reduce:transition-none" />
						</div>
					</RadioGroupItem>
					<span className="flex items-center gap-1">
						<div className="text-sm leading-4 text-amber-500">
							<RiStarFill className="size-4" />
							<RiStarFill className="size-4" />
							<RiStarFill className="size-4 opacity-30" />
							<RiStarFill className="size-4 opacity-30" />
							<RiStarFill className="size-4 opacity-30" />
						</div>
						<span className="text-muted-foreground text-xs leading-[inherit] font-normal">(1,389)</span>
					</span>
				</Label>
				<Label className="flex items-center gap-2" htmlFor={uniqueId('radio-06-6')}>
					<RadioGroupItem className="gap-x-0" value="1" id={uniqueId('radio-06-6')}>
						<div className="relative inline-flex size-4 group-[.brn-radio-disabled]:cursor-not-allowed group-[.brn-radio-disabled]:opacity-50">
							<div className="border-input bg-background absolute inset-0 scale-100 rounded-full border transition-transform duration-100 ease-out group-[.brn-radio-checked]:scale-[0.375] motion-reduce:transition-none" />
							<div className="border-input ring-offset-background group-[.brn-radio-checked]:border-primary group-[.brn-radio-checked]:bg-primary group-[.cdk-keyboard-focused]:ring-ring hover:border-primary/60 aspect-square rounded-full border bg-transparent transition-all duration-100 ease-out group-[.cdk-keyboard-focused]:ring-2 group-[.cdk-keyboard-focused]:ring-offset-2 motion-reduce:transition-none" />
						</div>
					</RadioGroupItem>
					<span className="flex items-center gap-1">
						<div className="text-sm leading-4 text-amber-500">
							<RiStarFill className="size-4" />
							<RiStarFill className="size-4 opacity-30" />
							<RiStarFill className="size-4 opacity-30" />
							<RiStarFill className="size-4 opacity-30" />
							<RiStarFill className="size-4 opacity-30" />
						</div>
						<span className="text-muted-foreground text-xs leading-[inherit] font-normal">(435)</span>
					</span>
				</Label>
			</RadioGroup>
		</div>
	);
}
