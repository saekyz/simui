import { Checkbox } from '@/components/ui/checkbox';

const _context = injectFlexRenderContext<HeaderContext<T, unknown>>();
const _context = injectFlexRenderContext<CellContext<T, unknown>>();

function TableRowSelection() {
	return (
		<div className="flex">
			<Checkbox
				checked={_context.row.getIsSelected()}
				onCheckedChange={(v) => {
					const event = v === true;
					_context.row.getToggleSelectedHandler()(event);
				}}
			/>
		</div>
	);
}

export function TableHeadSelection() {
	return (
		<div className="flex">
			<Checkbox
				checked={_context.table.getIsAllRowsSelected()}
				indeterminate={_context.table.getIsSomeRowsSelected()}
				onCheckedChange={() => _context.table.toggleAllRowsSelected()}
			/>
		</div>
	);
}
