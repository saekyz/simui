import { Button } from '@/components/ui/button';
import { Spinner } from '@/components/ui/spinner';
import { useState } from 'react';

export function Button14() {
	const [isLoading, setIsLoading] = useState<boolean>(false);
	function submit(): void {
		setIsLoading(true);
		setTimeout(() => setIsLoading(false), 1500);
	}
	return (
		<div>
			<Button size="sm" disabled={isLoading} onClick={() => submit()}>
				{isLoading ? (
					<>
						<Spinner className="size-4" /> Submitting...
					</>
				) : (
					<>Submit</>
				)}
			</Button>
		</div>
	);
}
