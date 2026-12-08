import { Radio15 } from '@/features/component-showcase/categories/radio/examples/radio-15';
import { Slider13 } from '@/features/component-showcase/categories/slider/examples/slider-13';

import { Button } from '@/components/ui/button';
import { ButtonGroup } from '@/components/ui/button-group';
import {
	Field,
	FieldContent,
	FieldDescription,
	FieldGroup,
	FieldLabel,
	FieldLegend,
	FieldSeparator,
	FieldSet,
	FieldTitle,
} from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Switch } from '@/components/ui/switch';
import { MinusIcon, PlusIcon } from 'lucide-react';
import { useState } from 'react';

export function AppearanceSettings() {
	const [_gpuCount, setGpuCount] = useState(8);
	function _gpuCountIncrease(): void {
		setGpuCount((count) => count + 1);
	}
	function _gpuCountDecrease(): void {
		setGpuCount((count) => Math.max(0, count - 1));
	}
	return (
		<div>
			<FieldSet>
				<FieldGroup>
					<FieldSet>
						<FieldLegend>Compute Environment</FieldLegend>
						<FieldDescription>Select the compute environment for your cluster.</FieldDescription>
						<RadioGroup defaultValue="kubernetes">
							<FieldLabel htmlFor="kubernetes">
								<Field orientation="horizontal">
									<FieldContent>
										<FieldTitle>Kubernetes</FieldTitle>
										<FieldDescription>Run GPU workloads on a K8s configured cluster.</FieldDescription>
									</FieldContent>
									<RadioGroupItem value="kubernetes" id="kubernetes" />
								</Field>
							</FieldLabel>
							<FieldLabel htmlFor="virtual-machine">
								<Field orientation="horizontal">
									<FieldContent>
										<FieldTitle>Virtual Machine</FieldTitle>
										<FieldDescription>Access a VM configured cluster to run GPU workloads.</FieldDescription>
									</FieldContent>
									<RadioGroupItem value="virtual-machine" id="virtual-machine" />
								</Field>
							</FieldLabel>
						</RadioGroup>
					</FieldSet>
				</FieldGroup>
				<FieldSeparator />
				<Radio15 />
				<Slider13 />
				<FieldSeparator />
				<Field orientation="horizontal">
					<FieldContent>
						<FieldLabel htmlFor="field-input-preview-gpus">Number of GPUs</FieldLabel>
						<FieldDescription>You can add more later.</FieldDescription>
					</FieldContent>
					<ButtonGroup>
						<Input
							className="h-8 w-14! font-mono"
							id="field-input-preview-gpus"
							value={_gpuCount}
							onChange={(event) => setGpuCount(Number(event.target.value) || 0)}
						/>
						<Button variant="outline" size="icon-sm" onClick={() => _gpuCountDecrease()}>
							<MinusIcon className="size-4" />
						</Button>
						<Button variant="outline" size="icon-sm" onClick={() => _gpuCountIncrease()}>
							<PlusIcon className="size-4" />
						</Button>
					</ButtonGroup>
				</Field>
				<FieldSeparator />
				<Field orientation="horizontal">
					<FieldContent>
						<FieldLabel htmlFor="exp-wallpaper-tinting">Wallpaper Tinting</FieldLabel>
						<FieldDescription>Allow the wallpaper to be tinted.</FieldDescription>
					</FieldContent>
					<Switch id="exp-wallpaper-tinting" />
				</Field>
			</FieldSet>
		</div>
	);
}
