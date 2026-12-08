import { Badge } from '@/components/ui/badge';
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from '@/components/ui/command';
import {
	DropdownMenu,
	DropdownMenuCheckboxItem,
	DropdownMenuContent,
	DropdownMenuGroup,
	DropdownMenuItem,
	DropdownMenuLabel,
	DropdownMenuSeparator,
	DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { InputGroup, InputGroupAddon, InputGroupButton, InputGroupTextarea } from '@/components/ui/input-group';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Switch } from '@/components/ui/switch';
import { MentionableItem } from '@/features/theme-editor/overview/components/mentionable-item';
import { IconCircleDashedPlus } from '@tabler/icons-react';
import {
	ArrowUpIcon,
	AtSignIcon,
	BlocksIcon,
	BookOpenIcon,
	GlobeIcon,
	PaperclipIcon,
	PlusIcon,
	XIcon,
} from 'lucide-react';
import { useRef, useState } from 'react';

export interface MentionItem {
	type: string;
	title: string;
	image: string;
	workspace?: string;
}

interface ModelItem {
	name: string;
	badge?: string;
}

interface GroupedItems {
	mentionable: MentionItem[];
	models: ModelItem[];
}

const SAMPLE_DATA: GroupedItems = {
	mentionable: [
		{
			type: 'page',
			title: 'Meeting Notes',
			image: '📝',
		},
		{
			type: 'page',
			title: 'Project Dashboard',
			image: '📊',
		},
		{
			type: 'page',
			title: 'Ideas & Brainstorming',
			image: '💡',
		},
		{
			type: 'page',
			title: 'Calendar & Events',
			image: '📅',
		},
		{
			type: 'page',
			title: 'Documentation',
			image: '📚',
		},
		{
			type: 'page',
			title: 'Goals & Objectives',
			image: '🎯',
		},
		{
			type: 'page',
			title: 'Budget Planning',
			image: '💰',
		},
		{
			type: 'page',
			title: 'Team Directory',
			image: '👥',
		},
		{
			type: 'page',
			title: 'Technical Specs',
			image: '🔧',
		},
		{
			type: 'page',
			title: 'Analytics Report',
			image: '📈',
		},
		{
			type: 'user',
			title: 'shadcn',
			image: 'https://github.com/shadcn.png',
			workspace: 'Workspace',
		},
		{
			type: 'user',
			title: 'maxleiter',
			image: 'https://github.com/maxleiter.png',
			workspace: 'Workspace',
		},
		{
			type: 'user',
			title: 'evilrabbit',
			image: 'https://github.com/evilrabbit.png',
			workspace: 'Workspace',
		},
	],
	models: [
		{
			name: 'Auto',
		},
		{
			name: 'Agent Mode',
			badge: 'Beta',
		},
		{
			name: 'Plan Mode',
		},
	],
};
const _models = SAMPLE_DATA.models;

export function NotionPrompt() {
	const [_mentions, setMentions] = useState<MentionItem[]>([]);
	const [_selectedModel, setSelectedModel] = useState<ModelItem | undefined>(_models[0]);
	const [open, setOpen] = useState(false);
	const menuTriggerRef = useRef<HTMLButtonElement>(null);
	const _hasMention = _mentions.length > 0;
	const _mentionButtonSize = _hasMention ? 'icon-sm' : 'sm';
	const _grouped = (() => {
		return SAMPLE_DATA.mentionable.reduce(
			(acc, item) => {
				const isAvailable = !_mentions.map((mention) => mention.title).includes(item?.title);
				if (isAvailable) {
					if (!acc[item.type]) {
						acc[item.type] = [];
					}
					acc[item.type].push(item);
				}
				return acc;
			},
			{} as Record<string, typeof SAMPLE_DATA.mentionable>,
		);
	})();
	const _groupTypes = Object.keys(_grouped);
	function addMention(item: MentionItem) {
		setMentions((mentions) => [...mentions, item]);
	}
	function removeMention(item: MentionItem) {
		setMentions((mentions) => mentions.filter((mention) => mention.title !== item.title));
	}
	function selectModel(model: ModelItem) {
		setSelectedModel(model);
	}
	function isChecked(model: ModelItem) {
		return _selectedModel === model;
	}
	return (
		<div className="w-full">
			<InputGroup className="[--radius:1.2rem]">
				<InputGroupAddon align="block-start">
					<Popover open={open} onOpenChange={setOpen}>
						<PopoverTrigger asChild>
							<InputGroupButton className="rounded-full" variant="outline" size={_mentionButtonSize}>
								<AtSignIcon className="size-4" />
								{!_hasMention ? <span>Add mention</span> : null}
							</InputGroupButton>
						</PopoverTrigger>
						<PopoverContent className="p-0 [--radius:1.2rem]" sideOffset={5}>
							<Command>
								<CommandInput placeholder="Type a command or search..." />
								<CommandList>
									{_groupTypes.map((groupType, index) => (
										<CommandGroup
											key={groupType}
											id={groupType}
											heading={<>{groupType === 'page' ? 'Pages' : 'Users'}</>}>
											{_grouped[groupType].map((item, index) => (
												<CommandItem
													key={item.title}

													value={item.title}
													onClick={() => {
														addMention(item);
														setOpen(false);
													}}>
													<MentionableItem item={item} /> {item.title}
												</CommandItem>
											))}
										</CommandGroup>
									))}
								</CommandList>
								<CommandEmpty>No results found.</CommandEmpty>
							</Command>
						</PopoverContent>
					</Popover>
					<div className="no-scrollbar -m-1.5 flex gap-1 overflow-y-auto p-1.5">
						{_mentions.map((mention, index) => (
							<InputGroupButton
								key={mention.title}
								className="rounded-full"
								variant="secondary"
								size="sm"
								onClick={() => removeMention(mention)}>
								<MentionableItem item={mention} /> {mention.title} <XIcon className="ml-1 size-4" />
							</InputGroupButton>
						))}
					</div>
				</InputGroupAddon>
				<InputGroupTextarea placeholder="Ask, Search or make anything..." />
				<InputGroupAddon className="no-scrollbar gap-1 overflow-y-auto" align="block-end">
					<InputGroupButton className="rounded-full" size="icon-sm">
						<PaperclipIcon className="size-4" />
						<span className="sr-only">Attachment</span>
					</InputGroupButton>
					<DropdownMenu>
						<DropdownMenuTrigger asChild>
							<InputGroupButton className="rounded-full" size="sm" ref={menuTriggerRef}>
								{_selectedModel ? _selectedModel?.name : 'Agent Mode'}
							</InputGroupButton>
						</DropdownMenuTrigger>
						<DropdownMenuContent className="w-50 [--radius:1rem]">
							<DropdownMenuGroup>
								<DropdownMenuLabel className="text-muted-foreground text-xs">Select Agent Mode</DropdownMenuLabel>
								{_models.map((model, index) => (
									<DropdownMenuCheckboxItem
										key={model.name}
										checked={isChecked(model)}
										onClick={() => selectModel(model)}>
										<span>{model.name}</span>
										{model.badge ? (
											<Badge
												className="ml-2 h-5 rounded-sm bg-blue-100 px-1 text-xs text-blue-800 dark:bg-blue-900 dark:text-blue-100"
												variant="secondary">
												{model.badge}
											</Badge>
										) : null}
									</DropdownMenuCheckboxItem>
								))}
							</DropdownMenuGroup>
						</DropdownMenuContent>
					</DropdownMenu>
					<DropdownMenu>
						<DropdownMenuTrigger asChild>
							<InputGroupButton className="rounded-full" size="sm">
								<GlobeIcon className="size-4" /> All Sources
							</InputGroupButton>
						</DropdownMenuTrigger>
						<DropdownMenuContent className="w-75 [--radius:1rem]">
							<DropdownMenuGroup>
								<DropdownMenuItem onClick={(event) => event.stopPropagation()}>
									<label
										className="flex flex-1 items-center"
										htmlFor="web-search"
										onClick={(event) => event.stopPropagation()}>
										<GlobeIcon className="mr-2 size-4" /> Web Search{' '}
										<Switch
											className="ml-auto"
											id="web-search"
											checked={true}
											onClick={(event) => event.stopPropagation()}
										/>
									</label>
								</DropdownMenuItem>
							</DropdownMenuGroup>
							<DropdownMenuSeparator />
							<DropdownMenuGroup>
								<DropdownMenuItem onClick={(event) => event.stopPropagation()}>
									<label
										className="flex flex-1"
										htmlFor="app-integrations"
										onClick={(event) => event.stopPropagation()}>
										<BlocksIcon className="mr-2 size-4" /> Apps and Integrations{' '}
										<Switch
											className="ml-auto"
											id="app-integrations"
											checked={true}
											onClick={(event) => event.stopPropagation()}
										/>
									</label>
								</DropdownMenuItem>
								<DropdownMenuItem>
									<IconCircleDashedPlus className="size-4" /> All Sources I can access
								</DropdownMenuItem>
								<DropdownMenuItem>
									<BookOpenIcon className="size-4" /> Help Center
								</DropdownMenuItem>
							</DropdownMenuGroup>
							<DropdownMenuSeparator />
							<DropdownMenuGroup>
								<DropdownMenuItem>
									<PlusIcon className="size-4" /> Connect Apps
								</DropdownMenuItem>
								<DropdownMenuLabel className="text-muted-foreground text-xs">
									We'll only search in the sources selected here.
								</DropdownMenuLabel>
							</DropdownMenuGroup>
						</DropdownMenuContent>
					</DropdownMenu>
					<InputGroupButton className="ml-auto rounded-full" variant="default" size="icon-sm">
						<ArrowUpIcon className="size-4" />
						<span className="sr-only">Send</span>
					</InputGroupButton>
				</InputGroupAddon>
			</InputGroup>
		</div>
	);
}
