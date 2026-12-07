import { ColorPicker, ColorPresets, ColorValueEditor } from '@/components/sim/color-picker';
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

export function ColorPicker03() {
	const [value, setValue] = useState('#404040');
	return (
		<div>
			<ColorPicker
				className="w-[248px] gap-3 rounded-xl p-3"
				value={value}
				onValueChange={setValue}
				format={'hex'}
				presets={presets}>
				<ColorPresets className="**:data-[slot=color-preset]:rounded-full" />
				<div className="flex items-center justify-between gap-2">
					<span className="text-sm font-medium">Custom</span>
					<ColorValueEditor className="[&>label]:sr-only" showFormat={false} showOpacity={false} />
				</div>
			</ColorPicker>
		</div>
	);
}
