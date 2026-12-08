import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Empty, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from '@/components/ui/empty';
import { FolderCodeIcon, PlusIcon } from 'lucide-react';

export function Card11() {
	return (
		<div className="w-full max-w-[500px]">
			<Card className="bg-muted w-full gap-4 py-0">
				<CardHeader className="bg-muted flex items-center justify-between px-6 pt-4">
					<div>
						<CardTitle>Project</CardTitle>
						<CardDescription>Manage your projects</CardDescription>
					</div>
					<Button variant="outline" size="sm">
						<PlusIcon /> Add
					</Button>
				</CardHeader>
				<Card className="w-full shadow-none">
					<CardContent>
						<Empty>
							<EmptyHeader>
								<EmptyMedia className="bg-background border" variant="icon">
									<FolderCodeIcon />
								</EmptyMedia>
								<EmptyTitle>No Projects Yet</EmptyTitle>
								<EmptyDescription>Get started by adding your first project.</EmptyDescription>
							</EmptyHeader>
						</Empty>
					</CardContent>
				</Card>
			</Card>
		</div>
	);
}
