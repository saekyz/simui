import { themeService } from '@core/services/theme.service';
import { RemSlider } from './rem-slider';

export function RadiusSlider() {
	return (
		<RemSlider
			tokenKey="radius"
			label="Radius"
			min={0}
			max={5}
			defaultValue={1}
			apply={(value) => themeService.applyRadius(value)}
		/>
	);
}
