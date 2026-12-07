import { Button } from '@/components/ui/button';
import { ButtonGroup } from '@/components/ui/button-group';
import { InputGroup, InputGroupInput } from '@/components/ui/input-group';
import { Label } from '@/components/ui/label';
import { DownloadIcon } from 'lucide-react';

export function Input17() {
	return (
		<div className="w-full max-w-[350px]">
			<Label className="mb-2 text-sm" htmlFor="input-17">
				Input with end icon button
			</Label>
			<ButtonGroup className="w-full">
				<InputGroup>
					<InputGroupInput id="input-17" type="text" placeholder="Media link" />
				</InputGroup>
				<Button variant="outline" aria-label="Download" align="end" size="icon">
					<DownloadIcon />
				</Button>
			</ButtonGroup>
		</div>
	);
}
