import { themeService } from '@core/services/theme.service';
import { RemSlider } from './rem-slider';

export function SpacingSlider() {
	return (
		<RemSlider
			tokenKey="spacing"
			label="Spacing"
			min={0.1}
			max={0.35}
			defaultValue={1}
			apply={(value) => themeService.applySpacing(value)}
		/>
	);
}
