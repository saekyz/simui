import { Button } from '@/components/ui/button';
import {
	Command,
	CommandEmpty,
	CommandGroup,
	CommandInput,
	CommandList,
	CommandSeparator,
} from '@/components/ui/command';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { cn } from '@/lib/utils';
import { CheckIcon, ChevronsUpDownIcon } from 'lucide-react';
import { useState } from 'react';

export function PresetSelector({ presets }: { presets: Preset[] }) {
	const [selectedPreset, setSelectedPreset] = useState<Preset | undefined>(undefined);
	const [open, setOpen] = useState(false);
	return (
		<div>
			<Popover open={open} onOpenChange={setOpen}>
				<PopoverTrigger asChild>
					<Button
						className="w-[300px] flex-1 justify-between md:max-w-[200px] lg:max-w-[300px]"
						id="select-preset"
						variant="outline">
						{selectedPreset ? selectedPreset?.name : 'Load a preset...'} <ChevronsUpDownIcon className="size-4" />
					</Button>
				</PopoverTrigger>
				<PopoverContent className="w-[300px] p-0" sideOffset={5}>
					<Command>
						<CommandInput placeholder="Search Presets" />
						<CommandList>
							<CommandGroup heading={<>Examples</>}>
								{presets.map((preset, index) => (
									<button
										key={preset.id}
										hlmCommandItem=""
										value={preset.id}
										onClick={() => {
											setSelectedPreset(preset);
											setOpen(false);
										}}>
										{preset.name}{' '}
										<CheckIcon
											className={cn('ml-auto size-4', {
												'opacity-0': selectedPreset?.id !== preset.id,
												'opacity-100': selectedPreset?.id === preset.id,
											})}
										/>
									</button>
								))}
							</CommandGroup>
							<CommandSeparator />
						</CommandList>
						<CommandEmpty>
							<CommandEmpty>No results found.</CommandEmpty>
						</CommandEmpty>
					</Command>
				</PopoverContent>
			</Popover>
		</div>
	);
}
