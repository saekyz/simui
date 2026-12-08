import { localStorageService } from '@core/services/local-storage.service';
import { STORAGE_KEYS } from '@shared/constants/storage-keys';
import { GripVerticalIcon } from 'lucide-react';
import { useCallback, useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from 'react';

const DEFAULT_WIDTH_PERCENT = 50;
const MIN_WIDTH_PERCENT = 25;
const MAX_WIDTH_PERCENT = 96;
const MIN_WIDTH_PX = 320;
const VIEWPORT_GUTTER_PX = 48;
const KEYBOARD_STEP_PERCENT = 5;

function maximumWidthPercent(viewportWidth: number): number {
	if (!viewportWidth) return MAX_WIDTH_PERCENT;
	return Math.min(MAX_WIDTH_PERCENT, ((viewportWidth - VIEWPORT_GUTTER_PX) / viewportWidth) * 100);
}

function minimumWidthPercent(viewportWidth: number): number {
	if (!viewportWidth) return MIN_WIDTH_PERCENT;
	return Math.min(
		maximumWidthPercent(viewportWidth),
		Math.max(MIN_WIDTH_PERCENT, (MIN_WIDTH_PX / viewportWidth) * 100),
	);
}

/** Drag/keyboard handle that resizes its parent sheet and persists the width. */
export function ResizableSheetHandle() {
	const ref = useRef<HTMLDivElement>(null);
	const [viewportWidth, setViewportWidth] = useState(0);
	const [widthPercent, setWidthPercent] = useState(DEFAULT_WIDTH_PERCENT);
	const widthRef = useRef(DEFAULT_WIDTH_PERCENT);
	const viewportRef = useRef(0);
	const pointerId = useRef<number | undefined>(undefined);
	const previous = useRef<{ cursor: string; userSelect: string; transition: string } | null>(null);

	const sheet = () => ref.current?.parentElement ?? undefined;

	const applyWidth = useCallback((next: number) => {
		const vw = viewportRef.current;
		const clamped = Math.min(maximumWidthPercent(vw), Math.max(minimumWidthPercent(vw), next));
		widthRef.current = clamped;
		setWidthPercent(clamped);
		const el = ref.current?.parentElement;
		if (!el) return;
		el.style.width = `${clamped}dvw`;
		el.style.maxWidth = 'none';
	}, []);

	const persistWidth = () => {
		localStorageService.setItem(STORAGE_KEYS.CODE_SHEET_WIDTH_PERCENT, Math.round(widthRef.current * 100) / 100);
	};

	const restoreDocumentInteraction = useCallback(() => {
		const prev = previous.current;
		if (!prev) return;
		document.body.style.cursor = prev.cursor;
		document.body.style.userSelect = prev.userSelect;
		const el = ref.current?.parentElement;
		if (el) el.style.transition = prev.transition;
		previous.current = null;
	}, []);

	useEffect(() => {
		viewportRef.current = window.innerWidth;
		setViewportWidth(window.innerWidth);
		const saved = localStorageService.getItem<number>(STORAGE_KEYS.CODE_SHEET_WIDTH_PERCENT);
		applyWidth(typeof saved === 'number' && Number.isFinite(saved) ? saved : DEFAULT_WIDTH_PERCENT);

		const onResize = () => {
			viewportRef.current = window.innerWidth;
			setViewportWidth(window.innerWidth);
			applyWidth(widthRef.current);
		};
		window.addEventListener('resize', onResize);
		return () => {
			window.removeEventListener('resize', onResize);
			restoreDocumentInteraction();
		};
	}, [applyWidth, restoreDocumentInteraction]);

	const startResize = (event: PointerEvent<HTMLDivElement>) => {
		if (event.button !== 0 || pointerId.current !== undefined) return;
		event.preventDefault();
		pointerId.current = event.pointerId;
		ref.current?.setPointerCapture?.(event.pointerId);
		previous.current = {
			cursor: document.body.style.cursor,
			userSelect: document.body.style.userSelect,
			transition: sheet()?.style.transition ?? '',
		};
		document.body.style.cursor = 'ew-resize';
		document.body.style.userSelect = 'none';
		const el = sheet();
		if (el) el.style.transition = 'none';
	};

	const resize = (event: PointerEvent<HTMLDivElement>) => {
		if (event.pointerId !== pointerId.current) return;
		const vw = viewportRef.current;
		applyWidth(((vw - event.clientX) / vw) * 100);
	};

	const finishResize = (event: PointerEvent<HTMLDivElement>) => {
		if (event.pointerId !== pointerId.current) return;
		if (ref.current?.hasPointerCapture?.(event.pointerId)) ref.current.releasePointerCapture(event.pointerId);
		pointerId.current = undefined;
		restoreDocumentInteraction();
		persistWidth();
	};

	const resizeWithKeyboard = (event: KeyboardEvent<HTMLDivElement>) => {
		const vw = viewportRef.current;
		let next: number;
		switch (event.key) {
			case 'ArrowLeft':
				next = widthRef.current + KEYBOARD_STEP_PERCENT;
				break;
			case 'ArrowRight':
				next = widthRef.current - KEYBOARD_STEP_PERCENT;
				break;
			case 'Home':
				next = minimumWidthPercent(vw);
				break;
			case 'End':
				next = maximumWidthPercent(vw);
				break;
			default:
				return;
		}
		event.preventDefault();
		applyWidth(next);
		persistWidth();
	};

	return (
		<div
			ref={ref}
			data-slot="resizable-sheet-handle"
			role="separator"
			tabIndex={0}
			aria-label="Resize code sheet"
			aria-orientation="vertical"
			aria-valuemin={minimumWidthPercent(viewportWidth)}
			aria-valuemax={maximumWidthPercent(viewportWidth)}
			aria-valuenow={Math.round(widthPercent)}
			className="group absolute start-0 top-1/2 flex -translate-x-1/2 -translate-y-1/2 cursor-ew-resize touch-none items-center justify-center p-1 outline-none"
			onPointerDown={startResize}
			onPointerMove={resize}
			onPointerUp={finishResize}
			onPointerCancel={finishResize}
			onKeyDown={resizeWithKeyboard}>
			<span
				aria-hidden="true"
				className="border-border bg-background text-foreground group-hover:bg-accent group-hover:text-accent-foreground group-focus-visible:ring-ring group-focus-visible:ring-offset-background flex items-center justify-center rounded-sm border py-1 shadow-lg transition-[background-color,color,box-shadow] group-hover:shadow-xl group-focus-visible:ring-2 group-focus-visible:ring-offset-2 motion-reduce:transition-none">
				<GripVerticalIcon className="text-muted-foreground size-4" />
			</span>
			<span className="sr-only">Drag or use the left and right arrow keys to resize the code sheet</span>
		</div>
	);
}
