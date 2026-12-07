import { Button } from '@/components/ui/button';
import { PrinterIcon } from 'lucide-react';

export function Button16() {
	return (
		<div>
			<Button variant="outline" size="sm">
				<PrinterIcon /> Print{' '}
				<span className="text-muted-foreground inline-flex h-5 max-h-full items-center rounded border px-1 font-[inherit] text-[0.625rem] font-medium">
					⌘ + P
				</span>
			</Button>
		</div>
	);
}
