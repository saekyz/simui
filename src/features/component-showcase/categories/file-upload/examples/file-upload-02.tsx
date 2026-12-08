import { Button } from '@/components/ui/button';
import { CircleUserRoundIcon, XIcon } from 'lucide-react';
import * as React from 'react';
import { useRef, useState } from 'react';

export function FileUpload02() {
	const [previewUrl, setPreviewUrl] = useState<string | null>(null);
	const [fileName, setFileName] = useState<string | null>(null);
	const fileInputRef = useRef<HTMLInputElement>(null);
	const _buttonLabel = previewUrl ? 'Change image' : 'Upload image';
	function onFileSelected(event: React.SyntheticEvent): void {
		const input = event.target as HTMLInputElement;
		if (input.files && input.files.length > 0) {
			const file = input.files[0];
			const url = URL.createObjectURL(file);
			setPreviewUrl(url);
			setFileName(file.name);
		}
	}
	function onRemoveImage(): void {
		setPreviewUrl(null);
		setFileName(null);
		const fileInputElement = fileInputRef.current;
		if (fileInputElement) {
			fileInputElement.value = '';
		}
	}
	return (
		<div>
			<div className="flex flex-col items-center justify-center gap-2">
				<div className="relative inline-flex">
					<Button
						className="relative size-16 overflow-hidden p-0"
						variant="outline"
						onClick={() => fileInputRef.current?.click()}>
						{previewUrl ? (
							<img
								className="h-full w-full object-cover"
								alt="Preview of uploaded image"
								src={previewUrl}
								width={40}
								height={40}
							/>
						) : (
							<CircleUserRoundIcon className="size-4 opacity-60" />
						)}
					</Button>
					{previewUrl ? (
						<Button
							className="border-background absolute -top-2 -right-2 size-6 rounded-full border-2"
							size="icon"
							onClick={() => onRemoveImage()}>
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
				{previewUrl ? <p className="text-muted-foreground mt-2 truncate text-xs">{fileName}</p> : null}
				<p className="text-muted-foreground mt-2 truncate text-center text-xs">Avatar upload button</p>
			</div>
		</div>
	);
}
