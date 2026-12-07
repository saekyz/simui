import type { ThemeStyleProps } from '@shared/types';
import { create } from 'zustand';

interface ColorEditState {
	editColorKey: keyof ThemeStyleProps | null;
	requestEditColor: (colorKey: keyof ThemeStyleProps) => void;
	clearEditRequest: () => void;
}

export const useColorEditStore = create<ColorEditState>((set) => ({
	editColorKey: null,
	requestEditColor: (editColorKey) => set({ editColorKey }),
	clearEditRequest: () => set({ editColorKey: null }),
}));
