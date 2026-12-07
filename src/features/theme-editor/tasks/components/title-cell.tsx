const _context = injectFlexRenderContext<CellContext<Task, unknown>>();

export function TitleCell() {
	const _element = _context.row.original;
	return (
		<div>
			<div className="text-foreground inline-flex items-center rounded-md border px-2.5 py-0.5 text-xs font-semibold">
				{_element.type}
			</div>{' '}
			{_element.title}
		</div>
	);
}
