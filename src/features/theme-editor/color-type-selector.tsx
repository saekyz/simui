import { Button } from '@/components/ui/button';
import {
	DropdownMenu,
	DropdownMenuCheckboxItem,
	DropdownMenuContent,
	DropdownMenuGroup,
	DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { useThemeStorageStore } from '@core/services/theme-storage.store';
import type { ColorType, ColorTypeItem } from '@shared/types/theme';
import { ChevronDownIcon } from 'lucide-react';

const COLOR_TYPES: ColorTypeItem[] = [
	{ label: 'HEX', value: 'hex' },
	{ label: 'HSL', value: 'hsl' },
	{ label: 'RGB', value: 'rgb' },
	{ label: 'OKLCH', value: 'oklch' },
] as const;
const colorTypes = COLOR_TYPES;

export function ColorTypeSelector({ select }: { select?: (value: ColorType) => void }) {
	const themeStorage = useThemeStorageStore();
	const selectedColorType = themeStorage.colorType;
	const selectedColorTypeLabel = (() => {
		return colorTypes.find((color) => color.value === selectedColorType)?.label;
	})();
	function onSelectColorType(colorType: ColorType): void {
		themeStorage.setColorType(colorType);
		select?.(colorType);
	}
	return (
		<>
			<DropdownMenu>
				<DropdownMenuTrigger asChild>
					<Button variant="outline">
						{selectedColorTypeLabel} <ChevronDownIcon className="size-4" />
					</Button>
				</DropdownMenuTrigger>
				<DropdownMenuContent className="w-56">
					<DropdownMenuGroup>
						{colorTypes.map((color, index) => (
							<DropdownMenuCheckboxItem
								key={color.value}
								checked={selectedColorType === color.value}
								onSelect={() => onSelectColorType(color.value)}>
								<span>{color.label}</span>
							</DropdownMenuCheckboxItem>
						))}
					</DropdownMenuGroup>
				</DropdownMenuContent>
			</DropdownMenu>
		</>
	);
}
