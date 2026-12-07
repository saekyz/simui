import { createElement } from 'react';

const _context = injectFlexRenderContext<CellContext<Task, unknown>>();

export function PriorityIconCell() {
	const _element = _context.row.original;
	return (
		<div>
			<div className="flex items-center">
				{createElement(/* TODO pipe priorityIcon */ priorityIconPipe(_element.priority), {
					className: 'size-4 text-muted-foreground mr-2',
				})}{' '}
				{_element.priority}
			</div>
		</div>
	);
}
