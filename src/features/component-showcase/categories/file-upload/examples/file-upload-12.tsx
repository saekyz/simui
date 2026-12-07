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
	ImageUpIcon,
	Trash2Icon,
	UploadIcon,
	VideoIcon,
	XIcon,
	type LucideIcon,
} from 'lucide-react';
import * as React from 'react';
import { createElement, useRef, useState } from 'react';

const maxSize = 5 * 1024 * 1024;
const maxFiles = 6;

export function FileUpload12() {
	const [filesState, setFilesState] = useState<FileUploadState | null>(null);
	const [initialFiles, setInitialFiles] = useState<FileMetadata[]>([
		{
			id: '123',
			name: 'bg-03.jpg',
			url: '/assets/backgrounds/bg-03.jpg',
			type: 'image/jpeg',
			size: 1.2 * 1024 * 1024,
		},
		{
			name: 'certificate.pdf',
			size: 312412,
			type: 'application/pdf',
			url: 'https://example.com/document.pdf',
			id: 'document.pdf-10',
		},
		{
			name: 'software.zip',
			size: 534234,
			type: 'application/zip',
			url: 'https://example.com/intro.zip',
			id: 'intro.zip-10',
		},
		{
			name: 'sheet.xlsx',
			size: 154235,
			type: 'application/xlsx',
			url: 'https://example.com/conclusion.xlsx',
			id: 'conclusion.xlsx-10',
		},
	]);
	const fileUploadDirective = useFileDragDrop({
		dragClass: 'bg-accent/50',
		multiple: true,
		maxFiles: maxFiles,
		maxSize: maxSize,
		initialFiles: initialFiles,
		onFilesChange: (event) => {
			onFileStateChange(event);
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
								<div className="grid w-full grid-cols-2 gap-4 md:grid-cols-3" role="list" aria-label="Uploaded files">
									{files.map((file, idx) => (
										<Attachment
											key={file.id}
											className="w-full min-w-0 has-data-[slot=attachment-content]:w-full"
											orientation="vertical"
											role="listitem">
											<AttachmentMedia variant={file.file.type.startsWith('image/') ? 'image' : 'icon'}>
												{file.file.type.startsWith('image/') ? (
													<img src={file.preview} alt={file.file.name + ' preview'} />
												) : (
													<>{createElement(getFileIcon(file), { className: 'size-8 text-muted-foreground' })}</>
												)}
											</AttachmentMedia>
											<AttachmentContent>
												<AttachmentTitle>{file.file.name}</AttachmentTitle>
												<AttachmentDescription>{formatBytes(file.file.size)}</AttachmentDescription>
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
									<ImageUpIcon className="size-4 opacity-60" />
								</div>
								<span className="mb-1.5 text-sm font-medium">Drop your files here</span>
								<div className="text-muted-foreground/70 flex flex-wrap justify-center gap-1 text-xs">
									<span>All files</span>
									<span>∙</span>
									<span>Max 6 files</span>
								</div>
								<Button className="mt-4" variant="outline" size="sm" onClick={() => fileInputRef.current?.click()}>
									<UploadIcon className="mr-2 size-3" /> Select image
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
			<p className="text-muted-foreground mt-4 truncate text-center text-xs">Mixed content w/ card</p>
		</div>
	);
}
