import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import {
	Field,
	FieldDescription,
	FieldGroup,
	FieldLabel,
	FieldLegend,
	FieldSeparator,
	FieldSet,
} from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';

const instanceId = Math.random().toString(36).substring(2, 9);

export function FieldDemo() {
	function uniqueId(suffix: string): string {
		return `field-${instanceId}-${suffix}`;
	}
	return (
		<div className="h-fit w-full rounded-lg border p-6">
			<form>
				<FieldGroup>
					<FieldSet>
						<FieldLegend>Payment Method</FieldLegend>
						<FieldDescription>All transactions are secure and encrypted</FieldDescription>
						<FieldGroup>
							<Field>
								<FieldLabel htmlFor={uniqueId('name-on-card')}>Name on card</FieldLabel>
								<Input placeholder="John Doe" id={uniqueId('name-on-card')} />
							</Field>
							<div className="grid grid-cols-3 gap-4">
								<Field className="col-span-2">
									<FieldLabel htmlFor={uniqueId('card-number')}>Card number</FieldLabel>
									<Input placeholder="1234 1234 1234 1234" id={uniqueId('card-number')} />
									<FieldDescription>Enter your 16-digit card number.</FieldDescription>
								</Field>
								<Field>
									<FieldLabel htmlFor={uniqueId('cvv')}>CVV</FieldLabel>
									<Input placeholder="123" id={uniqueId('cvv')} />
								</Field>
							</div>
							<div className="grid grid-cols-2 gap-4">
								<Field>
									<FieldLabel htmlFor={uniqueId('exp-month--trigger')}>Month</FieldLabel>
									<Select className="inline-block">
										<SelectTrigger
											className="w-full"
											value="01"
											id={uniqueId('exp-month--trigger')}
											id={uniqueId('exp-month')}>
											<SelectValue placeholder="MM" />
										</SelectTrigger>
										<SelectContent>
											<SelectGroup>
												<SelectItem value="01">01</SelectItem>
												<SelectItem value="02">02</SelectItem>
												<SelectItem value="03">03</SelectItem>
												<SelectItem value="04">04</SelectItem>
												<SelectItem value="05">05</SelectItem>
												<SelectItem value="06">06</SelectItem>
												<SelectItem value="07">07</SelectItem>
												<SelectItem value="08">08</SelectItem>
												<SelectItem value="09">09</SelectItem>
												<SelectItem value="10">10</SelectItem>
												<SelectItem value="11">11</SelectItem>
												<SelectItem value="12">12</SelectItem>
											</SelectGroup>
										</SelectContent>
									</Select>
								</Field>
								<Field>
									<FieldLabel htmlFor={uniqueId('exp-year--trigger')}>Year</FieldLabel>
									<Select className="inline-block">
										<SelectTrigger className="w-full" id={uniqueId('exp-year--trigger')} id={uniqueId('exp-year')}>
											<SelectValue placeholder="YYYY" />
										</SelectTrigger>
										<SelectContent>
											<SelectGroup>
												<SelectItem value="2024">2024</SelectItem>
												<SelectItem value="2025">2025</SelectItem>
												<SelectItem value="2026">2026</SelectItem>
												<SelectItem value="2027">2027</SelectItem>
												<SelectItem value="2028">2028</SelectItem>
												<SelectItem value="2029">2029</SelectItem>
											</SelectGroup>
										</SelectContent>
									</Select>
								</Field>
							</div>
						</FieldGroup>
					</FieldSet>
					<FieldSeparator />
					<FieldSet>
						<FieldLegend>Billing Address</FieldLegend>
						<FieldDescription>The billing address associated with your payment method</FieldDescription>
						<FieldGroup>
							<Field orientation="horizontal">
								<Checkbox id={uniqueId('billing-address')} checked={true} />
								<FieldLabel htmlFor={uniqueId('billing-address')}>Same as shipping address.</FieldLabel>
							</Field>
						</FieldGroup>
					</FieldSet>
					<FieldSet>
						<FieldGroup>
							<Field>
								<FieldLabel htmlFor={uniqueId('comments')}>Comments</FieldLabel>
								<Textarea id={uniqueId('comments')} />
							</Field>
						</FieldGroup>
					</FieldSet>
					<FieldSeparator />
					<FieldSet>
						<FieldLegend>Subscription Plan</FieldLegend>
						<FieldDescription>Yearly and lifetime plans offer significant savings.</FieldDescription>
						<RadioGroup defaultValue="monthly">
							<Field orientation="horizontal">
								<RadioGroupItem value="monthly" id={uniqueId('plan-monthly')} />
								<FieldLabel className="font-normal" htmlFor={uniqueId('plan-monthly')}>
									Monthly ($9.99/month)
								</FieldLabel>
							</Field>
							<Field orientation="horizontal">
								<RadioGroupItem value="yearly" id={uniqueId('plan-yearly')} />
								<FieldLabel className="font-normal" htmlFor={uniqueId('plan-yearly')}>
									Yearly ($99.99/year)
								</FieldLabel>
							</Field>
							<Field orientation="horizontal">
								<RadioGroupItem value="lifetime" id={uniqueId('plan-lifetime')} />
								<FieldLabel className="font-normal" htmlFor={uniqueId('plan-lifetime')}>
									Lifetime ($299.99/lifetime)
								</FieldLabel>
							</Field>
						</RadioGroup>
					</FieldSet>
					<FieldSeparator />
					<FieldSet>
						<FieldLegend>Save your payment method</FieldLegend>
						<FieldDescription>Save your payment method for faster checkout and easier management.</FieldDescription>
						<FieldGroup data-slot="checkbox-group">
							<Field orientation="horizontal">
								<Checkbox id={uniqueId('save-payment-method')} checked={true} />
								<FieldLabel className="font-normal" htmlFor={uniqueId('save-payment-method')}>
									Allow website to save my payment method
								</FieldLabel>
							</Field>
						</FieldGroup>
					</FieldSet>
					<FieldSeparator />
					<Field orientation="horizontal">
						<Button>Submit</Button>
						<Button variant="outline">Cancel</Button>
					</Field>
				</FieldGroup>
			</form>
		</div>
	);
}
