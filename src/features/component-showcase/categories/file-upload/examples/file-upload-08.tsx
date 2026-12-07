import { useFileDragDrop, type FileMetadata, type FileUploadState } from '@/components/sim/file';
import {
	Attachment,
	AttachmentAction,
	AttachmentActions,
	AttachmentContent,
	AttachmentTitle,
} from '@/components/ui/attachment';
import { cn } from '@/lib/utils';
import { CircleAlertIcon, PaperclipIcon, UploadIcon, XIcon } from 'lucide-react';
import * as React from 'react';
import { useRef, useState } from 'react';

const maxSize = 10 * 1024 * 1024;

export function FileUpload08() {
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
	const fileInputRef = useRef<HTMLInputElement>(null);
	const files = filesState?.files ?? [];
	const errors = filesState?.errors ?? [];
	const disabled = files.length >= 1;
	const fileUploadDirective = useFileDragDrop({
		dragClass: 'bg-accent/50',
		maxSize: maxSize,
		initialFiles: initialFiles,
		disabled: disabled,
		onFilesChange: (event) => {
			onFileStateChange(event);
		},
	});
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
						<div className="flex flex-col items-center">
							<div className="bg-background mb-2 flex size-11 shrink-0 items-center justify-center rounded-full border">
								<UploadIcon className="size-4 opacity-60" />
							</div>
							<span className="mb-1.5 text-sm font-medium">Upload file</span>
							<span className="text-muted-foreground text-xs">Drag &amp; drop or click to browse (max. 10MB)</span>
						</div>
					</div>
					{files.length > 0 ? (
						<div className="flex flex-col gap-2" role="list" aria-label="Uploaded files">
							{files.map((file, idx) => (
								<Attachment key={file.id} className="bg-muted w-full" size="sm" role="listitem">
									<AttachmentContent className="flex items-center gap-2">
										<PaperclipIcon className="size-4" />
										<AttachmentTitle>{file.file.name}</AttachmentTitle>
									</AttachmentContent>
									<AttachmentActions>
										<AttachmentAction aria-label={'Remove ' + file.file.name} onClick={() => onRemoveImage(file.id)}>
											<XIcon className="size-3" />
										</AttachmentAction>
									</AttachmentActions>
								</Attachment>
							))}
						</div>
					) : null}
					<input
						className="hidden"
						type="file"
						disabled={disabled}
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
