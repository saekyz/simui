import { Button } from '@/components/ui/button';
import { ButtonGroup } from '@/components/ui/button-group';
import { ChevronDownIcon, ChevronUpIcon } from 'lucide-react';
import { useState } from 'react';

export function Button28() {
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
				<Button size="icon" onClick={() => downvote()}>
					<ChevronDownIcon />
				</Button>
				<Button className="px-2">{votes}</Button>
				<Button size="icon" onClick={() => upvote()}>
					<ChevronUpIcon />
				</Button>
			</ButtonGroup>
		</div>
	);
}
