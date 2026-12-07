import { Button } from '@/components/ui/button';
import { ButtonGroup } from '@/components/ui/button-group';
import { InputGroup, InputGroupAddon, InputGroupButton, InputGroupInput } from '@/components/ui/input-group';
import { AudioLinesIcon, PlusIcon } from 'lucide-react';
import { useState } from 'react';

export function ButtonGroupInputGroup() {
	const [_enableVoiceMode, setEnableVoiceMode] = useState(false);
	return (
		<div>
			<ButtonGroup className="w-full [--radius:9999rem]">
				<ButtonGroup>
					<Button variant="outline" size="icon">
						<PlusIcon className="size-4" />
					</Button>
				</ButtonGroup>
				<ButtonGroup className="flex-1">
					<InputGroup>
						<InputGroupInput placeholder="Send a message" />
						<InputGroupAddon align="inline-end">
							<InputGroupButton
								className="data-[active=true]:bg-primary data-[active=true]:text-primary-foreground"
								size="icon-xs"
								data-active={_enableVoiceMode}
								onClick={() => setEnableVoiceMode(!_enableVoiceMode)}>
								<AudioLinesIcon className="size-4" />
							</InputGroupButton>
						</InputGroupAddon>
					</InputGroup>
				</ButtonGroup>
			</ButtonGroup>
		</div>
	);
}
