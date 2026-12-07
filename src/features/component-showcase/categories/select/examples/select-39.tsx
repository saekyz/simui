import { Command, CommandEmpty, CommandGroup, CommandList } from '@/components/ui/command';
import { Field, FieldGroup, FieldLabel } from '@/components/ui/field';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { cn } from '@/lib/utils';
import { CheckIcon, XIcon } from 'lucide-react';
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

export function Select39() {
	const triggerBtn39Ref = useRef<HTMLButtonElement>(null);
	// TODO inject: private readonly destroyRef = inject(DestroyRef);
	const [filterValue, setFilterValue] = useState<string>('');
	const [triggerWidth, setTriggerWidth] = useState(0);
	const [currentFramework, setCurrentFramework] = useState<Option[] | undefined>([frameworks[0]]);
	const [state, setState] = useState<'closed' | 'open'>('closed');
	const displayedFrameworks = frameworks.filter(
		(framework) => !isSelected(framework) && framework.label.toLowerCase().includes(filterValue.toLowerCase()),
	);
	function isSelected(framework: Option): boolean {
		return currentFramework?.some((f) => f.value === framework.value) ?? false;
	}
	function stateChanged(state: 'open' | 'closed'): void {
		setState(state);
	}
	function commandSelected(framework: Option): void {
		const currentFramework = currentFramework;
		const isValueExist = currentFramework?.some((f) => f.value.toLowerCase() === framework.value.toLowerCase());
		if (!isValueExist) {
			const newFramework: Option = { ...framework };
			setCurrentFramework([...(currentFramework ?? []), newFramework]);
		} else {
			setCurrentFramework(currentFramework?.filter((f) => f.value.toLowerCase() !== framework.value.toLowerCase()));
		}
	}
	function removeFramework(value: string): void {
		setCurrentFramework(currentFramework?.filter((framework) => framework.value !== value));
	}
	function handleBackspace(): void {
		if (filterValue) {
			return;
		}
		const currentFramework = currentFramework;
		if (currentFramework && currentFramework.length > 0) {
			currentFramework.pop();
			setCurrentFramework([...currentFramework]);
		}
	}
	useEffect(() => {
		// TODO constructor

		afterNextRender(() => {
			const el = triggerBtn39Ref.current;
			setTriggerWidth(el.offsetWidth);
			const observer = new ResizeObserver(() => {
				setTriggerWidth(el.offsetWidth);
				if (state === 'open') {
					window.dispatchEvent(new Event('resize'));
				}
			});
			observer.observe(el);
			destroyRef.onDestroy(() => observer.disconnect());
		});
	}, []);
	return (
		<div className="w-full max-w-[350px]">
			<FieldGroup>
				<Field className="gap-2">
					<FieldLabel htmlFor="select-39">Multiple select with dynamic options</FieldLabel>
					<Popover
						open={state === 'open'}
						onOpenChange={(isOpen) => {
							const event = isOpen ? 'open' : 'closed';
							stateChanged(event);
						}}>
						<PopoverTrigger asChild>
							<button
								className={cn('w-full', !currentFramework && 'text-muted-foreground')}
								id="select-39"
								variant="outline"
								onClick={() => setState('open')}
								ref={triggerBtn39Ref}>
								<div className="border-input bg-background focus-within:border-ring focus-within:ring-ring/50 has-aria-invalid:ring-destructive/20 dark:has-aria-invalid:ring-destructive/40 has-aria-invalid:border-destructive ease relative rounded-md border shadow-xs transition-[color,box-shadow] duration-150 outline-none focus-within:ring-[3px] has-disabled:pointer-events-none has-disabled:cursor-not-allowed has-disabled:opacity-50 has-[input:is(:disabled)]:*:pointer-events-none motion-reduce:transition-none">
									<div className="flex flex-row flex-wrap gap-1 p-1">
										{currentFramework.map((framework, index) => (
											<span
												key={framework.value}
												className="text-secondary-foreground animate-fadeIn bg-background border-input hover:bg-background relative inline-flex h-7 cursor-default items-center rounded-md border border-solid ps-2 pe-7 pl-2 text-xs font-medium transition-all disabled:cursor-not-allowed disabled:opacity-50 motion-reduce:animate-none motion-reduce:transition-none">
												{framework.label}{' '}
												<button
													className="focus-visible:border-ring focus-visible:ring-ring/50 text-muted-foreground/80 hover:text-foreground ease absolute -inset-y-px -end-px flex size-7 items-center justify-center rounded-md rounded-s-none rounded-e-md p-0 text-sm font-medium whitespace-nowrap transition-[color,box-shadow] duration-150 outline-none hover:bg-transparent focus-visible:ring-[3px] focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50 motion-reduce:transition-none"
													onClick={(event) => {
														removeFramework(framework.value);
														event.stopPropagation();
													}}>
													<XIcon className="size-4" />
												</button>
											</span>
										))}
										<input
											className="border-input placeholder:text-muted-foreground flex h-7 w-full min-w-20 flex-1 rounded-md border-0 bg-transparent px-2 py-1 text-sm shadow-none transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium focus-visible:ring-0 focus-visible:ring-transparent focus-visible:ring-offset-0 focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50 motion-reduce:transition-none"
											id="input-55"
											type="text"
											placeholder="Add framework"
											ngModel={filterValue}
											onChange={(e) => {
												const event = e.target.value;
												setFilterValue(event);
											}}
											onKeyDown={(event) => {
												if (event.key === 'Backspace') {
													handleBackspace();
												}
											}}
										/>
									</div>
								</div>
							</button>
						</PopoverTrigger>
						<PopoverContent asChild>
							<Command className="p-0" style={{ width: `${triggerWidth}px` }}>
								<CommandEmpty>
									<CommandEmpty>No results found.</CommandEmpty>
								</CommandEmpty>
								<CommandList autoFocus>
									<CommandGroup>
										{displayedFrameworks.map((framework, index) => (
											<button
												key={framework.value}
												hlmCommandItem=""
												value={framework.value}
												onSelected={() => commandSelected(framework)}>
												<span>{framework.label}</span>
												<CheckIcon
													className={cn('ml-auto size-4', !isSelected(framework) && 'opacity-0')}
													hlmCommandIcon
												/>
											</button>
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
