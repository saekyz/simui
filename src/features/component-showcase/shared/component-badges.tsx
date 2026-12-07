import { Button } from '@/components/ui/button';
import { componentCatalog } from '@features/component-showcase/category-catalog';
import { useLocation, useNavigate } from 'react-router';

export function ComponentBadges() {
	const location = useLocation();
	const navigate = useNavigate();
	return (
		<div className="mx-auto mt-4 mb-[50px] w-full max-w-4xl">
			<div className="flex flex-wrap justify-center gap-2">
				{componentCatalog.map((component) => (
					<Button
						key={component.name}
						variant="outline"
						size="sm"
						className={
							location.pathname.includes(component.path)
								? 'bg-accent dark:bg-input/30 h-6 cursor-pointer px-2 py-1'
								: 'h-6 cursor-pointer px-2 py-1'
						}
						onClick={() => void navigate(`/${component.path}`)}>
						<div className="flex items-center justify-center gap-1.5">
							{component.isNew && <div className="h-1.5 w-1.5 rounded-full bg-emerald-500" />}
							<span className="text-xs">{component.name}</span>
						</div>
					</Button>
				))}
			</div>
		</div>
	);
}
