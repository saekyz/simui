import { Button } from '@/components/ui/button';
import { ArrowRightIcon, SparkleIcon, XIcon } from 'lucide-react';

export function Banner08() {
	return (
		<div className="w-full">
			<div className="bg-secondary-foreground px-4 py-2">
				<div className="relative flex gap-2 md:items-center">
					<div className="flex grow flex-col justify-between gap-0.5 md:flex-row md:items-center md:gap-3">
						<div className="flex items-center justify-start gap-3 truncate">
							<SparkleIcon className="text-primary-foreground size-4" />
							<span className="text-primary-foreground text-center">
								Introducing our redesigned dashboard experience
							</span>
						</div>
						<div className="text-primary-foreground group flex cursor-pointer items-center gap-1 pl-7 md:pl-0">
							<span>Learn more</span>
							<ArrowRightIcon className="size-4 [@media(hover:hover)_and_(pointer:fine)]:group-hover:translate-x-0.5" />
						</div>
					</div>
					<Button
						className="group -my-1.5 -me-2 size-8 shrink-0 p-0 hover:bg-transparent max-md:absolute max-md:right-0"
						variant="ghost"
						size="icon">
						<div>
							<XIcon className="size-4" color="text-red-500" />
						</div>
					</Button>
				</div>
			</div>
		</div>
	);
}
