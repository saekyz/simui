import {
	Breadcrumb,
	BreadcrumbItem,
	BreadcrumbLink,
	BreadcrumbList,
	BreadcrumbPage,
	BreadcrumbSeparator,
} from '@/components/ui/breadcrumb';
import { CompassIcon, ComponentIcon, HouseIcon } from 'lucide-react';
import { Link } from 'react-router';

export function Breadcrumb04() {
	return (
		<div>
			<Breadcrumb>
				<BreadcrumbList>
					<BreadcrumbItem>
						<BreadcrumbLink className="flex items-center gap-1" asChild>
							<Link to="/home">
								<HouseIcon className="size-4" />
								<span>Home</span>
							</Link>
						</BreadcrumbLink>
					</BreadcrumbItem>
					<BreadcrumbSeparator className="flex items-center" />
					<BreadcrumbItem>
						<BreadcrumbLink className="flex items-center gap-1" asChild>
							<Link to="/components">
								<ComponentIcon className="size-4" />
								<span>Components</span>
							</Link>
						</BreadcrumbLink>
					</BreadcrumbItem>
					<BreadcrumbSeparator className="flex items-center" />
					<BreadcrumbItem>
						<CompassIcon className="text-foreground size-4" />
						<BreadcrumbPage>Breadcrumb</BreadcrumbPage>
					</BreadcrumbItem>
				</BreadcrumbList>
			</Breadcrumb>
		</div>
	);
}
