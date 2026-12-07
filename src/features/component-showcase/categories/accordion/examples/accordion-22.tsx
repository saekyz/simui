import { Accordion, AccordionContent, AccordionItem } from '@/components/ui/accordion';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { cn } from '@/lib/utils';
import { CheckIcon, ChevronDownIcon, ChevronUpIcon, MinusIcon } from 'lucide-react';
import { Accordion as AccordionPrimitive } from 'radix-ui';
import { Fragment, useEffect } from 'react';

interface AccordionOption {
	id: string;
	label: string;
}

interface AccordionItemData {
	id: string;
	title: string;
	subTitle: string;
	content: string;
	options: AccordionOption[];
}
const items: AccordionItemData[] = [
	{
		id: 'project-setup',
		title: 'Project Setup',
		subTitle: 'Essential configuration for your new project',
		content: 'Complete these setup steps to ensure your project is properly configured and ready for development.',
		options: [
			{ id: 'install-deps', label: 'Install dependencies' },
			{ id: 'config-env', label: 'Configure environment variables' },
			{ id: 'setup-db', label: 'Set up database connection' },
		],
	},
	{
		id: 'code-quality',
		title: 'Code Quality Checks',
		subTitle: 'Ensure your code meets quality standards',
		content: "Complete these tasks to ensure your code meets the project's quality standards before submission.",
		options: [
			{ id: 'run-linter', label: 'Run code linter' },
			{ id: 'run-tests', label: 'Execute unit tests' },
			{ id: 'type-check', label: 'Verify type safety' },
		],
	},
	{
		id: 'deployment',
		title: 'Deployment Checklist',
		subTitle: 'Pre-deployment verification steps',
		content: 'Complete these steps before deploying your application to production.',
		options: [
			{ id: 'build-prod', label: 'Build production bundle' },
			{ id: 'test-prod', label: 'Test in staging environment' },
			{ id: 'backup-data', label: 'Back up existing data' },
		],
	},
	{
		id: 'documentation',
		title: 'Documentation Requirements',
		subTitle: 'Essential documentation for your project',
		content: 'Ensure your project has complete documentation for users and future developers.',
		options: [
			{ id: 'update-readme', label: 'Update README.md' },
			{ id: 'api-docs', label: 'Document API endpoints' },
			{ id: 'component-docs', label: 'Document component usage' },
		],
	},
];

export function Accordion22() {
	// TODO inject: private readonly fb = inject(FormBuilder);
	const form = fb.group({});
	function initFormGroups(): void {
		items.forEach((item) => {
			const group = fb.group({});
			item.options.forEach((option) => {
				group.addControl(option.id, fb.control(false));
			});
			form.addControl(item.id, group);
		});
	}
	function isGroupFullyChecked(groupId: string): boolean {
		const group = form.get(groupId) as FormGroup;
		if (!group) {
			return false;
		}
		return Object.keys(group.controls).every((key) => group.get(key)?.value === true);
	}
	useEffect(() => {
		// TODO constructor

		initFormGroups();
	}, []);
	return (
		<div className="w-full max-w-[600px]">
			<div className="space-y-4">
				<h2 className="text-xl font-bold">Connected W/ checkbox and state</h2>
				<Accordion type="single">
					{items.map((item, index) => (
						<Fragment key={item.id}>
							<AccordionItem className="border-b-0!">
								<AccordionPrimitive.Header className="flex">
									<AccordionPrimitive.Trigger
										className="focus-visible:ring-ring/50 focus-visible:border-ring focus-visible:after:border-ring **:data-[slot=accordion-trigger-icon]:text-muted-foreground! group/accordion-trigger relative flex flex-1 items-center justify-between rounded-md border-0 border-transparent text-start text-sm font-medium transition-all outline-none hover:underline focus-visible:ring-3 aria-disabled:pointer-events-none aria-disabled:opacity-50 **:data-[slot=accordion-trigger-icon]:ms-auto **:data-[slot=accordion-trigger-icon]:text-[calc(var(--spacing)*4)] motion-reduce:transition-none"
										data-slot="accordion-trigger">
										<span className="flex items-center gap-3">
											<span
												className={cn('relative flex size-10 shrink-0 items-center justify-center rounded-full', {
													'bg-sky-500/5 text-sky-600': isGroupFullyChecked(item.id),
													'bg-red-500/5 text-red-600': !isGroupFullyChecked(item.id),
												})}
												aria-hidden="true">
												<CheckIcon
													className={cn('size-4 transition-all duration-200 motion-reduce:transition-none', {
														'scale-100 opacity-60': isGroupFullyChecked(item.id),
														'scale-95 opacity-0': !isGroupFullyChecked(item.id),
													})}
												/>
												<MinusIcon
													className={cn('absolute size-4 transition-all duration-200 motion-reduce:transition-none', {
														'scale-95 opacity-0': isGroupFullyChecked(item.id),
														'scale-100 opacity-60': !isGroupFullyChecked(item.id),
													})}
												/>
											</span>{' '}
											{item.title}
										</span>
										<ChevronDownIcon
											className="pointer-events-none shrink-0 group-aria-expanded/accordion-trigger:hidden"
											data-slot="accordion-trigger-icon"
										/>
										<ChevronUpIcon
											className="pointer-events-none shrink-0 group-aria-expanded/accordion-trigger:inline group-aria-[expanded=false]/accordion-trigger:hidden"
											data-slot="accordion-trigger-icon"
										/>
									</AccordionPrimitive.Trigger>
								</AccordionPrimitive.Header>
								<AccordionContent
									className={cn('text-muted-foreground ml-5 border-l ps-8 [&>div>p]:pb-0', {
										'border-sky-600/20': isGroupFullyChecked(item.id),
									})}>
									<div formGroupName={item.id}>
										<div className="space-y-4">
											<p className="mb-4">{item.content}</p>
											<div className="grid gap-2">
												{item.options.map((option, index) => (
													<div key={option.id} className="flex items-center space-x-2">
														<Label className="text-primary flex items-center" htmlFor={option.id}>
															<Checkbox className="mr-2" id={option.id} /> {option.label}
														</Label>
													</div>
												))}
											</div>
										</div>
									</div>
								</AccordionContent>
							</AccordionItem>
							<div
								className={cn('ml-5 h-4 border-l ps-8 last:hidden', {
									'border-sky-600/20': isGroupFullyChecked(item.id),
								})}
							/>
						</Fragment>
					))}
				</Accordion>
			</div>
		</div>
	);
}
