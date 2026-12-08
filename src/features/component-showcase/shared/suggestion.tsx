import { Button } from '@/components/ui/button';
import { DISCUSSION_LINK } from '@core/shell/constants';

export function Suggestion() {
	return (
		<div className="flex flex-col items-center justify-center gap-4">
			<span className="text-center text-2xl font-bold">Didn&apos;t find what you were looking for?</span>
			<Button className="rounded-full" onClick={() => window.open(DISCUSSION_LINK, '_blank')}>
				Suggest new component
			</Button>
		</div>
	);
}
