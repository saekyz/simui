import { Button } from '@/components/ui/button';
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandList } from '@/components/ui/command';
import { Field, FieldGroup, FieldLabel } from '@/components/ui/field';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { cn } from '@/lib/utils';
import { CheckIcon, ChevronDownIcon } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

interface Option {
	value: string;
	label: string;
}
const timezones = Intl.supportedValuesOf('timeZone');

export function Select35() {
	const triggerBtn35Ref = useRef<HTMLButtonElement>(null);
	// TODO inject: private readonly destroyRef = inject(DestroyRef);
	const [triggerWidth, setTriggerWidth] = useState(0);
	const [state, setState] = useState<'closed' | 'open'>('closed');
	const [currentTimezone, setCurrentTimezone] = useState<Option | undefined>(
		formattedTimezones.find((tz) => tz.value.includes('Saigon')),
	);
	const formattedTimezones = (() => {
		return timezones
			.map((timezone) => {
				const formatter = new Intl.DateTimeFormat('en', {
					timeZone: timezone,
					timeZoneName: 'shortOffset',
				});
				const parts = formatter.formatToParts(new Date());
				const offset = parts.find((part) => part.type === 'timeZoneName')?.value || '';
				const modifiedOffset = offset === 'GMT' ? 'GMT+0' : offset;
				return {
					label: `(${modifiedOffset}) ${timezone.replaceAll('_', ' ')}`,
					numericOffset: Number.parseInt(offset.replace('GMT', '').replace('+', '') || '0', 10),
					value: `(${modifiedOffset}) ${timezone.replaceAll('_', ' ')}`,
				};
			})
			.sort((a, b) => a.numericOffset - b.numericOffset);
	})();
	function stateChanged(state: 'open' | 'closed'): void {
		setState(state);
	}
	function commandSelected(timezone: Option): void {
		setState('closed');
		if (currentTimezone?.value === timezone.value) {
			setCurrentTimezone(undefined);
		} else {
			setCurrentTimezone(timezone);
		}
	}
	useEffect(() => {
		// TODO constructor

		afterNextRender(() => {
			const el = triggerBtn35Ref.current;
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
					<FieldLabel htmlFor="select-35">Timezone select with search</FieldLabel>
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
									!currentTimezone && 'text-muted-foreground',
								)}
								id="select-35"
								variant="outline"
								onClick={() => setState('open')}
								ref={triggerBtn35Ref}>
								{currentTimezone ? currentTimezone?.label : 'Select timezone'}{' '}
								<ChevronDownIcon className="text-muted-foreground/80 size-4 shrink-0" />
							</Button>
						</PopoverTrigger>
						<PopoverContent asChild>
							<Command className="gap-0 p-0" style={{ width: `${triggerWidth}px` }}>
								<CommandInput placeholder="Search timezone..." />
								<CommandEmpty>
									<CommandEmpty>No results found.</CommandEmpty>
								</CommandEmpty>
								<CommandList>
									<CommandGroup>
										{formattedTimezones.map((timezone, index) => (
											<button
												key={timezone}
												hlmCommandItem=""
												value={timezone.value}
												onSelected={() => commandSelected(timezone)}>
												<span className="truncate">{timezone.label}</span>
												<CheckIcon
													className={cn('ml-auto size-4', currentTimezone?.value !== timezone.value && 'opacity-0')}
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
