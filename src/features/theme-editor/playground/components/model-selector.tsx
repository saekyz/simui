import { Button } from '@/components/ui/button';
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from '@/components/ui/command';
import { labelClass } from '@/components/ui/label';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { cn } from '@/lib/utils';
import type { Model, ModelType } from '@features/theme-editor/playground/data/models';
import { CheckIcon, ChevronsUpDownIcon } from 'lucide-react';
import { useState } from 'react';

export function ModelSelector({ models, types }: { models: Model[]; types: ModelType[] }) {
	const [selectedModel, setSelectedModel] = useState<Model | null>(null);
	const [open, setOpen] = useState(false);
	function getModelsByType(type: ModelType): Model[] {
		return models.filter((model) => model.type === type);
	}
	return (
		<div className="grid gap-3">
			<span className={cn(labelClass)}>Model</span>
			<Popover open={open} onOpenChange={setOpen}>
				<PopoverTrigger asChild>
					<Button className="w-full flex-1 justify-between" id="select-preset" variant="outline">
						{selectedModel ? selectedModel?.name : 'Load a model...'} <ChevronsUpDownIcon className="size-4" />
					</Button>
				</PopoverTrigger>
				<PopoverContent className="w-full p-0" sideOffset={5}>
					<Command>
						<CommandInput placeholder="Search Models" />
						<CommandList>
							{types.map((type, index) => (
								<CommandGroup key={type} heading={<>{type}</>}>
									{getModelsByType(type).map((model, index) => (
										<CommandItem
											key={model.id}

											value={model.id}
											onClick={() => {
												setSelectedModel(model);
												setOpen(false);
											}}>
											{model.name}{' '}
											<CheckIcon
												className={cn('ml-auto size-4', {
													'opacity-0': selectedModel?.id !== model.id,
													'opacity-100': selectedModel?.id === model.id,
												})}
											/>
										</CommandItem>
									))}
								</CommandGroup>
							))}
						</CommandList>
						<CommandEmpty>No results found.</CommandEmpty>
					</Command>
				</PopoverContent>
			</Popover>
		</div>
	);
}
