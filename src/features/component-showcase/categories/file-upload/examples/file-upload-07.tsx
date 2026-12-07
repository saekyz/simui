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
import { CircleAlertIcon, ImageUpIcon, UploadIcon, XIcon } from 'lucide-react';
import * as React from 'react';
import { useRef, useState } from 'react';

const maxSize = 5 * 1024 * 1024;
const accept = 'image/svg+xml,image/png,image/jpeg,image/jpg,image/gif';
const initialFiles: FileMetadata[] = [
	{
		id: '123',
		name: 'bg-03.jpg',
		url: '/assets/backgrounds/bg-03.jpg',
		type: 'image/jpeg',
		size: 1.2 * 1024 * 1024,
	},
	{
		id: '234',
		name: 'bg-04.jpg',
		url: '/assets/backgrounds/bg-04.jpg',
		type: 'image/jpeg',
		size: 1.2 * 1024 * 1024,
	},
	{
		id: '345',
		name: 'bg-05.jpg',
		url: '/assets/backgrounds/bg-05.jpg',
		type: 'image/jpeg',
		size: 1.2 * 1024 * 1024,
	},
	{
		id: '456',
		name: 'bg-06.jpg',
		url: '/assets/backgrounds/bg-06.jpg',
		type: 'image/jpeg',
		size: 1.2 * 1024 * 1024,
	},
];

export function FileUpload07() {
	const [filesState, setFilesState] = useState<FileUploadState | null>(null);
	const fileUploadDirective = useFileDragDrop({
		dragClass: 'bg-accent/50',
		accept: accept,
		multiple: true,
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
	return (
		<div className="w-full max-w-[600px]">
			<div className="flex w-full flex-col items-center justify-center">
				<div className="relative flex w-full flex-col gap-2">
					<div
						className={cn(
							'border-input has-[input:focus]:border-ring has-[input:focus]:ring-ring/50 relative flex min-h-52 flex-col items-center justify-center overflow-hidden rounded-xl border border-dashed p-4 transition-colors has-disabled:pointer-events-none has-disabled:opacity-50 has-[img]:items-start! has-[input:focus]:ring-[3px] motion-reduce:transition-none',
							fileUploadDirective.dropzoneClassName,
						)}
						role="button"
						{...fileUploadDirective.rootProps}>
						<div className="flex flex-col items-center">
							<div className="bg-background mb-2 flex size-11 shrink-0 items-center justify-center rounded-full border">
								<ImageUpIcon className="size-4 opacity-60" />
							</div>
							<span className="mb-1.5 text-sm font-medium">Drop your image here</span>
							<span className="text-muted-foreground text-xs">SVG, PNG, JPG or GIF (max. 5MB)</span>
							<Button className="mt-4" variant="outline" size="sm" onClick={() => fileInputRef.current?.click()}>
								<UploadIcon className="mr-2 size-3" /> Select image
							</Button>
						</div>
					</div>
					{files.length > 0 ? (
						<>
							<div className="flex flex-col gap-2" role="list" aria-label="Uploaded images">
								{files.map((file, idx) => (
									<Attachment key={file.id} className="w-full" role="listitem">
										<AttachmentMedia variant="image">
											<img src={file.preview} alt={file.file.name + ' preview'} />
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
							{files.length > 1 ? (
								<Button
									className="flex h-8 w-fit gap-2 text-xs"
									size="sm"
									variant="outline"
									onClick={() => removeAllFiles()}>
									Remove all files
								</Button>
							) : null}
						</>
					) : null}
					<input
						className="hidden"
						type="file"
						accept={accept}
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
			<p className="text-muted-foreground mt-4 truncate text-center text-xs">Multiple image uploader w/ image list</p>
		</div>
	);
}
