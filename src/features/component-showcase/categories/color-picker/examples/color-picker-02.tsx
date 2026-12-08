import { ColorPicker, ColorPresets, ColorValueEditor, formatColor, parseColor } from '@/components/sim/color-picker';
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

export function ColorPicker02() {
	const [value, setValue] = useState('#404040');
	const displayValue = (() => {
		const parsed = parseColor(value);
		return parsed ? formatColor(parsed, 'hex').toUpperCase() : value;
	})();
	return (
		<div>
			<ColorPicker
				className="w-[220px] gap-4 p-1 pb-4"
				value={value}
				onValueChange={setValue}
				format={'hex'}
				presets={presets}>
				<div
					className="flex h-32 items-center justify-center rounded-xl border border-black/10 font-mono text-xl font-semibold text-white shadow-xs"
					aria-live="polite"
					style={{ background: value }}>
					<span className="sr-only">Selected color:</span>
					<span className="text-white/50" aria-hidden="true">
						{displayValue.slice(0, 1)}
					</span>
					<span>{displayValue.slice(1)}</span>
				</div>
				<ColorPresets className="mx-3 **:data-[slot=color-preset]:rounded-full [&>span]:sr-only" />
				<ColorValueEditor className="mx-3 w-auto [&_[data-slot=native-select-wrapper]]:hidden [&_label]:sr-only [&>div]:grid-cols-1" />
			</ColorPicker>
		</div>
	);
}
