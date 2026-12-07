import {
	Breadcrumb,
	BreadcrumbItem,
	BreadcrumbLink,
	BreadcrumbList,
	BreadcrumbPage,
	BreadcrumbSeparator,
} from '@/components/ui/breadcrumb';
import { HouseIcon } from 'lucide-react';
import { Link } from 'react-router';

export function Breadcrumb08() {
	return (
		<div>
			<Breadcrumb className="rounded-md border px-3 py-2 shadow-xs">
				<BreadcrumbList>
					<BreadcrumbItem>
						<BreadcrumbLink className="flex items-center" asChild>
							<Link to="/home">
								<HouseIcon className="size-4" />
							</Link>
						</BreadcrumbLink>
					</BreadcrumbItem>
					<BreadcrumbSeparator className="flex items-center" />
					<BreadcrumbItem>
						<BreadcrumbLink asChild>
							<Link to="/components">Components</Link>
						</BreadcrumbLink>
					</BreadcrumbItem>
					<BreadcrumbSeparator className="flex items-center" />
					<BreadcrumbItem>
						<BreadcrumbPage>Breadcrumb</BreadcrumbPage>
					</BreadcrumbItem>
				</BreadcrumbList>
			</Breadcrumb>
		</div>
	);
}
