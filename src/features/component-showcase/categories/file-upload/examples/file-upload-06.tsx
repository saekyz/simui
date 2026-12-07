import { useFileDragDrop, type FileMetadata, type FileUploadState } from '@/components/sim/file';
import { Attachment, AttachmentAction, AttachmentActions } from '@/components/ui/attachment';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { CircleAlertIcon, ImageUpIcon, Trash2Icon, UploadIcon, XIcon } from 'lucide-react';
import * as React from 'react';
import { useRef, useState } from 'react';

const maxSize = 5 * 1024 * 1024;
const accept = 'image/svg+xml,image/png,image/jpeg,image/jpg,image/gif';

export function FileUpload06() {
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
	]);
	const fileUploadDirective = useFileDragDrop({
		dragClass: 'bg-accent/50',
		multiple: true,
		accept: accept,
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
								<div className="grid grid-cols-2 gap-4 md:grid-cols-3" role="list" aria-label="Uploaded images">
									{files.map((file, idx) => (
										<Attachment
											key={file.id}
											className="relative aspect-square w-full min-w-0! overflow-visible rounded-lg border-0 bg-transparent p-0 shadow-none"
											role="listitem">
											<img
												className="size-full rounded-[inherit] object-cover"
												src={file.preview}
												alt={file.file.name + ' preview'}
											/>
											<AttachmentActions className="absolute -end-2 -top-2">
												<AttachmentAction
													className="border-background rounded-full border-2"
													variant="default"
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
								<span className="mb-1.5 text-sm font-medium">Drop your image here or click to browse</span>
								<span className="text-muted-foreground text-xs">SVG, PNG, JPG or GIF (max. 5MB)</span>
								<Button className="mt-4" variant="outline" size="sm" onClick={() => fileInputRef.current?.click()}>
									<UploadIcon className="mr-2 size-3" /> Select image
								</Button>
							</div>
						)}
					</div>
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
			<p className="text-muted-foreground mt-4 truncate text-center text-xs">Multiple image uploader w/ image grid</p>
		</div>
	);
}
