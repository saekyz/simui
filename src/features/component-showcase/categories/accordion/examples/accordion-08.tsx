import { Accordion, AccordionContent, AccordionItem } from '@/components/ui/accordion';
import { MinusIcon, PlusIcon } from 'lucide-react';
import { Accordion as AccordionPrimitive } from 'radix-ui';

interface AccordionItemData {
	id: string;
	title: string;
	subTitle: string;
	content: string;
}
const items: AccordionItemData[] = [
	{
		id: 'acc-08-1',
		title: 'Connected accounts',
		subTitle: 'Manage your linked social and work accounts',
		content:
			'Connect your accounts from Google, GitHub, or Microsoft to enable single sign-on and streamline your workflow. Connected accounts can be used for quick login and importing your preferences across platforms. You can revoke access to any connected account at any time.',
	},
	{
		id: 'acc-08-2',
		title: 'Notifications',
		subTitle: 'Customize your notification preferences',
		content:
			'Choose which updates you want to receive. You can get notifications for: security alerts, billing updates, newsletter and product announcements, usage reports, and scheduled maintenance. Notifications can be delivered via email, SMS, or push notifications on your devices.',
	},
	{
		id: 'acc-08-3',
		title: '2-step verification',
		subTitle: 'Add an extra layer of security to your account',
		content:
			'Protect your account with two-factor authentication. You can use authenticator apps like Google Authenticator or Authy, receive SMS codes, or use security keys like YubiKey. We recommend using an authenticator app for the most secure experience.',
	},
	{
		id: 'acc-08-4',
		title: 'Contact support',
		subTitle: "We're here to help 24/7",
		content:
			'Our support team is available around the ClockIcon to assist you. For billing inquiries, technical issues, or general questions, you can reach us through live chat, email at support@example.com, or schedule a call with our technical team. Premium support is available for enterprise customers.',
	},
];

export function Accordion08() {
	return (
		<div className="w-full max-w-[600px]">
			<div className="space-y-4">
				<h2 className="text-xl font-bold">W/ sub-header and plus-minus</h2>
				<Accordion type="single">
					{items.map((item, index) => (
						<AccordionItem key={item.id}>
							<AccordionPrimitive.Header className="flex">
								<AccordionPrimitive.Trigger
									className="focus-visible:ring-ring/50 focus-visible:border-ring focus-visible:after:border-ring **:data-[slot=accordion-trigger-icon]:text-muted-foreground! group/accordion-trigger relative flex flex-1 items-start justify-between rounded-md border border-transparent py-4 text-start text-sm font-medium transition-all outline-none hover:underline focus-visible:ring-3 aria-disabled:pointer-events-none aria-disabled:opacity-50 **:data-[slot=accordion-trigger-icon]:ms-auto **:data-[slot=accordion-trigger-icon]:text-[calc(var(--spacing)*4)] motion-reduce:transition-none"
									data-slot="accordion-trigger">
									<div className="flex flex-col items-start gap-1">
										<span>{item.title}</span>
										<span className="text-muted-foreground text-sm font-normal">{item.subTitle}</span>
									</div>
									<PlusIcon
										className="pointer-events-none shrink-0 group-aria-expanded/accordion-trigger:hidden"
										data-slot="accordion-trigger-icon"
									/>
									<MinusIcon
										className="pointer-events-none shrink-0 group-aria-expanded/accordion-trigger:inline group-aria-[expanded=false]/accordion-trigger:hidden"
										data-slot="accordion-trigger-icon"
									/>
								</AccordionPrimitive.Trigger>
							</AccordionPrimitive.Header>
							<AccordionContent>{item.content}</AccordionContent>
						</AccordionItem>
					))}
				</Accordion>
			</div>
		</div>
	);
}
