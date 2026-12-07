import { Button } from '@/components/ui/button';
import { ButtonGroup } from '@/components/ui/button-group';
import { ArrowLeftIcon, ArrowRightIcon } from 'lucide-react';

export function ButtonGroupNested() {
	return (
		<div>
			<ButtonGroup>
				<ButtonGroup>
					<Button variant="outline" size="sm">
						1
					</Button>
					<Button variant="outline" size="sm">
						2
					</Button>
					<Button variant="outline" size="sm">
						3
					</Button>
				</ButtonGroup>
				<ButtonGroup>
					<Button variant="outline" size="icon-sm">
						<ArrowLeftIcon className="size-4" />
					</Button>
					<Button variant="outline" size="icon-sm">
						<ArrowRightIcon className="size-4" />
					</Button>
				</ButtonGroup>
			</ButtonGroup>
		</div>
	);
}
