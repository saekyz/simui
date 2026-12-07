import { Button } from '@/components/ui/button';

export function Button12() {
	return (
		<div>
			<div className="flex gap-2">
				<Button variant="ghost" size="sm">
					Cancel
				</Button>
				<Button size="sm">Save</Button>
			</div>
		</div>
	);
}
