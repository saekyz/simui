import { InputGroup, InputGroupAddon, InputGroupInput } from '@/components/ui/input-group';
import { Label } from '@/components/ui/label';
import { EuroIcon } from 'lucide-react';

export function Input13() {
	return (
		<div className="w-full max-w-[350px]">
			<Label className="mb-2 text-sm" htmlFor="input-13">
				Input with inline add-ons
			</Label>
			<InputGroup>
				<InputGroupInput id="input-13" type="text" placeholder="0.00" />
				<InputGroupAddon>
					<EuroIcon />
				</InputGroupAddon>
				<InputGroupAddon align="inline-end">
					<div className="text-muted-foreground/80 text-sm font-normal">EUR</div>
				</InputGroupAddon>
			</InputGroup>
		</div>
	);
}
