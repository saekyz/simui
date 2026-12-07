import { Button } from '@/components/ui/button';
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandList } from '@/components/ui/command';
import { Field, FieldGroup, FieldLabel } from '@/components/ui/field';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { cn } from '@/lib/utils';
import { CheckIcon, ChevronDownIcon } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

interface Country {
	continent: string;
	items: CountryItem[];
}

interface CountryItem {
	value: string;
	label: string;
	flag: string;
}
const countries: Country[] = [
	{
		continent: 'America',
		items: [
			{ flag: '🇺🇸', label: 'United States', value: 'unitedstates' },
			{ flag: '🇨🇦', label: 'Canada', value: 'canada' },
			{ flag: '🇲🇽', label: 'Mexico', value: 'mexico' },
		],
	},
	{
		continent: 'Africa',
		items: [
			{ flag: '🇿🇦', label: 'South Africa', value: 'southafrica' },
			{ flag: '🇳🇬', label: 'Nigeria', value: 'nigeria' },
			{ flag: '🇲🇦', label: 'Morocco', value: 'morocco' },
		],
	},
	{
		continent: 'Asia',
		items: [
			{ flag: '🇻🇳', label: 'Vietnam', value: 'vietnam' },
			{ flag: '🇯🇵', label: 'Japan', value: 'japan' },
			{ flag: '🇮🇳', label: 'India', value: 'india' },
		],
	},
	{
		continent: 'Europe',
		items: [
			{ flag: '🇬🇧', label: 'United Kingdom', value: 'unitedkingdom' },
			{ flag: '🇫🇷', label: 'France', value: 'france' },
			{ flag: '🇩🇪', label: 'Germany', value: 'germany' },
		],
	},
	{
		continent: 'Oceania',
		items: [
			{ flag: '🇦🇺', label: 'Australia', value: 'australia' },
			{ flag: '🇳🇿', label: 'New Zealand', value: 'newzealand' },
		],
	},
];

export function Select36() {
	const triggerBtn36Ref = useRef<HTMLButtonElement>(null);
	// TODO inject: private readonly destroyRef = inject(DestroyRef);
	const [currentCountry, setCurrentCountry] = useState<CountryItem | undefined>(undefined);
	const [state, setState] = useState<'closed' | 'open'>('closed');
	const [triggerWidth, setTriggerWidth] = useState(0);
	function stateChanged(state: 'open' | 'closed'): void {
		setState(state);
	}
	function commandSelected(country: CountryItem): void {
		setState('closed');
		if (currentCountry?.value === country.value) {
			setCurrentCountry(undefined);
		} else {
			setCurrentCountry(country);
		}
	}
	useEffect(() => {
		// TODO constructor

		afterNextRender(() => {
			const el = triggerBtn36Ref.current;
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
					<FieldLabel htmlFor="select-36">Select country with search</FieldLabel>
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
									!currentCountry && 'text-muted-foreground',
								)}
								id="select-36"
								variant="outline"
								onClick={() => setState('open')}
								ref={triggerBtn36Ref}>
								{currentCountry ? (
									<span className="flex gap-2 truncate">
										<span className="flex items-center text-lg leading-none">{currentCountry?.flag}</span>
										<span className="truncate">{currentCountry?.label}</span>
									</span>
								) : (
									<>Select country...</>
								)}
								<ChevronDownIcon className="text-muted-foreground/80 size-4 shrink-0" />
							</Button>
						</PopoverTrigger>
						<PopoverContent asChild>
							<Command className="gap-0 p-0" style={{ width: `${triggerWidth}px` }}>
								<CommandInput placeholder="Search country..." />
								<CommandEmpty>
									<CommandEmpty>No results found.</CommandEmpty>
								</CommandEmpty>
								<CommandList>
									{countries.map((country, index) => (
										<CommandGroup key={country.continent} heading={<>{country.continent}</>}>
											{country.items.map((item, index) => (
												<button
													key={item.label}
													hlmCommandItem=""
													value={item.value}
													onSelected={() => commandSelected(item)}>
													<span className="flex gap-2 truncate">
														<span className="text-lg leading-none">{item.flag}</span>
														<span className="truncate">{item.label}</span>
													</span>
													<CheckIcon
														className={cn('ml-auto size-4', currentCountry?.value !== item.value && 'opacity-0')}
														hlmCommandIcon
													/>
												</button>
											))}
										</CommandGroup>
									))}
								</CommandList>
							</Command>
						</PopoverContent>
					</Popover>
				</Field>
			</FieldGroup>
		</div>
	);
}
