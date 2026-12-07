import {
	Attachment,
	AttachmentAction,
	AttachmentActions,
	AttachmentContent,
	AttachmentDescription,
	AttachmentTitle,
} from '@/components/ui/attachment';
import { PauseIcon, PlayIcon, RotateCcwIcon, XIcon } from 'lucide-react';
import { useEffect, useState } from 'react';

const FILE_SIZE_MB = 2.3;

const INITIAL_PROGRESS = 39;

const PROGRESS_INTERVAL_MS = 80;

const COMPLETION_HOLD_MS = 250;

export function Attachment13() {
	// TODO inject: private readonly destroyRef = inject(DestroyRef);
	const intervalId: ReturnType<typeof setInterval> = undefined;
	const completionTimeoutId: ReturnType<typeof setTimeout> = undefined;
	const [progressValue, setProgressValue] = useState(INITIAL_PROGRESS);
	const [isPaused, setIsPaused] = useState(true);
	const [isBackgroundWiped, setIsBackgroundWiped] = useState(false);
	const [intervalId, setIntervalId] = useState<ReturnType<typeof setInterval>>(undefined);
	const [completionTimeoutId, setCompletionTimeoutId] = useState<ReturnType<typeof setTimeout>>(undefined);
	const isComplete = progressValue === 100;
	const attachmentState: AttachmentState = (() => {
		if (isComplete) return 'done';
		return isPaused ? 'idle' : 'uploading';
	})();
	const uploadedSize = ((progressValue / 100) * FILE_SIZE_MB).toFixed(1);
	const statusText = (() => {
		if (isComplete) return `Upload complete · ${FILE_SIZE_MB} MB`;
		const status = isPaused ? 'Paused' : `Uploading ${progressValue}%`;
		return `${status} · ${uploadedSize} MB of ${FILE_SIZE_MB} MB`;
	})();
	const progressTransform = `scaleX(${progressValue / 100})`;
	const backgroundWipeTransform = `scaleX(${isBackgroundWiped ? 1 : 0})`;
	const uploadControl = (() => {
		if (isComplete) {
			return { icon: RotateCcwIcon, label: 'Upload create-ui.xlsx again' };
		}
		return isPaused
			? { icon: PlayIcon, label: 'Resume uploading create-ui.xlsx' }
			: { icon: PauseIcon, label: 'Pause uploading create-ui.xlsx' };
	})();
	function toggleUpload(): void {
		if (isComplete) {
			restartUpload();
			return;
		}
		if (isPaused) {
			setIsPaused(false);
			startUpload();
		} else {
			setIsPaused(true);
			stopInterval();
		}
	}
	function restartUpload(): void {
		stopTimers();
		setProgressValue(0);
		setIsPaused(false);
		setIsBackgroundWiped(false);
		startUpload();
	}
	function resetUpload(): void {
		stopTimers();
		setProgressValue(INITIAL_PROGRESS);
		setIsPaused(true);
		setIsBackgroundWiped(false);
	}
	function startUpload(): void {
		if (intervalId !== undefined || isComplete) return;
		setIntervalId(
			setInterval(() => {
				const nextProgress = Math.min(100, progressValue + 1);
				setProgressValue(nextProgress);
				if (nextProgress === 100) {
					stopInterval();
					setCompletionTimeoutId(
						setTimeout(() => {
							setIsBackgroundWiped(true);
							setCompletionTimeoutId(undefined);
						}, COMPLETION_HOLD_MS),
					);
				}
			}, PROGRESS_INTERVAL_MS),
		);
	}
	function stopInterval(): void {
		if (intervalId === undefined) return;
		clearInterval(intervalId);
		setIntervalId(undefined);
	}
	function stopTimers(): void {
		stopInterval();
		if (completionTimeoutId === undefined) return;
		clearTimeout(completionTimeoutId);
		setCompletionTimeoutId(undefined);
	}
	useEffect(() => {
		// TODO constructor

		destroyRef.onDestroy(() => stopTimers());
	}, []);
	return (
		<div className="w-full max-w-sm">
			<Attachment
				className="bg-background w-full items-start overflow-hidden data-[state=idle]:border-solid"
				state={attachmentState}>
				<div className="pointer-events-none absolute inset-0" aria-hidden="true">
					<div
						className="from-muted/25 to-muted size-full origin-left bg-linear-to-r transition-transform duration-150 ease-linear motion-reduce:transition-none"
						style={{ transform: progressTransform }}
					/>
					<div
						className="bg-background absolute inset-0 origin-left transition-transform duration-300 ease-[cubic-bezier(0.645,0.045,0.355,1)] motion-reduce:transition-none"
						style={{ transform: backgroundWipeTransform }}
					/>
				</div>
				<div className="relative z-10 flex size-8 shrink-0 items-center self-stretch">
					<svg className="inline-block size-full" viewBox="0 0 48 48" aria-hidden="true">
						<g transform="translate(3)">
							<path
								className="fill-slate-500 stroke-slate-500"
								d="M8 1h21.586L41 12.414V40a7 7 0 0 1-7 7H8a7 7 0 0 1-7-7V8a7 7 0 0 1 7-7Z"
								strokeWidth="2"
							/>
							<path className="fill-slate-400" d="M33 13h9v-1L30 0h-1v9a4 4 0 0 0 4 4Z" />
							<path
								className="fill-white"
								transform="translate(5 5) scale(.5833)"
								d="M22 13v7a1 1 0 0 1-1 1h-8v-8h9Zm-11 0v8H3a1 1 0 0 1-1-1v-7h9Zm0-10v8H2V4a1 1 0 0 1 1-1h8Zm10 0a1 1 0 0 1 1 1v7h-9V3h8Z"
							/>
							<text className="text-ui-control-xs fill-white font-bold" x="21" y="40" textAnchor="middle">
								XLSX
							</text>
						</g>
					</svg>
				</div>
				<AttachmentContent className="relative z-10">
					<AttachmentTitle>create-ui.xlsx</AttachmentTitle>
					<AttachmentDescription>{statusText}</AttachmentDescription>
					<span
						className="sr-only"
						role="progressbar"
						aria-label="Upload progress for create-ui.xlsx"
						aria-valuemin="0"
						aria-valuemax="100"
						aria-valuenow={progressValue}
						aria-valuetext={statusText}
					/>
					<span className="sr-only" aria-live="polite">
						{isComplete ? 'Upload complete' : ''}
					</span>
				</AttachmentContent>
				<AttachmentActions className="gap-0.5">
					<AttachmentAction aria-label={uploadControl.label} onClick={() => toggleUpload()}>
						<uploadControl.icon className="size-3" />
					</AttachmentAction>
					<AttachmentAction aria-label="Reset create-ui.xlsx upload" onClick={() => resetUpload()}>
						<XIcon className="size-3" />
					</AttachmentAction>
				</AttachmentActions>
			</Attachment>
			<p className="text-muted-foreground mt-2 truncate text-center text-xs">Interactive attachment upload progress</p>
		</div>
	);
}
