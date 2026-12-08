import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import type { MentionItem } from '@features/theme-editor/overview/components/notion-prompt';

export function MentionableItem({ item }: { item: MentionItem }) {
	return (
		<div>
			{item.type === 'user' ? (
				<Avatar className="size-4">
					<AvatarImage alt={item.title} src={item.image} />
					<AvatarFallback>{item.title}</AvatarFallback>
				</Avatar>
			) : item.type === 'page' ? (
				<span className="flex size-4 items-center justify-center">{item.image}</span>
			) : null}
		</div>
	);
}
