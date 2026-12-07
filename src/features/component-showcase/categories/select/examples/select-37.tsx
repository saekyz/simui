import { Button } from '@/components/ui/button';
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandList } from '@/components/ui/command';
import { Field, FieldGroup, FieldLabel } from '@/components/ui/field';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { cn } from '@/lib/utils';
import {
	BlocksIcon,
	BrainIcon,
	ChartLineIcon,
	ChevronDownIcon,
	CpuIcon,
	DatabaseIcon,
	GlobeIcon,
	LayoutIcon,
	NetworkIcon,
	SearchIcon,
	ServerIcon,
	type LucideIcon,
} from 'lucide-react';
import { createElement, useEffect, useRef, useState } from 'react';

interface Option {
	value: string;
	label: string;
	icon: LucideIcon;
	number: number;
}
const items: Option[] = [
	{ icon: ChartLineIcon, label: 'Analytics Platform', number: 2451, value: 'analytics platform' },
	{ icon: BrainIcon, label: 'AI Services', number: 1832, value: 'ai services' },
	{ icon: DatabaseIcon, label: 'Database Systems', number: 1654, value: 'database systems' },
	{ icon: CpuIcon, label: 'Compute Resources', number: 943, value: 'compute resources' },
	{ icon: NetworkIcon, label: 'Network Services', number: 832, value: 'network services' },
	{ icon: GlobeIcon, label: 'Web Services', number: 654, value: 'web services' },
	{ icon: SearchIcon, label: 'Monitoring Tools', number: 432, value: 'monitoring tools' },
	{ icon: ServerIcon, label: 'Server Management', number: 321, value: 'server management' },
	{ icon: BlocksIcon, label: 'Infrastructure', number: 234, value: 'infrastructure' },
	{ icon: LayoutIcon, label: 'Frontend Services', number: 123, value: 'frontend services' },
];

export function Select37() {
	const triggerBtn37Ref = useRef<HTMLButtonElement>(null);
	// TODO inject: private readonly destroyRef = inject(DestroyRef);
	const [triggerWidth, setTriggerWidth] = useState(0);
	const [currentItem, setCurrentItem] = useState<Option | undefined>(undefined);
	const [state, setState] = useState<'closed' | 'open'>('closed');
	function stateChanged(state: 'open' | 'closed'): void {
		setState(state);
	}
	function commandSelected(item: Option): void {
		setState('closed');
		if (currentItem?.value === item.value) {
			setCurrentItem(undefined);
		} else {
			setCurrentItem(item);
		}
	}
	useEffect(() => {
		// TODO constructor

		afterNextRender(() => {
			const el = triggerBtn37Ref.current;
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
					<FieldLabel htmlFor="select-37">Select with search, icon and number</FieldLabel>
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
									!currentItem && 'text-muted-foreground',
								)}
								id="select-37"
								variant="outline"
								onClick={() => setState('open')}
								ref={triggerBtn37Ref}>
								{currentItem ? (
									<div className="flex items-center gap-2">
										{createElement(currentItem?.icon, { className: 'size-4 text-muted-foreground' })}
										<span>{currentItem?.label}</span>
										<span className="text-muted-foreground bg-muted rounded-sm p-0.5 text-xs">
											{currentItem?.number?.toLocaleString()}
										</span>
									</div>
								) : (
									<>Select service category</>
								)}
								<ChevronDownIcon className="text-muted-foreground/80 size-4 shrink-0" />
							</Button>
						</PopoverTrigger>
						<PopoverContent asChild>
							<Command className="gap-0 p-0" style={{ width: `${triggerWidth}px` }}>
								<CommandInput placeholder="Search service category" />
								<CommandEmpty>
									<CommandEmpty>No results found.</CommandEmpty>
								</CommandEmpty>
								<CommandList>
									<CommandGroup>
										{items.map((item, index) => (
											<button
												key={item.label}
												hlmCommandItem=""
												value={item.value}
												onSelected={() => commandSelected(item)}>
												<div className="flex items-center gap-2">
													<item.icon className="text-muted-foreground size-4" />
													<span>{item.label}</span>
												</div>
												<span className="text-muted-foreground ml-auto text-xs">{item.number.toLocaleString()}</span>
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
