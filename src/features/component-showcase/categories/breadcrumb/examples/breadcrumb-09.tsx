import {
	Breadcrumb,
	BreadcrumbItem,
	BreadcrumbLink,
	BreadcrumbList,
	BreadcrumbSeparator,
} from '@/components/ui/breadcrumb';
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger } from '@/components/ui/select';
import { DatabaseIcon } from 'lucide-react';
import { Link } from 'react-router';

export function Breadcrumb09() {
	return (
		<div>
			<Breadcrumb>
				<BreadcrumbList>
					<BreadcrumbItem>
						<BreadcrumbLink className="flex items-center" asChild>
							<Link to="/databases">Databases</Link>
						</BreadcrumbLink>
					</BreadcrumbItem>
					<BreadcrumbSeparator className="flex items-center" />
					<BreadcrumbItem>
						<Select className="w-[150px]" defaultValue="Accounts">
							<SelectTrigger className="w-full" id="select-breadcrumb">
								{/* TODO select value template */}
								<span className="flex items-center gap-2">
									<div className="flex items-center">
										<DatabaseIcon className="size-4" />
									</div>
									<span className="truncate">{value}</span>
								</span>
							</SelectTrigger>
							<SelectContent>
								<SelectGroup>
									<SelectItem value="Accounts">Accounts</SelectItem>
									<SelectItem value="Appointments">Appointments</SelectItem>
									<SelectItem value="Schedule">Schedule</SelectItem>
								</SelectGroup>
							</SelectContent>
						</Select>
					</BreadcrumbItem>
				</BreadcrumbList>
			</Breadcrumb>
		</div>
	);
}
