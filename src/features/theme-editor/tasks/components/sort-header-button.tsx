import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { ArrowUpDownIcon } from 'lucide-react';

const _context = injectFlexRenderContext<HeaderContext<T, unknown>>();

export function TableHeadSortButton({ header = '' }: { header?: string }) {
	const _header = (() => {
		return header === '' ? _context.column.id : header;
	})();
	function filterClick() {
		_context.column.toggleSorting(_context.column.getIsSorted() === 'asc');
	}
	return (
		<div>
			<Button className={cn(header === '' && 'capitalize')} size="sm" variant="ghost" onClick={() => filterClick()}>
				{_header} <ArrowUpDownIcon className="size-4" />
			</Button>
		</div>
	);
}
