import { cn } from '@/lib/utils';
import type { ClassValue } from 'clsx';
import { useCallback, useEffect, useRef, useState, type DragEvent } from 'react';

export type FileMetadata = {
	name: string;
	size: number;
	type: string;
	url: string;
	id: string;
};

export type FileWithPreview = {
	file: File | FileMetadata;
	id: string;
	preview?: string;
};

export type FileUploadState = {
	files: FileWithPreview[];
	isDragging: boolean;
	errors: string[];
};

export type FileDragDropOptions = {
	maxFiles?: number;
	maxSize?: number;
	maxTotalSize?: number;
	accept?: string;
	multiple?: boolean;
	initialFiles?: FileMetadata[];
	disabled?: boolean;
	/** Classes applied to the drop zone while a file is dragged over it. */
	dragClass?: ClassValue;
	/** Called with the full state every time it changes. */
	onFilesChange?: (state: FileUploadState) => void;
	/** Called with the newly added valid files. */
	onFileAdded?: (files: FileWithPreview[]) => void;
};

export const formatBytes = (bytes: number, decimals = 2): string => {
	if (bytes === 0) {
		return '0 Bytes';
	}
	const k = 1024;
	const dm = Math.max(decimals, 0);
	const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB', 'PB', 'EB', 'ZB', 'YB'];
	const i = Math.floor(Math.log(bytes) / Math.log(k));
	return Number.parseFloat((bytes / Math.pow(k, i)).toFixed(dm)) + sizes[i];
};

export const generateUniqueId = (file: File | FileMetadata): string => {
	if (file instanceof File) {
		return `${file.name}-${Date.now()}-${Math.random().toString(36).substring(2, 9)}`;
	}
	return file.id;
};

export const createPreview = (file: File | FileMetadata): string | undefined => {
	if (file instanceof File) {
		return URL.createObjectURL(file);
	}
	return file.url;
};

const revoke = (f: FileWithPreview) => {
	if (f.preview && f.file instanceof File && f.file.type.startsWith('image/')) {
		URL.revokeObjectURL(f.preview);
	}
};

/**
 * Drag & drop + validation state for file inputs. Spread `rootProps` on the drop zone and
 * merge `className` with `dropzoneClassName`.
 */
export function useFileDragDrop(options: FileDragDropOptions = {}) {
	const {
		maxFiles = Infinity,
		maxSize = Infinity,
		maxTotalSize = Infinity,
		accept = '*',
		multiple = false,
		initialFiles = [],
		disabled = false,
		dragClass = '',
	} = options;
	const optionsRef = useRef(options);
	optionsRef.current = options;

	const [state, setStateRaw] = useState<FileUploadState>(() => ({
		files: initialFiles.map((file) => ({ file, id: file.id, preview: file.url })),
		isDragging: false,
		errors: [],
	}));
	const stateRef = useRef(state);
	const [isDragging, setIsDragging] = useState(false);

	const setState = useCallback((next: FileUploadState) => {
		stateRef.current = next;
		setStateRaw(next);
		optionsRef.current.onFilesChange?.(next);
	}, []);

	useEffect(() => {
		if (stateRef.current.files.length > 0) optionsRef.current.onFilesChange?.(stateRef.current);
	}, []);

	const validateFile = useCallback(
		(file: File | FileMetadata): string | null => {
			if (file.size > maxSize) {
				return `File "${file.name}" exceeds the maximum size of ${formatBytes(maxSize)}.`;
			}
			if (accept !== '*') {
				const acceptedTypes = accept.split(',').map((type) => type.trim());
				const fileType = file.type || '';
				const fileExtension = `.${file.name.split('.').pop()}`;
				const isAccepted = acceptedTypes.some((type) => {
					if (type.startsWith('.')) return fileExtension.toLowerCase() === type.toLowerCase();
					if (type.endsWith('/*')) return fileType.startsWith(`${type.split('/')[0]}/`);
					return fileType === type;
				});
				if (!isAccepted) return `File "${file.name}" is not an accepted file type.`;
			}
			return null;
		},
		[accept, maxSize],
	);

	const clearFiles = useCallback(() => {
		stateRef.current.files.forEach(revoke);
		setState({ ...stateRef.current, files: [], errors: [] });
	}, [setState]);

	const removeFile = useCallback(
		(id: string) => {
			const prev = stateRef.current;
			const toRemove = prev.files.find((file) => file.id === id);
			if (toRemove) revoke(toRemove);
			setState({ ...prev, files: prev.files.filter((file) => file.id !== id), errors: [] });
		},
		[setState],
	);

	const addFiles = useCallback(
		(newFiles: FileList | File[] | null | undefined) => {
			if (!newFiles || newFiles.length === 0) return;
			const newFilesArray = Array.from(newFiles);
			const errors: string[] = [];

			if (!multiple) {
				stateRef.current.files.forEach(revoke);
				stateRef.current = { ...stateRef.current, files: [], errors: [] };
			}
			const prev = stateRef.current;

			if (multiple && maxFiles !== Infinity && prev.files.length + newFilesArray.length > maxFiles) {
				errors.push(`You can only upload a maximum of ${maxFiles} files.`);
				setState({ ...prev, errors });
				return;
			}

			let currentTotalSize = prev.files.reduce((acc, file) => acc + file.file.size, 0);
			const validFiles: FileWithPreview[] = [];
			let totalSizeErrorAdded = false;

			newFilesArray.forEach((file) => {
				if (multiple) {
					const isDuplicate = prev.files.some(
						(existing) => existing.file.name === file.name && existing.file.size === file.size,
					);
					if (isDuplicate) return;
				}
				if (file.size > maxSize) {
					errors.push(
						multiple
							? `Some files exceed the maximum size of ${formatBytes(maxSize)}.`
							: `File exceeds the maximum size of ${formatBytes(maxSize)}.`,
					);
					return;
				}
				if (currentTotalSize + file.size > maxTotalSize) {
					if (!totalSizeErrorAdded) {
						totalSizeErrorAdded = true;
						errors.push('The total size of the files exceeds the maximum size.');
					}
					return;
				}
				const error = validateFile(file);
				if (error) {
					errors.push(error);
				} else {
					currentTotalSize += file.size;
					validFiles.push({ file, id: generateUniqueId(file), preview: createPreview(file) });
				}
			});

			if (validFiles.length > 0) {
				optionsRef.current.onFileAdded?.(validFiles);
				setState({ ...prev, files: multiple ? [...prev.files, ...validFiles] : validFiles, errors });
			} else if (errors.length > 0) {
				setState({ ...prev, errors });
			}
		},
		[maxFiles, maxSize, maxTotalSize, multiple, setState, validateFile],
	);

	const rootProps = {
		onDragOver: (evt: DragEvent<HTMLElement>) => {
			if (disabled) return;
			evt.preventDefault();
			evt.stopPropagation();
			setIsDragging(true);
		},
		onDragLeave: (evt: DragEvent<HTMLElement>) => {
			if (disabled) return;
			evt.preventDefault();
			evt.stopPropagation();
			setIsDragging(false);
		},
		onDrop: (evt: DragEvent<HTMLElement>) => {
			if (disabled) return;
			evt.preventDefault();
			evt.stopPropagation();
			setIsDragging(false);
			const files = evt.dataTransfer?.files;
			if (files && files.length > 0) addFiles(multiple ? files : [files[0]]);
		},
	};

	const dropzoneClassName = disabled ? 'opacity-50 pointer-events-none' : isDragging ? cn(dragClass) : '';

	return {
		state,
		files: state.files,
		errors: state.errors,
		isDragging,
		addFiles,
		removeFile,
		clearFiles,
		rootProps,
		dropzoneClassName,
	};
}
