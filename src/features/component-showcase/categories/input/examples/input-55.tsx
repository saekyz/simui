import { Label } from '@/components/ui/label';
import { XIcon } from 'lucide-react';
import { useState } from 'react';

interface TagItem {
	id: number;
	value: string;
}

export function Input55() {
	const [value, setValue] = useState('');
	const [tags, setTags] = useState<TagItem[]>([{ id: 1, value: 'Angular' }]);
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
			<Label className="mb-2 text-sm" htmlFor="input-55">
				Input with inner tags
			</Label>
			<div className="border-input bg-background focus-within:border-ring focus-within:ring-ring/50 has-aria-invalid:ring-destructive/20 dark:has-aria-invalid:ring-destructive/40 has-aria-invalid:border-destructive ease relative rounded-md border shadow-xs transition-[color,box-shadow] duration-150 outline-none focus-within:ring-[3px] has-disabled:pointer-events-none has-disabled:cursor-not-allowed has-disabled:opacity-50 has-[input:is(:disabled)]:*:pointer-events-none motion-reduce:transition-none">
				<div className="flex flex-row flex-wrap gap-1 p-1">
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
					<input
						className="border-input placeholder:text-muted-foreground flex h-7 w-full min-w-20 flex-1 rounded-md border-0 bg-transparent px-2 py-1 text-sm shadow-none transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium focus-visible:ring-0 focus-visible:ring-transparent focus-visible:ring-offset-0 focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50 motion-reduce:transition-none"
						id="input-55"
						type="text"
						placeholder="Add a tag"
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
				</div>
			</div>
		</div>
	);
}
