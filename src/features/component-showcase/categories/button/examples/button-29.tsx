import { Button } from '@/components/ui/button';
import { type LucideIcon, MinusIcon, PlusIcon, Volume1Icon, Volume2Icon, VolumeIcon, VolumeXIcon } from 'lucide-react';
import { createElement, useState } from 'react';

export function Button29() {
	const [volume, setVolume] = useState<number>(4);
	const volumeIcon = getVolumeIcon();
	function decreaseVolume(): void {
		if (volume === 0) {
			return;
		}
		setVolume(volume - 1);
	}
	function increaseVolume(): void {
		if (volume === 6) {
			return;
		}
		setVolume(volume + 1);
	}
	function getVolumeIcon(): LucideIcon {
		const vol = volume;
		if (vol === 0) {
			return VolumeXIcon;
		}
		if (vol < 3) {
			return VolumeIcon;
		}
		if (vol < 5) {
			return Volume1Icon;
		}
		return Volume2Icon;
	}
	return (
		<div>
			<div className="inline-flex items-center">
				<Button
					className="rounded-full"
					variant="outline"
					size="icon"
					disabled={volume === 0}
					onClick={() => decreaseVolume()}>
					<MinusIcon />
				</Button>
				<div className="flex items-center gap-2 px-3 text-sm">
					{createElement(volumeIcon, { className: 'size-4 opacity-60' })}
					<span className="ms-2">{volume}</span>
				</div>
				<Button
					className="rounded-full"
					variant="outline"
					size="icon"
					disabled={volume === 6}
					onClick={() => increaseVolume()}>
					<PlusIcon />
				</Button>
			</div>
		</div>
	);
}
