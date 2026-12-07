import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { CopyIcon } from 'lucide-react';

export function PresetShare() {
	return (
		<div>
			<Popover>
				<PopoverTrigger asChild>
					<Button id="save-presets" variant="secondary">
						Share
					</Button>
				</PopoverTrigger>
				<PopoverContent className="flex w-[520px] flex-col gap-4" sideOffset={5} align="end">
					<div className="flex flex-col gap-1 text-center sm:text-left">
						<h3 className="text-lg font-semibold">Share preset</h3>
						<p className="text-muted-foreground text-sm">
							Anyone who has this link and an OpenAI account will be able to view this.
						</p>
					</div>
					<div className="relative flex-1">
						<Label className="sr-only" htmlFor="link">
							Link
						</Label>
						<Input
							className="h-9 pr-10"
							id="link"
							value="https://platform.openai.com/playground/p/7bbKYQvsVkNmVb8NGcdUOLae?model=text-davinci-003"
							readOnly
						/>
						<Button className="absolute top-1 right-1 size-7" type="submit" size="icon" variant="ghost">
							<span className="sr-only">Copy</span>
							<CopyIcon className="!size-3.5 size-6" />
						</Button>
					</div>
				</PopoverContent>
			</Popover>
		</div>
	);
}
