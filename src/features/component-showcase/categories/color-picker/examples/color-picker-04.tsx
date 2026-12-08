import { ColorPicker, ColorPresets, ColorValueEditor } from '@/components/sim/color-picker';
import { useState } from 'react';

const SAVED_COLORS = [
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

export function ColorPicker04() {
	const [value, setValue] = useState('#171717');
	const [savedColors, setSavedColors] = useState<readonly string[]>(SAVED_COLORS);
	return (
		<div>
			<ColorPicker
				className="w-[248px] gap-0 rounded-xl p-[15px]"
				value={value}
				onValueChange={setValue}
				format={'hex'}
				presets={savedColors}
				onPresetsChange={setSavedColors}>
				<ColorPresets className="gap-3 **:data-[slot=color-preset]:rounded-full" label="Saved" showLabelChevron />
				<ColorValueEditor className="mt-4 gap-0 [&>label]:sr-only" showFormat={false} />
			</ColorPicker>
		</div>
	);
}
