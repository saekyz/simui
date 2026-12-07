import {
	ColorAdjustmentControls,
	ColorArea,
	ColorPicker,
	ColorPresets,
	ColorValueEditor,
	type ColorPickerFormat,
} from '@/components/sim/color-picker';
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

export function ColorPicker08() {
	const [value, setValue] = useState('#404040');
	const [format, setFormat] = useState<ColorPickerFormat>('hex');
	return (
		<div>
			<ColorPicker
				className="w-[380px] max-w-[calc(100vw-2rem)] gap-3 rounded-2xl p-3"
				value={value}
				onValueChange={setValue}
				format={'hex'}
				presets={presets}>
				<ColorArea />
				<div className="grid gap-2">
					<span className="text-sm font-medium">Opacity</span>
					<ColorAdjustmentControls />
				</div>
				<ColorValueEditor className="gap-0 [&>label]:sr-only" />
				<ColorPresets
					className="**:data-[slot=color-preset]:size-5 **:data-[slot=color-preset]:rounded-full"
					label="Saved"
				/>
			</ColorPicker>
		</div>
	);
}
