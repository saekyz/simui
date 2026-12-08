import { Button } from '@/components/ui/button';
import {
	Command,
	CommandEmpty,
	CommandGroup,
	CommandInput,
	CommandItem,
	CommandList,
	CommandSeparator,
} from '@/components/ui/command';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { cn } from '@/lib/utils';
import type { Preset } from '@features/theme-editor/playground/data/presets';
import { CheckIcon, ChevronsUpDownIcon } from 'lucide-react';
import { useState } from 'react';

export function PresetSelector({ presets }: { presets: Preset[] }) {
	const [selectedPreset, setSelectedPreset] = useState<Preset | undefined>(undefined);
	const [open, setOpen] = useState(false);
	return (
		<>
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
									<CommandItem
										key={preset.id}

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
									</CommandItem>
								))}
							</CommandGroup>
							<CommandSeparator />
						</CommandList>
						<CommandEmpty>No results found.</CommandEmpty>
					</Command>
				</PopoverContent>
			</Popover>
		</>
	);
}
