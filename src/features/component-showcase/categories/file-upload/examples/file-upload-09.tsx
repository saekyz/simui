import { formatBytes, useFileDragDrop, type FileMetadata, type FileUploadState } from '@/components/sim/file';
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
	HeadphonesIcon,
	ImageIcon,
	UploadIcon,
	VideoIcon,
	XIcon,
	type LucideIcon,
} from 'lucide-react';
import * as React from 'react';
import { createElement, useRef, useState } from 'react';

const maxTotalSize = 100 * 1024 * 1024;
const maxFiles = 10;

export function FileUpload09() {
	const [filesState, setFilesState] = useState<FileUploadState | null>(null);
	const [initialFiles, setInitialFiles] = useState<FileMetadata[]>([
		{
			url: '/assets/backgrounds/bg-03.jpg',
			name: 'background-01.jpg',
			size: 1258291.2,
			id: '123',
			type: 'image/jpeg',
		},
	]);
	const fileUploadDirective = useFileDragDrop({
		dragClass: 'bg-accent/50',
		maxFiles: maxFiles,
		maxTotalSize: maxTotalSize,
		initialFiles: initialFiles,
		multiple: true,
		onFilesChange: (event) => {
			onFileStateChange(event);
		},
	});
	const fileInputRef = useRef<HTMLInputElement>(null);
	const files = filesState?.files ?? [];
	const errors = filesState?.errors ?? [];
	const totalSize = formatBytes(files.reduce((acc, file) => acc + file.file.size, 0));
	function onFileSelected(event: React.SyntheticEvent): void {
		const input = event.target as HTMLInputElement;
		if (input.files && input.files.length > 0) {
			fileUploadDirective?.addFiles(input.files);
		}
	}
	function onFileStateChange(event: FileUploadState): void {
		setFilesState(event);
	}
	function removeAllFiles(): void {
		fileUploadDirective?.clearFiles();
	}
	function onRemoveImage(id: string): void {
		fileUploadDirective?.removeFile(id);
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
				<div className="relative flex w-full flex-col gap-2">
					<div
						className={cn(
							'border-input hover:bg-accent/50 has-[input:focus]:border-ring has-[input:focus]:ring-ring/50 relative flex min-h-40 flex-col items-center justify-center overflow-hidden rounded-xl border border-dashed p-4 transition-colors has-disabled:pointer-events-none has-disabled:opacity-50 has-[img]:items-start! has-[input:focus]:ring-[3px] motion-reduce:transition-none',
							fileUploadDirective.dropzoneClassName,
						)}
						role="button"
						onClick={() => fileInputRef.current?.click()}
						{...fileUploadDirective.rootProps}>
						<div className="flex flex-col items-center gap-1.5">
							<div className="bg-background mb-2 flex size-11 shrink-0 items-center justify-center rounded-full border">
								<UploadIcon className="size-4 opacity-60" />
							</div>
							<span className="text-sm font-medium">Upload file</span>
							<span className="text-muted-foreground text-xs">Drag &amp; drop or click to browse</span>
							<div className="text-muted-foreground/70 flex flex-wrap justify-center gap-1 text-xs">
								<span>All files</span>
								<span>∙</span>
								<span>Max 10 files</span>
								<span>∙</span>
								<span>Up to 100MB</span>
							</div>
						</div>
					</div>
					{files.length > 0 ? (
						<>
							<div className="flex flex-col gap-2" role="list" aria-label="Uploaded files">
								{files.map((file, idx) => (
									<Attachment key={file.id} className="w-full" role="listitem">
										<AttachmentMedia>
											{createElement(getFileIcon(file), { className: 'size-4 shrink-0 opacity-60' })}
										</AttachmentMedia>
										<AttachmentContent>
											<AttachmentTitle>{file.file.name}</AttachmentTitle>
											<AttachmentDescription>{formatBytes(file.file.size)}</AttachmentDescription>
										</AttachmentContent>
										<AttachmentActions>
											<AttachmentAction aria-label={'Remove ' + file.file.name} onClick={() => onRemoveImage(file.id)}>
												<XIcon className="size-3" />
											</AttachmentAction>
										</AttachmentActions>
									</Attachment>
								))}
							</div>
							<div className="flex justify-between">
								<Button
									className="flex h-8 w-fit gap-2 text-xs"
									size="sm"
									variant="outline"
									onClick={() => removeAllFiles()}>
									Remove all files
								</Button>
								<div className="flex items-center gap-2">
									<span className="text-muted-foreground text-xs">Total files: {files.length}</span>
									<div className="bg-border h-6 w-px" />
									<span className="text-muted-foreground text-xs">Total size: {totalSize}</span>
								</div>
							</div>
						</>
					) : null}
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
			<p className="text-muted-foreground mt-4 truncate text-center text-xs">Single file uploader w/ max size</p>
		</div>
	);
}
