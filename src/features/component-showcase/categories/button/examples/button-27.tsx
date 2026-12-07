import { Button } from '@/components/ui/button';
import { ButtonGroup } from '@/components/ui/button-group';
import { ChevronDownIcon, ChevronUpIcon } from 'lucide-react';
import { useState } from 'react';

export function Button27() {
	const [votes, setVotes] = useState<number>(235);
	function upvote(): void {
		setVotes(votes + 1);
	}
	function downvote(): void {
		setVotes(votes - 1);
	}
	return (
		<div>
			<ButtonGroup>
				<Button variant="outline" size="icon" onClick={() => downvote()}>
					<ChevronDownIcon />
				</Button>
				<Button variant="outline">{votes}</Button>
				<Button variant="outline" size="icon" onClick={() => upvote()}>
					<ChevronUpIcon />
				</Button>
			</ButtonGroup>
		</div>
	);
}
