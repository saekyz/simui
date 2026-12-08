import { ComponentBadges } from './component-badges';

const PAGES_WITHOUT_BADGES = ['Introduction', 'Terms and Conditions', 'Privacy Policy'];

export function ComponentHeader({ name, description }: { name: string; description: string }) {
	return (
		<>
			<div className="mt-[50px] mb-[25px] flex flex-col items-center justify-center gap-1">
				<div className="text-4xl font-bold">{name}</div>
				<div className="text-muted-foreground max-w-[800px] text-center text-lg">{description}</div>
			</div>
			{!PAGES_WITHOUT_BADGES.includes(name) && <ComponentBadges />}
		</>
	);
}
