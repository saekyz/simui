import { Footer } from '@core/shell/footer';
import { ComponentHeader } from '@features/component-showcase/shared';

export function IntroductionPage() {
	return (
		<div className="flex flex-1 flex-col">
			<div className="flex flex-1 flex-col justify-between">
				<ComponentHeader name="Introduction" description="" />
				<div className="mt-[50px] mb-auto flex flex-col items-center justify-center">
					<div className="flex max-w-[1000px] flex-col items-start justify-center gap-12">
						<div>
							<div className="h-[58px] text-2xl font-semibold">About This Project</div>
							<span className="text-primary text-lg">
								SimUI is a free, open-source collection of copy-paste React components for developers building with{' '}
								<a target="_blank" className="font-semibold underline" href="https://www.radix-ui.com/">
									Radix UI
								</a>
								,{' '}
								<a target="_blank" className="font-semibold underline" href="https://ui.shadcn.com/">
									shadcn/ui
								</a>{' '}
								and{' '}
								<a target="_blank" className="font-semibold underline" href="https://tailwindcss.com/">
									Tailwind CSS
								</a>{' '}
								. Browse a component, copy the source, and customize it directly in your own React project.
							</span>
							<br />
							<br />
							<span className="text-primary text-lg">
								Radix UI provides accessible headless primitives for React. SimUI builds on top of those primitives with
								polished examples for buttons, dialogs, menus, forms, calendars, uploads, and more, so teams can start
								from working UI patterns instead of assembling every interface from scratch.
							</span>
						</div>
						<div>
							<div className="h-[58px] text-2xl font-semibold">When To Use SimUI</div>
							<span className="text-primary text-lg">
								Use SimUI when you are starting a React application with Radix UI or shadcn/ui and want production-ready
								examples that you can own. The component source is meant to be copied into your codebase, reviewed,
								renamed, extended, and themed without depending on a closed component API.
							</span>
						</div>
						<div>
							<div className="h-[58px] text-2xl font-semibold">Inspiration</div>
							<span className="text-primary text-lg">
								The design and visual direction of this project were heavily inspired by{' '}
								<a target="_blank" className="font-semibold underline" href="https://originui.com/">
									Origin UI
								</a>{' '}
								. Some component designs were directly influenced by their aesthetic and UX patterns, which helped shape
								the look and feel of this application.
							</span>
						</div>
					</div>
				</div>
				<Footer />
			</div>
		</div>
	);
}
