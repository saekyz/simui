import { Button } from '@/components/ui/button';
import { Spinner } from '@/components/ui/spinner';
import { DownloadIcon } from 'lucide-react';
import { useState } from 'react';

export function Banner11() {
	const [isUpdating, setIsUpdating] = useState<boolean>(false);
	function update(): void {
		setIsUpdating(true);
		setTimeout(() => {
			setIsUpdating(false);
		}, 2000);
	}
	return (
		<div className="w-full">
			<div className="bg-muted relative px-4 py-3 md:px-3 md:py-2">
				<div className="flex flex-col items-center justify-center gap-x-4 gap-y-2 md:flex-row">
					<div className="flex items-center justify-center text-sm">
						<span className="font-medium">v1.2.0</span>
						<span className="text-muted-foreground mx-2">•</span>
						<span className="text-primary text-center">New feature was launched!</span>
					</div>
					<Button
						className="bg-background h-8 text-xs"
						variant="outline"
						size="sm"
						disabled={isUpdating}
						onClick={() => update()}>
						{isUpdating ? (
							<>
								<Spinner className="mr-2 size-4" /> Updating ...
							</>
						) : (
							<>
								<DownloadIcon className="mr-2 size-4" /> Update now
							</>
						)}
					</Button>
				</div>
			</div>
		</div>
	);
}
