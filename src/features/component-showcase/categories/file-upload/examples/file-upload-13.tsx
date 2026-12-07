import {
	formatBytes,
	useFileDragDrop,
	type FileMetadata,
	type FileUploadState,
	type FileWithPreview,
} from '@/components/sim/file';
import {
	Attachment,
	AttachmentAction,
	AttachmentActions,
	AttachmentContent,
	AttachmentDescription,
	AttachmentMedia,
	AttachmentTitle,
} from '@/components/ui/attachment';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import {
	CircleAlertIcon,
	FileArchiveIcon,
	FileIcon,
	FileSpreadsheetIcon,
	FileTextIcon,
	FileUpIcon,
	HeadphonesIcon,
	ImageIcon,
	Trash2Icon,
	UploadIcon,
	VideoIcon,
	XIcon,
	type LucideIcon,
} from 'lucide-react';
import * as React from 'react';
import { createElement, useRef, useState } from 'react';

interface UploadProgress {
	fileId: string;
	progress: number;
	completed: boolean;
}
const maxTotalSize = 200 * 1024 * 1024;
const maxFiles = 10;
const simulateUpload = (totalBytes: number, onProgress: (progress: number) => void, onComplete: () => void) => {
	let timeoutId: NodeJS.Timeout;
	let uploadedBytes = 0;
	let lastProgressReport = 0;
	const simulateChunk = () => {
		// Simulate variable network conditions with random chunk sizes
		const chunkSize = Math.floor(Math.random() * 300000) + 2000;
		uploadedBytes = Math.min(totalBytes, uploadedBytes + chunkSize);
		// Calculate progress percentage (0-100)
		const progressPercent = Math.floor((uploadedBytes / totalBytes) * 100);
		// Only report progress if it's changed by at least 1%
		if (progressPercent > lastProgressReport) {
			lastProgressReport = progressPercent;
			onProgress(progressPercent);
		}
		// Continue simulation if not complete
		if (uploadedBytes < totalBytes) {
			// Variable delay between 50ms and 500ms to simulate network fluctuations (reduced for faster uploads)
			const delay = Math.floor(Math.random() * 450) + 50;
			// Occasionally add a longer pause to simulate network congestion (5% chance, shorter duration)
			const extraDelay = Math.random() < 0.05 ? 500 : 0;
			timeoutId = setTimeout(simulateChunk, delay + extraDelay);
		} else {
			// Upload complete
			onComplete();
		}
	};
	// Start the simulation
	timeoutId = setTimeout(simulateChunk, 100);
	// Return a cleanup function to cancel the simulation
	return () => {
		if (timeoutId) {
			clearTimeout(timeoutId);
		}
	};
};

export function FileUpload13() {
	const [uploadProgress, setUploadProgress] = useState<UploadProgress[]>([]);
	const [filesState, setFilesState] = useState<FileUploadState | null>(null);
	const [initialFiles, setInitialFiles] = useState<FileMetadata[]>([
		{
			name: 'certificate.pdf',
			size: 312412,
			type: 'application/pdf',
			url: 'https://example.com/document.pdf',
			id: 'document.pdf-11',
		},
		{
			name: 'software.zip',
			size: 534234,
			type: 'application/zip',
			url: 'https://example.com/intro.zip',
			id: 'intro.zip-11',
		},
		{
			name: 'sheet.xlsx',
			size: 154235,
			type: 'application/xlsx',
			url: 'https://example.com/conclusion.xlsx',
			id: 'conclusion.xlsx-11',
		},
	]);
	const handleFilesAdded = (addedFiles: FileWithPreview[]) => {
		// Initialize progress tracking for each new file
		const newProgressItems = addedFiles.map((file) => ({
			fileId: file.id,
			progress: 0,
			completed: false,
		}));
		// Add new progress items to state
		setUploadProgress((prev) => [...prev, ...newProgressItems]);
		// Store cleanup functions
		const cleanupFunctions: (() => void)[] = [];
		// Start simulated upload for each file
		addedFiles.forEach((file) => {
			const fileSize = file.file.size;
			// Start the upload simulation and store the cleanup function
			const cleanup = simulateUpload(
				fileSize,
				// Progress callback
				(progress) => {
					setUploadProgress((prev) => prev.map((item) => (item.fileId === file.id ? { ...item, progress } : item)));
				},
				// Complete callback
				() => {
					setUploadProgress((prev) =>
						prev.map((item) => (item.fileId === file.id ? { ...item, completed: true } : item)),
					);
				},
			);
			cleanupFunctions.push(cleanup);
		});
		// Return a cleanup function that cancels all animations
		return () => {
			cleanupFunctions.forEach((cleanup) => cleanup());
		};
	};
	const fileUploadDirective = useFileDragDrop({
		dragClass: 'bg-accent/50',
		multiple: true,
		maxFiles: maxFiles,
		maxTotalSize: maxTotalSize,
		initialFiles: initialFiles,
		onFilesChange: (event) => {
			onFileStateChange(event);
		},
		onFileAdded: (event) => {
			handleFilesAdded(event);
		},
	});
	const fileInputRef = useRef<HTMLInputElement>(null);
	const files = filesState?.files ?? [];
	const errors = filesState?.errors ?? [];
	function onFileSelected(event: React.SyntheticEvent): void {
		const input = event.target as HTMLInputElement;
		if (input.files && input.files.length > 0) {
			fileUploadDirective?.addFiles(input.files);
		}
	}
	function onFileStateChange(event: FileUploadState) {
		setFilesState(event);
	}
	function removeAllFiles() {
		fileUploadDirective?.clearFiles();
	}
	function onRemoveImage(id: string): void {
		fileUploadDirective?.removeFile(id);
	}
	function isUploadComplete(id: string): boolean {
		return uploadProgress.find((item) => item.fileId === id)?.completed ?? true;
	}
	function getFileIcon(file: { file: File | { type: string; name: string } }): LucideIcon {
		const fileType = file.file.type;
		const fileName = file.file.name;
		if (
			fileType.includes('pdf') ||
			fileName.endsWith('.pdf') ||
			fileType.includes('word') ||
			fileName.endsWith('.doc') ||
			fileName.endsWith('.docx')
		) {
			return FileTextIcon;
		} else if (
			fileType.includes('zip') ||
			fileType.includes('archive') ||
			fileName.endsWith('.zip') ||
			fileName.endsWith('.rar')
		) {
			return FileArchiveIcon;
		} else if (fileType.includes('excel') || fileName.endsWith('.xls') || fileName.endsWith('.xlsx')) {
			return FileSpreadsheetIcon;
		} else if (fileType.includes('video/')) {
			return VideoIcon;
		} else if (fileType.includes('audio/')) {
			return HeadphonesIcon;
		} else if (fileType.startsWith('image/')) {
			return ImageIcon;
		}
		return FileIcon;
	}
	return (
		<div className="w-full max-w-[600px]">
			<div className="flex w-full flex-col items-center justify-center">
				<div className="relative w-full">
					<div
						className={cn(
							'border-input has-[input:focus]:border-ring has-[input:focus]:ring-ring/50 relative flex min-h-52 flex-col items-center justify-center overflow-hidden rounded-xl border border-dashed p-4 transition-colors has-disabled:pointer-events-none has-disabled:opacity-50 has-[img]:items-start! has-[input:focus]:ring-[3px] motion-reduce:transition-none',
							fileUploadDirective.dropzoneClassName,
						)}
						role="button"
						{...fileUploadDirective.rootProps}>
						{files.length > 0 ? (
							<div className="flex w-full flex-col items-start justify-start gap-3">
								<div className="flex w-full items-center justify-between gap-2">
									<span className="truncate text-sm">Uploaded files: {files.length}</span>
									<div className="flex gap-2">
										<Button
											className="flex h-8 shrink-0 gap-2 text-xs"
											size="sm"
											variant="outline"
											onClick={() => fileInputRef.current?.click()}>
											<UploadIcon className="text-muted-foreground shrink-0 text-xs" /> Add more
										</Button>
										<Button
											className="flex h-8 shrink-0 gap-2 text-xs"
											size="sm"
											variant="outline"
											onClick={() => removeAllFiles()}>
											<Trash2Icon className="text-muted-foreground shrink-0 text-xs" /> Remove all
										</Button>
									</div>
								</div>
								<div className="flex w-full flex-col gap-2" role="list" aria-label="Uploading files">
									{files.map((file, idx) => (
										<Attachment
											key={file.id}
											className="w-full items-start"
											role="listitem"
											state={isUploadComplete(file.id) ? 'done' : 'uploading'}>
											<AttachmentMedia>{createElement(getFileIcon(file), { className: 'size-4' })}</AttachmentMedia>
											<AttachmentContent>
												<AttachmentTitle>{file.file.name}</AttachmentTitle>
												<AttachmentDescription>{formatBytes(file.file.size)}</AttachmentDescription>
												<ProgressBar fileId={file.id} uploadProgress={uploadProgress} />
											</AttachmentContent>
											<AttachmentActions>
												<AttachmentAction
													aria-label={'Remove ' + file.file.name}
													onClick={() => onRemoveImage(file.id)}>
													<XIcon className="size-3" />
												</AttachmentAction>
											</AttachmentActions>
										</Attachment>
									))}
								</div>
							</div>
						) : (
							<div className="flex flex-col items-center">
								<div className="bg-background mb-2 flex size-11 shrink-0 items-center justify-center rounded-full border">
									<FileUpIcon className="size-4 opacity-60" />
								</div>
								<span className="mb-1.5 text-sm font-medium">Upload file</span>
								<div className="text-muted-foreground/70 flex flex-wrap justify-center gap-1 text-xs">
									<span>All files</span>
									<span>∙</span>
									<span>Max 10 files</span>
									<span>∙</span>
									<span>Up to 200MB</span>
								</div>
								<Button className="mt-4" variant="outline" size="sm" onClick={() => fileInputRef.current?.click()}>
									<UploadIcon className="mr-2 size-3" /> Select files
								</Button>
							</div>
						)}
					</div>
					<input
						className="hidden"
						type="file"
						multiple={true}
						onChange={(event) => onFileSelected(event)}
						ref={fileInputRef}
					/>
				</div>
			</div>
			{errors.length > 0 ? (
				<>
					{errors.map((error, index) => (
						<span key={error} className="text-destructive mt-2 flex items-center gap-1 text-xs">
							<CircleAlertIcon className="size-3 shrink-0" /> {error}
						</span>
					))}
				</>
			) : null}
			<p className="text-muted-foreground mt-4 truncate text-center text-xs">With simulated progress track</p>
		</div>
	);
}

function ProgressBar({ fileId, uploadProgress = [] }: { fileId?: string; uploadProgress?: UploadProgress[] }) {
	const fileProgress = (() => {
		return uploadProgress.find((item) => item.fileId === fileId);
	})();
	const progress = (() => {
		return uploadProgress.find((item) => item.fileId === fileId)?.progress ?? 0;
	})();
	const completed = (() => {
		return fileProgress ? fileProgress?.completed : false;
	})();
	return (
		<>
			{fileProgress && !completed ? (
				<div className="mt-2 flex items-center gap-2">
					<div className="bg-muted h-1.5 w-full overflow-hidden rounded-full">
						<div
							className="bg-primary h-full transition-all duration-300 ease-out motion-reduce:transition-none"
							style={{ width: `${progress}%` }}
						/>
					</div>
					<span className="text-muted-foreground w-10 text-xs tabular-nums">{progress}%</span>
				</div>
			) : null}
		</>
	);
}
