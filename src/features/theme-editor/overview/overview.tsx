import { FieldSeparator } from '@/components/ui/field';

export function OverviewExample() {
	return (
		<div>
			<div className="mx-auto hidden h-full grid-cols-1 gap-8 md:grid md:grid-cols-2 lg:grid-cols-2 xl:hidden xl:grid-cols-3 xl:gap-6 2xl:grid 2xl:grid-cols-4 2xl:gap-8">
				<div className="flex flex-col gap-6 *:[div]:w-full *:[div]:max-w-full">
					<app-field-demo />
				</div>
				<div className="flex flex-col gap-6 *:[div]:w-full *:[div]:max-w-full">
					<app-empty-avatar-group />
					<app-spinner-badge />
					<app-button-group-input-group />
					<app-field-slider />
					<app-input-group />
					<FieldSeparator />
					<app-password />
					<FieldSeparator />
					<app-day-toggle />
				</div>
				<div className="flex flex-col gap-6 *:[div]:w-full *:[div]:max-w-full">
					<app-input-group-button-example />
					<app-item-demo />
					<FieldSeparator className="my-4">Appearance Settings</FieldSeparator>
					<app-appearance-settings />
				</div>
				<div className="flex flex-col gap-6 *:[div]:w-full *:[div]:max-w-full">
					<app-notion-prompt />
					<app-button-group-demo />
					<app-field-checkbox />
					<div className="flex justify-between gap-4">
						<app-button-group-nested />
						<app-button-group-popover />
					</div>
					<app-field-hear />
					<app-spinner-empty />
					<sim-file-upload-05 />
				</div>
			</div>
			<div className="mx-auto grid h-full grid-cols-1 gap-8 md:hidden xl:grid xl:grid-cols-3 xl:gap-6 2xl:hidden 2xl:gap-8">
				<div className="flex flex-col gap-6 *:[div]:w-full *:[div]:max-w-full">
					<app-field-demo />
					<app-notion-prompt />
					<app-spinner-empty />
				</div>
				<div className="flex flex-col gap-6 *:[div]:w-full *:[div]:max-w-full">
					<app-empty-avatar-group />
					<app-spinner-badge />
					<app-button-group-input-group />
					<app-field-slider />
					<app-input-group />
					<FieldSeparator />
					<app-password />
					<FieldSeparator />
					<app-day-toggle />
					<div className="flex justify-between gap-4">
						<app-button-group-nested />
						<app-button-group-popover />
					</div>
					<app-button-group-demo />
					<app-field-checkbox />
					<app-field-hear />
				</div>
				<div className="flex flex-col gap-6 *:[div]:w-full *:[div]:max-w-full">
					<app-input-group-button-example />
					<app-item-demo />
					<FieldSeparator className="my-4">Appearance Settings</FieldSeparator>
					<app-appearance-settings />
					<sim-file-upload-05 />
				</div>
			</div>
		</div>
	);
}
