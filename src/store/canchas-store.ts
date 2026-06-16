import { create } from "zustand";

interface CanchasStore {
  searchQuery: string;
  statusFilter: number | null;
  createSheetOpen: boolean;
  confirmFreeId: string | null;
  setSearchQuery: (q: string) => void;
  setStatusFilter: (s: number | null) => void;
  setCreateSheetOpen: (open: boolean) => void;
  setConfirmFreeId: (id: string | null) => void;
  resetFilters: () => void;
}

export const useCanchasStore = create<CanchasStore>((set) => ({
  searchQuery: "",
  statusFilter: null,
  createSheetOpen: false,
  confirmFreeId: null,
  setSearchQuery: (searchQuery) => set({ searchQuery }),
  setStatusFilter: (statusFilter) => set({ statusFilter }),
  setCreateSheetOpen: (createSheetOpen) => set({ createSheetOpen }),
  setConfirmFreeId: (confirmFreeId) => set({ confirmFreeId }),
  resetFilters: () => set({ searchQuery: "", statusFilter: null }),
}));
