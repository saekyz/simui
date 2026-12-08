import {
	ColorAdjustmentControls,
	ColorPalette,
	ColorPicker,
	ColorPresets,
	ColorValueEditor,
	type ColorPickerFormat,
} from '@/components/sim/color-picker';
import { Button } from '@/components/ui/button';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { useState } from 'react';

const PRESETS = [
	'#0A0A0A',
	'#171717',
	'#262626',
	'#404040',
	'#525252',
	'#737373',
	'#A3A3A3',
	'#D4D4D4',
	'#E5E5E5',
	'#F5F5F5',
	'#FAFAFA',
	'#FFFFFF',
] as const;
const presets = PRESETS;

export function ColorPicker07() {
	const [value, setValue] = useState('#404040');
	const [format, setFormat] = useState<ColorPickerFormat>('hex');
	return (
		<div>
			<Popover>
				<PopoverTrigger asChild>
					<Button
						className="h-10 min-w-52 justify-start gap-3 px-3 font-mono text-xs"
						type="button"
						variant="outline"
						aria-label="Open color palette">
						<span className="size-5 rounded-sm border shadow-xs" style={{ background: value }} />
						<span className="truncate">{value}</span>
					</Button>
				</PopoverTrigger>
				<PopoverContent
					unstyled
					sideOffset={8}
					className="w-auto max-w-[calc(100vw-1rem)] bg-transparent p-0 shadow-none ring-0">
					<ColorPicker
						className="w-[380px] max-w-[calc(100vw-1rem)] gap-4 rounded-2xl p-5"
						value={value}
						onValueChange={setValue}
						format={format}
						onFormatChange={setFormat}
						presets={presets}>
						<ColorPalette />
						<div className="grid gap-2">
							<span className="text-sm font-medium">Opacity</span>
							<ColorAdjustmentControls showEyeDropper={false} showHue={false} />
						</div>
						<ColorValueEditor className="gap-0 [&>label]:sr-only" />
						<ColorPresets
							className="**:data-[slot=color-preset]:size-5 **:data-[slot=color-preset]:rounded-full"
							label="Saved"
						/>
					</ColorPicker>
				</PopoverContent>
			</Popover>
		</div>
	);
}
