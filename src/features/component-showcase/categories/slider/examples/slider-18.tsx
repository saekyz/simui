import { Button } from '@/components/ui/button';
import { labelClass } from '@/components/ui/label';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Slider } from '@/components/ui/slider';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';
import { cn } from '@/lib/utils';
import { SaveIcon, XIcon } from 'lucide-react';
import { useState } from 'react';

interface ProfileSetting {
	setting60Hz: number;
	setting250Hz: number;
	setting1kHz: number;
	setting4kHz: number;
	setting16kHz: number;
}

interface Profile {
	name: string;
	settings: ProfileSetting;
}
const skipInterval = 2;
const ticks = [...Array(11)].map((_, i) => i);
const valueLabels = ['-5', '-4', '-3', '-2', '-1', '0', '1', '2', '3', '4', '5'];

export function Slider18() {
	const [slider60Hz, setSlider60Hz] = useState([-1]);
	const [slider250Hz, setSlider250Hz] = useState([3]);
	const [slider1000Hz, setSlider1000Hz] = useState([1]);
	const [slider4000Hz, setSlider4000Hz] = useState([2]);
	const [slider16000Hz, setSlider16000Hz] = useState([-4]);
	const [savedProfile, setSavedProfile] = useState<Profile[]>([
		{
			name: 'Bass Boost',
			settings: {
				setting60Hz: 4,
				setting250Hz: 0,
				setting1kHz: 2,
				setting4kHz: 1,
				setting16kHz: -4,
			},
		},
		{
			name: 'Vocal Boost',
			settings: {
				setting60Hz: -2,
				setting250Hz: 4,
				setting1kHz: 1,
				setting4kHz: 4,
				setting16kHz: -1,
			},
		},
		{
			name: 'Treble Boost',
			settings: {
				setting60Hz: -3,
				setting250Hz: 3,
				setting1kHz: 0,
				setting4kHz: 1,
				setting16kHz: 4,
			},
		},
	]);
	const [profileCount, setProfileCount] = useState(1);
	function onLoadProfile(settings: ProfileSetting): void {
		setSlider60Hz([settings.setting60Hz]);
		setSlider250Hz([settings.setting250Hz]);
		setSlider1000Hz([settings.setting1kHz]);
		setSlider4000Hz([settings.setting4kHz]);
		setSlider16000Hz([settings.setting16kHz]);
	}
	function saveProfile(): void {
		const newProfile: Profile = {
			name: `Profile ${profileCount}`,
			settings: {
				setting60Hz: slider60Hz[0],
				setting250Hz: slider250Hz[0],
				setting1kHz: slider1000Hz[0],
				setting4kHz: slider4000Hz[0],
				setting16kHz: slider16000Hz[0],
			},
		};
		setSavedProfile((profiles) => [...profiles, newProfile]);
		setProfileCount((count) => count + 1);
	}
	function onRemoveProfile(index: number): void {
		setSavedProfile((profiles) => profiles.filter((_, i) => i !== index));
	}
	return (
		<div className="h-100 w-full">
			<span className={cn(labelClass, 'mb-4')}>Equalizer</span>
			<table className="w-full border-0">
				<thead>
					<tr className="border-0">
						<td>
							<Tooltip>
								<TooltipTrigger asChild>
									<Button className="size-8" variant="outline" size="icon" onClick={() => saveProfile()}>
										<SaveIcon className="size-4 opacity-60" />
									</Button>
								</TooltipTrigger>
								<TooltipContent>
									<span className="flex items-center">
										Save profile{' '}
										<span className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-full">
											<svg
												className="bg-primary fill-primary block size-2.5 translate-y-[calc(-50%-2px)] rotate-45 rounded-xs"
												width="10"
												height="5"
												viewBox="0 0 30 10"
												preserveAspectRatio="none">
												<polygon points="0,0 30,0 15,10" />
											</svg>
										</span>
									</span>
								</TooltipContent>
							</Tooltip>
						</td>
						<th className="text-muted-foreground border-0 pb-2 text-left text-xs font-normal">
							<div className="text-muted-foreground mt-3 flex w-full items-center justify-between gap-1 px-3 text-xs font-medium">
								{ticks.map((tick, index) => (
									<span key={tick} className="flex w-0 flex-col items-center justify-center gap-2">
										<span className={cn({ 'opacity-0': tick % skipInterval !== 0 })}>{valueLabels[tick]}</span>
										<span className={cn('bg-muted-foreground/70 h-1 w-px', { 'h-0.5!': tick % skipInterval !== 0 })} />
									</span>
								))}
							</div>
						</th>
					</tr>
				</thead>
				<tbody className="space-y-2">
					<tr className="h-8 border-0">
						<td className="text-muted-foreground w-10 border-0 py-1 text-xs">60</td>
						<td className="border-0 py-1">
							<Slider
								className="[&>div>span]:h-4 [&>div>span]:w-6 [&>div>span]:rounded"
								min={-5}
								max={5}
								value={slider60Hz}
								onValueChange={setSlider60Hz}
							/>
						</td>
					</tr>
					<tr className="h-8 border-0">
						<td className="text-muted-foreground w-10 border-0 py-1 text-xs">250</td>
						<td className="border-0 py-1">
							<Slider
								className="[&>div>span]:h-4 [&>div>span]:w-6 [&>div>span]:rounded"
								min={-5}
								max={5}
								value={slider250Hz}
								onValueChange={setSlider250Hz}
							/>
						</td>
					</tr>
					<tr className="h-8 border-0">
						<td className="text-muted-foreground w-10 border-0 py-1 text-xs">1k</td>
						<td className="border-0 py-1">
							<Slider
								className="[&>div>span]:h-4 [&>div>span]:w-6 [&>div>span]:rounded"
								min={-5}
								max={5}
								value={slider1000Hz}
								onValueChange={setSlider1000Hz}
							/>
						</td>
					</tr>
					<tr className="h-8 border-0">
						<td className="text-muted-foreground w-10 border-0 py-1 text-xs">4k</td>
						<td className="border-0 py-1">
							<Slider
								className="[&>div>span]:h-4 [&>div>span]:w-6 [&>div>span]:rounded"
								min={-5}
								max={5}
								value={slider4000Hz}
								onValueChange={setSlider4000Hz}
							/>
						</td>
					</tr>
					<tr className="h-8 border-0">
						<td className="text-muted-foreground w-10 border-0 py-1 text-xs">16k</td>
						<td className="border-0 py-1">
							<Slider
								className="[&>div>span]:h-4 [&>div>span]:w-6 [&>div>span]:rounded"
								min={-5}
								max={5}
								value={slider16000Hz}
								onValueChange={setSlider16000Hz}
							/>
						</td>
					</tr>
				</tbody>
			</table>
			<span className={cn(labelClass, 'mt-6 mb-4 block')}>Setting profiles</span>
			<ScrollArea className="h-25">
				<div className="flex w-full flex-row flex-wrap gap-2 py-2">
					{savedProfile.map((savedProfile, i) => (
						<div key={index}>
							<div className="relative w-fit">
								<Button className="flex-1" variant="outline" onClick={() => onLoadProfile(savedProfile.settings)}>
									{savedProfile.name}
								</Button>
								<Button
									className="border-background absolute -top-2 -right-2 size-5 cursor-pointer rounded-full border-2"
									size="icon"
									onClick={() => onRemoveProfile(i)}>
									<XIcon className="size-3" />
								</Button>
							</div>
						</div>
					))}
				</div>
			</ScrollArea>
		</div>
	);
}
