import { useFileDragDrop, type FileUploadState } from '@/components/sim/file';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { CircleUserRoundIcon, XIcon } from 'lucide-react';
import * as React from 'react';
import { useRef, useState } from 'react';

const maxSize = 5 * 1024 * 1024;

export function FileUpload03() {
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
	function onFileSelected(event: React.SyntheticEvent): void {
		const input = event.target as HTMLInputElement;
		if (input.files && input.files.length > 0) {
			fileUploadDirective?.addFiles(input.files);
		}
	}
	function onFileStateChange(event: FileUploadState): void {
		setFilesState(event);
	}
	function _removeAllFiles(): void {
		fileUploadDirective?.clearFiles();
	}
	function onRemoveImage(id: string): void {
		fileUploadDirective?.removeFile(id);
	}
	return (
		<div>
			<div className="flex flex-col items-center justify-center gap-2">
				<div className="relative inline-flex">
					<Button
						className={cn(
							'border-input relative size-16 overflow-hidden rounded-full border-dashed p-0',
							fileUploadDirective.dropzoneClassName,
						)}
						variant="outline"
						onClick={() => fileInputRef.current?.click()}
						{...fileUploadDirective.rootProps}>
						{files.length > 0 ? (
							<img
								className="h-full w-full object-cover"
								alt="Preview of uploaded image"
								src={files[0].preview}
								width={40}
								height={40}
							/>
						) : (
							<CircleUserRoundIcon className="size-4 opacity-60" />
						)}
					</Button>
					{files.length > 0 ? (
						<Button
							className="border-background absolute -top-1 -right-1 size-6 rounded-full border-2"
							size="icon"
							onClick={() => onRemoveImage(files[0].id)}>
							<XIcon className="size-3" />
						</Button>
					) : null}
					<input
						className="hidden"
						type="file"
						accept="image/*"
						onChange={(event) => onFileSelected(event)}
						ref={fileInputRef}
					/>
				</div>
				{files.length > 0 ? <p className="text-muted-foreground mt-2 truncate text-xs">{files[0].file.name}</p> : null}
				<p className="text-muted-foreground mt-2 truncate text-center text-xs">Avatar uploader with droppable area</p>
			</div>
		</div>
	);
}
