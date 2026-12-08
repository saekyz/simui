import { FieldSeparator } from '@/components/ui/field';
import { FileUpload05 } from '@/features/component-showcase/categories/file-upload/examples/file-upload-05';
import { AppearanceSettings } from '@/features/theme-editor/overview/components/appearance-settings';
import { ButtonGroupDemo } from '@/features/theme-editor/overview/components/button-group-demo';
import { ButtonGroupInputGroup } from '@/features/theme-editor/overview/components/button-group-input-group';
import { ButtonGroupNested } from '@/features/theme-editor/overview/components/button-group-nested';
import { ButtonGroupPopover } from '@/features/theme-editor/overview/components/button-group-popover';
import { DayToggle } from '@/features/theme-editor/overview/components/day-toggle';
import { EmptyAvatarGroup } from '@/features/theme-editor/overview/components/empty-avatar-group';
import { FieldCheckbox } from '@/features/theme-editor/overview/components/field-checkbox';
import { FieldDemo } from '@/features/theme-editor/overview/components/field-demo';
import { FieldHear } from '@/features/theme-editor/overview/components/field-hear';
import { FieldSlider } from '@/features/theme-editor/overview/components/field-slider';
import { InputGroupDemo } from '@/features/theme-editor/overview/components/input-group';
import { InputGroupButtonExample } from '@/features/theme-editor/overview/components/input-group-button-example';
import { ItemDemo } from '@/features/theme-editor/overview/components/item-demo';
import { NotionPrompt } from '@/features/theme-editor/overview/components/notion-prompt';
import { PasswordDemo } from '@/features/theme-editor/overview/components/password';
import { SpinnerBadge } from '@/features/theme-editor/overview/components/spinner-badge';
import { SpinnerEmpty } from '@/features/theme-editor/overview/components/spinner-empty';

export function OverviewExample() {
	return (
		<>
			<div className="mx-auto hidden h-full grid-cols-1 gap-8 md:grid md:grid-cols-2 lg:grid-cols-2 xl:hidden xl:grid-cols-3 xl:gap-6 2xl:grid 2xl:grid-cols-4 2xl:gap-8">
				<div className="flex flex-col gap-6 *:[div]:w-full *:[div]:max-w-full">
					<FieldDemo />
				</div>
				<div className="flex flex-col gap-6 *:[div]:w-full *:[div]:max-w-full">
					<EmptyAvatarGroup />
					<SpinnerBadge />
					<ButtonGroupInputGroup />
					<FieldSlider />
					<InputGroupDemo />
					<FieldSeparator />
					<PasswordDemo />
					<FieldSeparator />
					<DayToggle />
				</div>
				<div className="flex flex-col gap-6 *:[div]:w-full *:[div]:max-w-full">
					<InputGroupButtonExample />
					<ItemDemo />
					<FieldSeparator className="my-4">Appearance Settings</FieldSeparator>
					<AppearanceSettings />
				</div>
				<div className="flex flex-col gap-6 *:[div]:w-full *:[div]:max-w-full">
					<NotionPrompt />
					<ButtonGroupDemo />
					<FieldCheckbox />
					<div className="flex justify-between gap-4">
						<ButtonGroupNested />
						<ButtonGroupPopover />
					</div>
					<FieldHear />
					<SpinnerEmpty />
					<FileUpload05 />
				</div>
			</div>
			<div className="mx-auto grid h-full grid-cols-1 gap-8 md:hidden xl:grid xl:grid-cols-3 xl:gap-6 2xl:hidden 2xl:gap-8">
				<div className="flex flex-col gap-6 *:[div]:w-full *:[div]:max-w-full">
					<FieldDemo />
					<NotionPrompt />
					<SpinnerEmpty />
				</div>
				<div className="flex flex-col gap-6 *:[div]:w-full *:[div]:max-w-full">
					<EmptyAvatarGroup />
					<SpinnerBadge />
					<ButtonGroupInputGroup />
					<FieldSlider />
					<InputGroupDemo />
					<FieldSeparator />
					<PasswordDemo />
					<FieldSeparator />
					<DayToggle />
					<div className="flex justify-between gap-4">
						<ButtonGroupNested />
						<ButtonGroupPopover />
					</div>
					<ButtonGroupDemo />
					<FieldCheckbox />
					<FieldHear />
				</div>
				<div className="flex flex-col gap-6 *:[div]:w-full *:[div]:max-w-full">
					<InputGroupButtonExample />
					<ItemDemo />
					<FieldSeparator className="my-4">Appearance Settings</FieldSeparator>
					<AppearanceSettings />
					<FileUpload05 />
				</div>
			</div>
		</>
	);
}
