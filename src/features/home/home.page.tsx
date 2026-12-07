import { Badge } from '@/components/ui/badge';
import { Footer } from '@core/shell/footer';
import { previewComponents } from '@features/component-showcase/home-catalog';
import { useNavigate } from 'react-router';

export function HomePage() {
	const navigate = useNavigate();
	return (
		<>
			<div className="relative mx-auto w-full max-w-7xl">
				<div className="flex-1 items-start">
					<div className="max-w-4xl pt-10 max-sm:text-center">
						<h1 className="font-heading text-foreground mb-4 text-4xl/[1.1] font-bold tracking-tight md:text-5xl/[1.1]">
							Beautiful React UI components built with Radix UI{' '}
							<img
								src="/assets/logos/react.svg"
								alt="React"
								className="relative -top-1 mx-1 inline-block size-9 align-middle grayscale-50"
							/>{' '}
							and Tailwind CSS.
						</h1>
						<p className="text-muted-foreground mb-10 text-lg">
							A free, open-source collection of copy-paste React components for teams building modern application UIs
							with Radix UI, shadcn/ui and Tailwind CSS.
						</p>
					</div>
					<div className="grid grid-cols-1 items-center justify-center gap-x-6 gap-y-12 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
						{previewComponents.map((component) => {
							const Thumbnail = component.thumbnail;
							return (
								<div
									key={component.path}
									role="link"
									tabIndex={0}
									className="border-input hover:bg-input/20 hover:border-muted-foreground/30 group bg-background mx-auto h-fit w-full max-w-[300px] cursor-pointer overflow-hidden rounded-[18px] border px-1 pt-1 shadow-xs transition-transform duration-150 ease-out will-change-transform hover:scale-[1.02]"
									onClick={() => void navigate(`/${component.path}`)}
									onKeyDown={(event) => event.key === 'Enter' && void navigate(`/${component.path}`)}>
									<div className="bg-muted/50 relative h-[170px] overflow-hidden rounded-xl border px-6 group-hover:shadow-xs">
										{Thumbnail && <Thumbnail />}
									</div>
									<div className="p-2">
										<div className="text-foreground flex items-center gap-2 text-sm font-medium">
											{component.name}
											{component.isNew && (
												<Badge className="h-5" variant="outline">
													New
												</Badge>
											)}
										</div>
										<div className="text-muted-foreground text-sm">{component.compNumber} components</div>
									</div>
								</div>
							);
						})}
					</div>
				</div>
			</div>
			<Footer />
		</>
	);
}
