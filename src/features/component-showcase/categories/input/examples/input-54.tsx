import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { XIcon } from 'lucide-react';
import { useState } from 'react';

interface TagItem {
	id: number;
	value: string;
}

export function Input54() {
	const [value, setValue] = useState('');
	const [tags, setTags] = useState<TagItem[]>([
		{ id: 1, value: 'Sport' },
		{ id: 2, value: 'Music' },
		{ id: 3, value: 'Movies' },
	]);
	function addTag(): void {
		const currentTags = tags;
		const isValueExist = currentTags.some((tag) => tag.value.toLowerCase() === value.toLowerCase());
		if (!isValueExist) {
			const newTag: TagItem = { id: currentTags.length + 1, value: value };
			setTags([...currentTags, newTag]);
		}
		setValue('');
	}
	function removeTag(id: number): void {
		setTags(tags.filter((tag) => tag.id !== id));
	}
	return (
		<div className="w-full max-w-[350px]">
			<Label className="mb-2 text-sm" htmlFor="input-54">
				Simple input
			</Label>
			<Input
				id="input-54"
				type="text"
				placeholder="Add a tags"
				ngModel={value}
				onKeyDown={(event) => {
					if (event.key === 'Enter') {
						addTag();
					}
				}}
				onChange={(e) => {
					const event = e.target.value;
					setValue(event);
				}}
			/>
			<div className="flex w-full flex-row flex-wrap gap-1 py-2">
				{tags.map((tag, index) => (
					<span
						key={tag.id}
						className="text-secondary-foreground animate-fadeIn bg-background border-input hover:bg-background relative inline-flex h-7 cursor-default items-center rounded-md border border-solid ps-2 pe-7 pl-2 text-xs font-medium transition-all disabled:cursor-not-allowed disabled:opacity-50 motion-reduce:animate-none motion-reduce:transition-none">
						{tag.value}{' '}
						<button
							className="focus-visible:border-ring focus-visible:ring-ring/50 text-muted-foreground/80 hover:text-foreground ease absolute -inset-y-px -end-px flex size-7 items-center justify-center rounded-md rounded-s-none rounded-e-md p-0 text-sm font-medium whitespace-nowrap transition-[color,box-shadow] duration-150 outline-none hover:bg-transparent focus-visible:ring-[3px] focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50 motion-reduce:transition-none"
							onClick={() => removeTag(tag.id)}>
							<XIcon className="size-4" />
						</button>
					</span>
				))}
			</div>
		</div>
	);
}
