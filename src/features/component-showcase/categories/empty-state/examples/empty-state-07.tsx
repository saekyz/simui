import { Button } from '@/components/ui/button';
import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from '@/components/ui/empty';

export function EmptyState07({ clearFilters }: { clearFilters?: (value: void) => void }) {
	return (
		<div className="block w-full max-w-lg">
			<Empty className="gap-5 px-4 py-8 sm:px-6">
				<EmptyHeader className="w-full max-w-none gap-3">
					<EmptyMedia className="relative isolate mb-0 h-52 w-full max-w-80" aria-hidden="true">
						<div className="pointer-events-none absolute -inset-x-4 -top-4 -bottom-12 bg-[linear-gradient(to_right,var(--border)_1px,transparent_1px),linear-gradient(to_bottom,var(--border)_1px,transparent_1px)] mask-[radial-gradient(ellipse_at_center,black_15%,transparent_70%)] bg-size-[26px_26px] bg-center opacity-60" />
						<div className="relative mt-20 flex items-center justify-center">
							<div className="bg-background relative -mx-0.5 mt-3 flex size-14 -rotate-15 items-center justify-center rounded-xl border shadow-md">
								<svg className="size-8 shrink-0" viewBox="0 0 48 48" aria-hidden="true" focusable="false">
									<g transform="translate(3)">
										<path
											className="fill-slate-500 stroke-slate-500"
											d="M8 1h21.586L41 12.414V40a7 7 0 0 1-7 7H8a7 7 0 0 1-7-7V8a7 7 0 0 1 7-7Z"
											strokeWidth="2"
										/>
										<path className="fill-slate-400" d="M33 13h9v-1L30 0h-1v9a4 4 0 0 0 4 4Z" />
										<path
											className="fill-white"
											d="M6 15h10.5a1.5 1.5 0 0 1 0 3H6v-3Zm0 6h21.5a1.5 1.5 0 0 1 0 3H6v-3Z"
										/>
										<text className="text-ui-control-xs fill-white font-bold" x="21" y="40" textAnchor="middle">
											DOC
										</text>
									</g>
								</svg>
							</div>
							<div className="bg-background relative flex size-14 items-center justify-center rounded-xl border shadow-md">
								<svg className="size-8 shrink-0" viewBox="0 0 48 48" aria-hidden="true" focusable="false">
									<g transform="translate(3)">
										<path
											className="fill-red-600 stroke-red-600"
											d="M8 1h21.586L41 12.414V40a7 7 0 0 1-7 7H8a7 7 0 0 1-7-7V8a7 7 0 0 1 7-7Z"
											strokeWidth="2"
										/>
										<path className="fill-red-500" d="M33 13h9v-1L30 0h-1v9a4 4 0 0 0 4 4Z" />
										<path
											className="fill-white"
											d="M6 15h10.5a1.5 1.5 0 0 1 0 3H6v-3Zm0 6h21.5a1.5 1.5 0 0 1 0 3H6v-3Z"
										/>
										<text className="text-ui-control-xs fill-white font-bold" x="21" y="40" textAnchor="middle">
											PDF
										</text>
									</g>
								</svg>
							</div>
							<div className="bg-background relative -mx-0.5 mt-3 flex size-14 rotate-15 items-center justify-center rounded-xl border shadow-md">
								<svg className="size-8 shrink-0" viewBox="0 0 48 48" aria-hidden="true" focusable="false">
									<g transform="translate(3)">
										<path
											className="fill-emerald-500 stroke-emerald-500"
											d="M8 1h21.586L41 12.414V40a7 7 0 0 1-7 7H8a7 7 0 0 1-7-7V8a7 7 0 0 1 7-7Z"
											strokeWidth="2"
										/>
										<path className="fill-emerald-400" d="M33 13h9v-1L30 0h-1v9a4 4 0 0 0 4 4Z" />
										<path
											className="fill-white"
											transform="translate(5 5) scale(.5833)"
											d="M22 13v7a1 1 0 0 1-1 1h-8v-8h9Zm-11 0v8H3a1 1 0 0 1-1-1v-7h9Zm0-10v8H2V4a1 1 0 0 1 1-1h8Zm10 0a1 1 0 0 1 1 1v7h-9V3h8Z"
										/>
										<text className="text-ui-control-xs fill-white font-bold" x="21" y="40" textAnchor="middle">
											XLS
										</text>
									</g>
								</svg>
							</div>
						</div>
					</EmptyMedia>
					<EmptyTitle>No files found</EmptyTitle>
					<EmptyDescription className="max-w-96">
						We couldn’t find any files matching your search. Try adjusting your keywords or clearing the filters.
					</EmptyDescription>
				</EmptyHeader>
				<EmptyContent>
					<Button type="button" variant="outline" onClick={() => clearFilters?.()}>
						Clear filters
					</Button>
				</EmptyContent>
			</Empty>
		</div>
	);
}
