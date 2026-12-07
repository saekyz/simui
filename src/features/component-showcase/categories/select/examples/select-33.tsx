import { Button } from '@/components/ui/button';
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from '@/components/ui/command';
import { Field, FieldGroup, FieldLabel } from '@/components/ui/field';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { cn } from '@/lib/utils';
import { CheckIcon, ChevronDownIcon } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

interface Option {
	value: string;
	label: string;
}
const frameworks: Option[] = [
	{ label: 'Angular', value: 'angular' },
	{ label: 'Next.js', value: 'next.js' },
	{ label: 'SvelteKit', value: 'sveltekit' },
	{ label: 'Nuxt.js', value: 'nuxt.js' },
	{ label: 'Remix', value: 'remix' },
	{ label: 'Astro', value: 'astro' },
	{ label: 'Vue.js', value: 'vue' },
	{ label: 'React', value: 'react' },
	{ label: 'Ember.js', value: 'ember' },
	{ label: 'Gatsby', value: 'gatsby' },
	{ label: 'Eleventy', value: 'eleventy' },
	{ label: 'SolidJS', value: 'solid' },
	{ label: 'Preact', value: 'preact' },
	{ label: 'Qwik', value: 'qwik' },
	{ label: 'Alpine.js', value: 'alpine' },
	{ label: 'Lit', value: 'lit' },
];

export function Select33() {
	const triggerBtn33Ref = useRef<HTMLButtonElement>(null);
	// TODO inject: private readonly destroyRef = inject(DestroyRef);
	const [triggerWidth, setTriggerWidth] = useState(0);
	const [currentFramework, setCurrentFramework] = useState<Option | undefined>(undefined);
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
		const el = triggerBtn33Ref.current;
		if (!el) return;
		setTriggerWidth(el.offsetWidth);
		const observer = new ResizeObserver(() => setTriggerWidth(el.offsetWidth));
		observer.observe(el);
		return () => observer.disconnect();
	}, []);
	return (
		<div className="w-full max-w-[350px]">
			<FieldGroup>
				<Field className="gap-2">
					<FieldLabel htmlFor="select-33">Select with search</FieldLabel>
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
								id="select-33"
								variant="outline"
								onClick={() => setState('open')}
								ref={triggerBtn33Ref}>
								{currentFramework ? currentFramework?.label : 'Select framework...'}{' '}
								<ChevronDownIcon className="text-muted-foreground/80 size-4 shrink-0" />
							</Button>
						</PopoverTrigger>
						<PopoverContent asChild>
							<Command className="gap-0 p-0" style={{ width: `${triggerWidth}px` }}>
								<CommandInput placeholder="Search framework..." />
								<CommandEmpty>No results found.</CommandEmpty>
								<CommandList>
									<CommandGroup>
										{frameworks.map((framework, index) => (
											<CommandItem
												key={framework.value}

												value={framework.value}
												onSelect={() => commandSelected(framework)}>
												<span>{framework.label}</span>
												<CheckIcon
													className={cn('ml-auto size-4', currentFramework?.value !== framework.value && 'opacity-0')}
												/>
											</CommandItem>
										))}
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
