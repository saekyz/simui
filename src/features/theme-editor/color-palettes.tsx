import { ColorCard } from '@/features/theme-editor/color-card';
import { ColorPairCard } from '@/features/theme-editor/color-pair-card';
import { ColorTypeSelector } from '@/features/theme-editor/color-type-selector';
import { useCurrentThemeStyles } from '@core/services/theme-storage.store';
import type { ThemeStyleProps } from '@shared/types/theme';
export function ColorPalettes() {
	const currentStyles = useCurrentThemeStyles();
	function styles(): ThemeStyleProps {
		return currentStyles!;
	}
	return (
		<>
			<div className="flex flex-col gap-8">
				<header className="border-border bg-background/95 sticky top-0 z-10 -mx-4 flex flex-col gap-3 overflow-hidden rounded-t-xl border-b px-4 py-3 backdrop-blur-sm sm:flex-row sm:items-center sm:justify-between">
					<div>
						<h2 className="text-base font-semibold">Theme colors</h2>
						<p className="text-muted-foreground text-sm">Edit semantic color pairs and check their text contrast.</p>
					</div>
					<div className="flex items-center gap-2">
						<span className="text-muted-foreground text-xs font-medium">Color format</span>
						<ColorTypeSelector />
					</div>
				</header>
				<section className="flex flex-col gap-3" aria-labelledby="core-colors-heading">
					<div>
						<h3 className="text-sm font-semibold" id="core-colors-heading">
							Core colors
						</h3>
						<p className="text-muted-foreground text-xs">Page surfaces and primary actions.</p>
					</div>
					<div className="grid grid-cols-1 gap-4 lg:grid-cols-2 2xl:grid-cols-3">
						<ColorPairCard
							label="Page"
							previewLabel="Body text"
							surfaceName="Background"
							surfaceKey="background"
							foregroundName="Foreground"
							foregroundKey="foreground"
							surfaceColor={styles().background}
							foregroundColor={styles().foreground}
						/>
						<ColorPairCard
							label="Primary"
							previewLabel="Primary action"
							surfaceName="Primary"
							surfaceKey="primary"
							foregroundName="On primary"
							foregroundKey="primary-foreground"
							surfaceColor={styles().primary}
							foregroundColor={styles()['primary-foreground']}
						/>
					</div>
				</section>
				<section className="flex flex-col gap-3" aria-labelledby="supporting-colors-heading">
					<div>
						<h3 className="text-sm font-semibold" id="supporting-colors-heading">
							Supporting colors
						</h3>
						<p className="text-muted-foreground text-xs">Secondary actions, highlights, and quiet content.</p>
					</div>
					<div className="grid grid-cols-1 gap-4 lg:grid-cols-2 2xl:grid-cols-3">
						<ColorPairCard
							label="Secondary"
							previewLabel="Secondary action"
							surfaceName="Secondary"
							surfaceKey="secondary"
							foregroundName="On secondary"
							foregroundKey="secondary-foreground"
							surfaceColor={styles().secondary}
							foregroundColor={styles()['secondary-foreground']}
						/>
						<ColorPairCard
							label="Accent"
							previewLabel="Highlighted item"
							surfaceName="Accent"
							surfaceKey="accent"
							foregroundName="On accent"
							foregroundKey="accent-foreground"
							surfaceColor={styles().accent}
							foregroundColor={styles()['accent-foreground']}
						/>
						<ColorPairCard
							label="Muted"
							previewLabel="Supporting text"
							surfaceName="Muted"
							surfaceKey="muted"
							foregroundName="Muted foreground"
							foregroundKey="muted-foreground"
							surfaceColor={styles().muted}
							foregroundColor={styles()['muted-foreground']}
						/>
					</div>
				</section>
				<section className="flex flex-col gap-3" aria-labelledby="component-colors-heading">
					<div>
						<h3 className="text-sm font-semibold" id="component-colors-heading">
							Component surfaces
						</h3>
						<p className="text-muted-foreground text-xs">Containers and floating overlays.</p>
					</div>
					<div className="grid grid-cols-1 gap-4 lg:grid-cols-2 2xl:grid-cols-3">
						<ColorPairCard
							label="Card"
							previewLabel="Card content"
							surfaceName="Card"
							surfaceKey="card"
							foregroundName="Card foreground"
							foregroundKey="card-foreground"
							surfaceColor={styles().card}
							foregroundColor={styles()['card-foreground']}
						/>
						<ColorPairCard
							label="Popover"
							previewLabel="Overlay content"
							surfaceName="Popover"
							surfaceKey="popover"
							foregroundName="Popover foreground"
							foregroundKey="popover-foreground"
							surfaceColor={styles().popover}
							foregroundColor={styles()['popover-foreground']}
						/>
					</div>
				</section>
				<section className="flex flex-col gap-3" aria-labelledby="control-colors-heading">
					<div>
						<h3 className="text-sm font-semibold" id="control-colors-heading">
							Controls
						</h3>
						<p className="text-muted-foreground text-xs">Borders, form fields, and keyboard focus.</p>
					</div>
					<div className="grid grid-cols-1 gap-4 lg:grid-cols-2 2xl:grid-cols-3">
						<ColorCard name="Border" colorKey="border" color={styles().border} />
						<ColorCard name="Input" colorKey="input" color={styles().input} />
						<ColorCard name="Focus ring" colorKey="ring" color={styles().ring} />
					</div>
				</section>
				<section className="flex flex-col gap-3" aria-labelledby="feedback-colors-heading">
					<div>
						<h3 className="text-sm font-semibold" id="feedback-colors-heading">
							Feedback
						</h3>
						<p className="text-muted-foreground text-xs">Destructive actions and error states.</p>
					</div>
					<div className="grid grid-cols-1 gap-4 lg:grid-cols-2 2xl:grid-cols-3">
						<ColorPairCard
							label="Destructive"
							previewLabel="Delete item"
							surfaceName="Destructive"
							surfaceKey="destructive"
							foregroundName="On destructive"
							foregroundKey="destructive-foreground"
							surfaceColor={styles().destructive}
							foregroundColor={styles()['destructive-foreground']}
						/>
					</div>
				</section>
				<section className="flex flex-col gap-3" aria-labelledby="sidebar-colors-heading">
					<div>
						<h3 className="text-sm font-semibold" id="sidebar-colors-heading">
							Sidebar
						</h3>
						<p className="text-muted-foreground text-xs">Navigation surfaces, actions, and controls.</p>
					</div>
					<div className="grid grid-cols-1 gap-4 lg:grid-cols-2 2xl:grid-cols-3">
						<ColorPairCard
							label="Sidebar"
							previewLabel="Navigation item"
							surfaceName="Sidebar background"
							surfaceKey="sidebar"
							foregroundName="Sidebar foreground"
							foregroundKey="sidebar-foreground"
							surfaceColor={styles().sidebar}
							foregroundColor={styles()['sidebar-foreground']}
						/>
						<ColorPairCard
							label="Sidebar primary"
							previewLabel="Active item"
							surfaceName="Sidebar primary"
							surfaceKey="sidebar-primary"
							foregroundName="On sidebar primary"
							foregroundKey="sidebar-primary-foreground"
							surfaceColor={styles()['sidebar-primary']}
							foregroundColor={styles()['sidebar-primary-foreground']}
						/>
						<ColorPairCard
							label="Sidebar accent"
							previewLabel="Hovered item"
							surfaceName="Sidebar accent"
							surfaceKey="sidebar-accent"
							foregroundName="On sidebar accent"
							foregroundKey="sidebar-accent-foreground"
							surfaceColor={styles()['sidebar-accent']}
							foregroundColor={styles()['sidebar-accent-foreground']}
						/>
					</div>
					<div className="grid grid-cols-1 gap-4 lg:grid-cols-2 2xl:grid-cols-3">
						<ColorCard name="Sidebar border" colorKey="sidebar-border" color={styles()['sidebar-border']} />
						<ColorCard name="Sidebar focus ring" colorKey="sidebar-ring" color={styles()['sidebar-ring']} />
					</div>
				</section>
			</div>
		</>
	);
}
