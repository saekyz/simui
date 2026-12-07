import {
	ColorAdjustmentControls,
	ColorArea,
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

export function ColorPicker01() {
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
						aria-label="Open color picker">
						<span className="size-5 rounded-sm border shadow-xs" style={{ background: value }} />
						<span className="truncate">{value}</span>
					</Button>
				</PopoverTrigger>
				<PopoverContent
					unstyled
					sideOffset={8}
					className="w-auto max-w-[calc(100vw-1rem)] bg-transparent p-0 shadow-none ring-0">
					<ColorPicker
						value={value}
						onValueChange={setValue}
						format={format}
						onFormatChange={setFormat}
						presets={presets}>
						<ColorArea />
						<ColorAdjustmentControls />
						<ColorValueEditor />
						<ColorPresets />
					</ColorPicker>
				</PopoverContent>
			</Popover>
		</div>
	);
}
