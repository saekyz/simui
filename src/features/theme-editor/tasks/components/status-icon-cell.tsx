import { createElement } from 'react';

const _context = injectFlexRenderContext<CellContext<Task, unknown>>();

export function StatusIconCell() {
	const _element = _context.row.original;
	return (
		<div>
			<div className="flex items-center">
				{createElement(/* TODO pipe statusIcon */ statusIconPipe(_element.status), {
					className: 'size-4 text-muted-foreground mr-2',
				})}{' '}
				{_element.status}
			</div>
		</div>
	);
}
