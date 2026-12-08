import { Button } from '@/components/ui/button';
import { CircleUserRoundIcon } from 'lucide-react';
import * as React from 'react';
import { useRef, useState } from 'react';

export function FileUpload01() {
	const [previewUrl, setPreviewUrl] = useState<string | null>(null);
	const [fileName, setFileName] = useState<string | null>(null);
	const fileInputRef = useRef<HTMLInputElement>(null);
	const buttonLabel = previewUrl ? 'Change image' : 'Upload image';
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
			<div className="grid grid-cols-1 items-center justify-center gap-2">
				<div className="flex items-center justify-center gap-2">
					<div className="border-input relative flex size-9 shrink-0 items-center justify-center overflow-hidden rounded-md border">
						{previewUrl ? (
							<img
								className="h-full w-full object-cover"
								alt="Preview of uploaded image"
								src={previewUrl}
								width={32}
								height={32}
							/>
						) : (
							<CircleUserRoundIcon className="size-4 opacity-60" />
						)}
					</div>
					<Button onClick={() => fileInputRef.current?.click()}>{buttonLabel}</Button>
					<input
						className="hidden"
						type="file"
						accept="image/*"
						onChange={(event) => onFileSelected(event)}
						ref={fileInputRef}
					/>
				</div>
				{previewUrl ? (
					<div className="inline-flex justify-center gap-2 text-xs">
						<p className="text-muted-foreground truncate">{fileName}</p>
						<button className="font-medium text-red-500 hover:underline" onClick={() => onRemoveImage()}>
							Remove
						</button>
					</div>
				) : null}
				<p className="text-muted-foreground mt-2 truncate text-center text-xs">Basic image uploader</p>
			</div>
		</div>
	);
}
