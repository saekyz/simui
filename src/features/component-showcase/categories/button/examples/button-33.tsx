import { Button } from '@/components/ui/button';
import { ButtonGroup } from '@/components/ui/button-group';
import { EllipsisIcon, FilesIcon, FilmIcon } from 'lucide-react';

export function Button33() {
	return (
		<div>
			<ButtonGroup>
				<Button variant="outline" size="sm">
					<FilesIcon /> Files
				</Button>
				<Button variant="outline" size="sm">
					<FilmIcon /> Media
				</Button>
				<Button variant="outline" size="icon-sm">
					<EllipsisIcon />
				</Button>
			</ButtonGroup>
		</div>
	);
}
