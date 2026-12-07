import { formatBytes, useFileDragDrop, type FileMetadata, type FileUploadState } from '@/components/sim/file';
import { Button } from '@/components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { cn } from '@/lib/utils';
import {
	CircleAlertIcon,
	CloudUploadIcon,
	DownloadIcon,
	FileArchiveIcon,
	FileIcon,
	FileSpreadsheetIcon,
	FileTextIcon,
	FileUpIcon,
	HeadphonesIcon,
	ImageIcon,
	Trash2Icon,
	VideoIcon,
	type LucideIcon,
} from 'lucide-react';
import * as React from 'react';
import { createElement, useRef, useState } from 'react';

const maxTotalSize = 200 * 1024 * 1024;
const maxFiles = 10;

export function FileUpload11() {
	const [filesState, setFilesState] = useState<FileUploadState | null>(null);
	const [initialFiles, setInitialFiles] = useState<FileMetadata[]>([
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
		maxTotalSize: maxTotalSize,
		initialFiles: initialFiles,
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
	function onFileStateChange(event: FileUploadState) {
		setFilesState(event);
	}
	function removeAllFiles() {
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
					{files.length > 0 ? (
						<div className="flex w-full flex-col items-start justify-start gap-2">
							<div className="flex w-full items-center justify-between gap-2">
								<span className="truncate text-sm">
									Files: {files.length} ∙ ({totalSize})
								</span>
								<div className="flex gap-2">
									<Button
										className="flex h-8 shrink-0 gap-2 text-xs"
										size="sm"
										variant="outline"
										onClick={() => fileInputRef.current?.click()}>
										<CloudUploadIcon className="text-muted-foreground shrink-0 text-xs" /> Add files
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
							<div className="w-full overflow-hidden rounded-lg border">
								<div className="overflow-x-auto">
									<Table className="w-full min-w-[400px]">
										<TableHeader>
											<TableRow className="bg-muted/50 text-muted-foreground font-regular">
												<TableHead className="h-9 w-[40%] px-3 py-2 text-xs">Name</TableHead>
												<TableHead className="h-9 w-[15%] px-3 py-2 text-xs">Type</TableHead>
												<TableHead className="h-9 w-[25%] px-3 py-2 text-xs">Size</TableHead>
												<TableHead className="h-9 w-[20%] justify-end px-3 py-2 text-xs">Action</TableHead>
											</TableRow>
										</TableHeader>
										<TableBody>
											{files.map((file, index) => (
												<TableRow key={file.id}>
													<TableCell className="h-12.5 w-[40%] px-3 py-2">
														<div className="flex items-center gap-2 truncate">
															{createElement(getFileIcon(file), { className: 'size-4 shrink-0 opacity-60' })}
															<span className="truncate text-[13px] font-medium">{file.file.name}</span>
														</div>
													</TableCell>
													<TableCell className="text-muted-foreground h-12.5 w-[15%] px-3 py-2 text-[13px]">
														{file.file.type.split('/')[1].toUpperCase() || 'UNKNOWN'}
													</TableCell>
													<TableCell className="text-muted-foreground h-12.5 w-[25%] px-3 py-2 text-[13px]">
														{formatBytes(file.file.size)}
													</TableCell>
													<TableCell className="text-muted-foreground h-12.5 w-[20%] justify-end px-3 py-2 text-[13px]">
														<Button
															className="text-muted-foreground/80 hover:text-foreground size-8 hover:bg-transparent"
															size="icon"
															variant="ghost">
															<DownloadIcon className="size-4 shrink-0 opacity-60" />
														</Button>
														<Button
															className="text-muted-foreground/80 hover:text-foreground size-8 hover:bg-transparent"
															size="icon"
															variant="ghost"
															onClick={() => onRemoveImage(file.id)}>
															<Trash2Icon className="size-4 shrink-0 opacity-60" />
														</Button>
													</TableCell>
												</TableRow>
											))}
										</TableBody>
									</Table>
								</div>
							</div>
						</div>
					) : null}
					<div
						className={cn(
							'border-input has-[input:focus]:border-ring has-[input:focus]:ring-ring/50 relative flex min-h-52 flex-col items-center justify-center overflow-hidden rounded-xl border border-dashed p-4 transition-colors has-disabled:pointer-events-none has-disabled:opacity-50 has-[img]:items-start! has-[input:focus]:ring-[3px] motion-reduce:transition-none',
							fileUploadDirective.dropzoneClassName,
						)}
						role="button"
						hidden={files.length > 0}
						{...fileUploadDirective.rootProps}>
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
								<CloudUploadIcon className="mr-2 size-3" /> Select files
							</Button>
						</div>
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
			<p className="text-muted-foreground mt-4 truncate text-center text-xs">Multiple files uploader w/ table</p>
		</div>
	);
}
