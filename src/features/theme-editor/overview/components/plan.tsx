import { Field, FieldDescription, FieldLabel, FieldLegend, FieldSet } from '@/components/ui/field';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';

export function Plan() {
	return (
		<div className="w-full max-w-md">
			<FieldSet>
				<FieldLegend>Subscription Plan</FieldLegend>
				<FieldDescription>Yearly and lifetime plans offer significant savings.</FieldDescription>
				<RadioGroup defaultValue="monthly">
					<Field orientation="horizontal">
						<RadioGroupItem value="monthly" id="plan-monthly" />
						<FieldLabel className="font-normal" htmlFor="plan-monthly">
							Monthly ($9.99/month)
						</FieldLabel>
					</Field>
					<Field orientation="horizontal">
						<RadioGroupItem value="yearly" id="plan-yearly" />
						<FieldLabel className="font-normal" htmlFor="plan-yearly">
							Yearly ($99.99/year)
						</FieldLabel>
					</Field>
					<Field orientation="horizontal">
						<RadioGroupItem value="lifetime" id="plan-lifetime" />
						<FieldLabel className="font-normal" htmlFor="plan-lifetime">
							Lifetime ($299.99/lifetime)
						</FieldLabel>
					</Field>
				</RadioGroup>
			</FieldSet>
		</div>
	);
}
