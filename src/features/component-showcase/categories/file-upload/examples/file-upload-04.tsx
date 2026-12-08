import { useFileDragDrop, type FileUploadState } from '@/components/sim/file';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { CircleAlertIcon, ImageUpIcon, XIcon } from 'lucide-react';
import * as React from 'react';
import { useRef, useState } from 'react';

const maxSize = 5 * 1024 * 1024;

export function FileUpload04() {
	const [filesState, setFilesState] = useState<FileUploadState | null>(null);
	const fileUploadDirective = useFileDragDrop({
		dragClass: 'border-[2px] bg-accent/50',
		accept: 'image/*',
		maxSize: maxSize,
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
	function onRemoveImage(id: string): void {
		fileUploadDirective?.removeFile(id);
	}
	return (
		<div className="w-full max-w-[600px]">
			<div className="flex w-full flex-col items-center justify-center">
				<div className="relative w-full">
					<div
						className={cn(
							'border-input hover:bg-accent/50 has-[input:focus]:border-ring has-[input:focus]:ring-ring/50 relative flex min-h-52 flex-col items-center justify-center overflow-hidden rounded-xl border border-dashed p-4 transition-colors has-disabled:pointer-events-none has-disabled:opacity-50 has-[img]:border-none has-[input:focus]:ring-[3px] motion-reduce:transition-none',
							fileUploadDirective.dropzoneClassName,
						)}
						role="button"
						onClick={() => fileInputRef.current?.click()}
						{...fileUploadDirective.rootProps}>
						{files.length > 0 ? (
							<div className="absolute inset-0">
								<img className="h-full w-full object-cover" alt="Preview of uploaded image" src={files[0].preview} />
							</div>
						) : (
							<div className="flex flex-col items-center">
								<div className="bg-background mb-2 flex size-11 shrink-0 items-center justify-center rounded-full border">
									<ImageUpIcon className="size-4 opacity-60" />
								</div>
								<span className="mb-1.5 text-sm font-medium">Drop your image here or click to browse</span>
								<span className="text-muted-foreground text-xs">Max size: 5MB</span>
							</div>
						)}
					</div>
					{files.length > 0 ? (
						<div className="absolute top-4 right-4">
							<Button
								className="border-background size-8 cursor-pointer rounded-full bg-black/60 hover:bg-black/80"
								size="icon"
								onClick={() => onRemoveImage(files[0].id)}>
								<XIcon className="size-4 text-white" />
							</Button>
						</div>
					) : null}
					<input
						className="hidden"
						type="file"
						accept="image/*"
						onChange={(event) => onFileSelected(event)}
						ref={fileInputRef}
					/>
				</div>
			</div>
			{errors.length > 0 ? (
				<span className="text-destructive mt-2 flex items-center gap-1 text-xs">
					<CircleAlertIcon className="size-3 shrink-0" /> {errors[0]}
				</span>
			) : null}
			<p className="text-muted-foreground mt-4 truncate text-center text-xs">Single image uploader w/ max size</p>
		</div>
	);
}
