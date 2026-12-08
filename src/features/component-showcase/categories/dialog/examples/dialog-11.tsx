import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTrigger } from '@/components/ui/dialog';
import { inputClass } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { cn } from '@/lib/utils';
import { useState } from 'react';

export function Dialog11() {
	const [dialogOpen, setDialogOpen] = useState(false);
	const [ratingNumber, setRatingNumber] = useState<number>();
	function closeDialog(): void {
		setDialogOpen(false);
	}
	return (
		<div>
			<Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
				<DialogTrigger asChild>
					<Button variant="outline">Rating</Button>
				</DialogTrigger>
				<DialogContent className="w-[calc(100vw-2rem)] gap-0 p-0 sm:max-w-[400px]">
					<DialogHeader className="contents space-y-0 border-b text-left">
						<h2 className="mb-0 border-b px-6 py-4 text-lg font-semibold">Help us improve</h2>
					</DialogHeader>
					<div className="flex flex-1 flex-col px-6 py-4">
						<Label className="flex-1" htmlFor="rating-group-11">
							How hard was it to set up your account?
						</Label>
						<div className="flex-1">
							<RadioGroup
								className="mt-2 flex gap-0 -space-x-px rounded-md shadow-xs"
								id="rating-group-11"
								value={ratingNumber === undefined ? '' : String(ratingNumber)}
								onValueChange={(event) => {
									setRatingNumber(Number(event));
								}}>
								{[0, 1, 2, 3, 4, 5, 6, 7, 8].map((item) => (
									<Label
										key={item}
										className="border-input has-data-[state=checked]:border-primary/50 has-focus-visible:border-ring has-focus-visible:ring-ring/50 ease relative flex size-9 flex-1 cursor-pointer flex-col items-center justify-center border text-center text-sm transition-[color,box-shadow] duration-150 outline-none first:rounded-s-md last:rounded-e-md has-focus-visible:ring-[3px] has-data-disabled:cursor-not-allowed has-data-disabled:opacity-50 has-data-[state=checked]:z-10 motion-reduce:transition-none"
										htmlFor={item + 'radio'}>
										<div>
											{item} <RadioGroupItem value={String(item)} id={item + 'radio'} indicator={false} />
										</div>
									</Label>
								))}
							</RadioGroup>
						</div>
						<div className="text-muted-foreground mt-2 mb-4 flex justify-between text-xs">
							<span>Very easy</span>
							<span>Very difficult</span>
						</div>
						<Label htmlFor="reason-textarea">Why did you give this rating?</Label>
						<textarea
							className={cn(inputClass, 'mt-2 min-h-20 w-full')}
							id="reason-textarea"
							placeholder="How can we improve Sim UI?"
						/>
					</div>
					<DialogFooter className="flex-row space-x-0 px-6 pb-4">
						<Button className="h-9 flex-1" type="submit" onClick={() => closeDialog()}>
							Send feedback
						</Button>
					</DialogFooter>
				</DialogContent>
			</Dialog>
		</div>
	);
}
