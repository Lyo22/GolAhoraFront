import { create } from "zustand";

interface ReservaWizardState {
  step: number;
  canchaId: string | null;
  fecha: string | null;
  horaInicio: string | null;
  horaFin: string | null;
  preview: boolean;
  setStep: (step: number) => void;
  setCancha: (id: string) => void;
  setFecha: (fecha: string) => void;
  setHorario: (inicio: string, fin: string) => void;
  setPreview: (show: boolean) => void;
  reset: () => void;
}

const initialState = {
  step: 1,
  canchaId: null as string | null,
  fecha: null as string | null,
  horaInicio: null as string | null,
  horaFin: null as string | null,
  preview: false,
};

export const useReservaStore = create<ReservaWizardState>((set) => ({
  ...initialState,
  setStep: (step) => set({ step }),
  setCancha: (canchaId) => set({ canchaId, step: 2 }),
  setFecha: (fecha) => set({ fecha, step: 3 }),
  setHorario: (inicio, fin) => set({ horaInicio: inicio, horaFin: fin, step: 4 }),
  setPreview: (preview) => set({ preview }),
  reset: () => set(initialState),
}));
