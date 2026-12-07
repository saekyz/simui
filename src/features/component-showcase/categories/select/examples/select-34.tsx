import { Button } from '@/components/ui/button';
import {
	Command,
	CommandEmpty,
	CommandGroup,
	CommandInput,
	CommandList,
	CommandSeparator,
} from '@/components/ui/command';
import { Field, FieldGroup, FieldLabel } from '@/components/ui/field';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { cn } from '@/lib/utils';
import { CheckIcon, ChevronDownIcon, PlusIcon } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

interface Option {
	value: string;
	label: string;
}
const frameworks: Option[] = [
	{ label: 'SimUI', value: 'simui' },
	{ label: 'Spartan UI', value: 'spartanui' },
];

export function Select34() {
	const triggerBtn34Ref = useRef<HTMLButtonElement>(null);
	// TODO inject: private readonly destroyRef = inject(DestroyRef);
	const [triggerWidth, setTriggerWidth] = useState(0);
	const [currentFramework, setCurrentFramework] = useState<Option | undefined>(frameworks[0]);
	const [state, setState] = useState<'closed' | 'open'>('closed');
	function stateChanged(state: 'open' | 'closed'): void {
		setState(state);
	}
	function commandSelected(framework: Option): void {
		setState('closed');
		if (currentFramework?.value === framework.value) {
			setCurrentFramework(undefined);
		} else {
			setCurrentFramework(framework);
		}
	}
	useEffect(() => {
		// TODO constructor

		afterNextRender(() => {
			const el = triggerBtn34Ref.current;
			setTriggerWidth(el.offsetWidth);
			const observer = new ResizeObserver(() => setTriggerWidth(el.offsetWidth));
			observer.observe(el);
			destroyRef.onDestroy(() => observer.disconnect());
		});
	}, []);
	return (
		<div className="w-full max-w-[350px]">
			<FieldGroup>
				<Field className="gap-2">
					<FieldLabel htmlFor="select-34">Select with search and button</FieldLabel>
					<Popover
						open={state === 'open'}
						onOpenChange={(isOpen) => {
							const event = isOpen ? 'open' : 'closed';
							stateChanged(event);
						}}>
						<PopoverTrigger asChild>
							<Button
								className={cn(
									'border-input bg-background hover:bg-background w-full justify-between px-3 font-normal outline-offset-0 outline-none focus-visible:outline-[3px]',
									!currentFramework && 'text-muted-foreground',
								)}
								id="select-34"
								variant="outline"
								onClick={() => setState('open')}
								ref={triggerBtn34Ref}>
								{currentFramework ? currentFramework?.label : 'Select framework...'}{' '}
								<ChevronDownIcon className="text-muted-foreground/80 size-4 shrink-0" />
							</Button>
						</PopoverTrigger>
						<PopoverContent asChild>
							<Command className="gap-0 p-0" style={{ width: `${triggerWidth}px` }}>
								<CommandInput placeholder="Search framework" />
								<CommandSeparator className="mt-1" />
								<CommandEmpty>
									<CommandEmpty>No results found.</CommandEmpty>
								</CommandEmpty>
								<CommandList>
									<CommandGroup>
										{frameworks.map((framework, index) => (
											<button
												key={framework}
												hlmCommandItem=""
												value={framework.value}
												onSelected={() => commandSelected(framework)}>
												<span>{framework.label}</span>
												<CheckIcon
													className={cn('ml-auto size-4', currentFramework?.value !== framework.value && 'opacity-0')}
													hlmCommandIcon
												/>
											</button>
										))}
									</CommandGroup>
									<CommandSeparator />
									<CommandGroup>
										<button hlmCommandItem="" value={'new'}>
											<PlusIcon className="size-4" />
											<span className="mr-auto">New project</span>
										</button>
									</CommandGroup>
								</CommandList>
							</Command>
						</PopoverContent>
					</Popover>
				</Field>
			</FieldGroup>
		</div>
	);
}
