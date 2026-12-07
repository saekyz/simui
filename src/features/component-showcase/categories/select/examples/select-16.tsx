import { Field, FieldGroup, FieldLabel } from '@/components/ui/field';
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { ClockIcon } from 'lucide-react';

export function Select16() {
	return (
		<div className="w-full max-w-[350px]">
			<FieldGroup>
				<Field className="gap-2">
					<FieldLabel htmlFor="select-16">Select with icon</FieldLabel>
					<Select>
						<SelectTrigger className="relative w-full ps-9" id="select-16">
							<div className="text-muted-foreground/80 pointer-events-none absolute inset-y-0 start-0 flex items-center justify-center ps-3 group-has-[select[disabled]]:opacity-50">
								<ClockIcon className="size-4" style={{ '--%NS%ng-icon__size': '16px' }} />
							</div>
							<SelectValue placeholder="Select a timeslot" />
						</SelectTrigger>
						<SelectContent>
							<SelectGroup>
								<SelectItem value="1">00:00 AM - 11:59 PM</SelectItem>
								<SelectItem value="2">01:00 AM - 12:59 PM</SelectItem>
								<SelectItem value="3">02:00 AM - 01:59 PM</SelectItem>
								<SelectItem value="4">03:00 AM - 02:59 PM</SelectItem>
							</SelectGroup>
						</SelectContent>
					</Select>
				</Field>
			</FieldGroup>
		</div>
	);
}
