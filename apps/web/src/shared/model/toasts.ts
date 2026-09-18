import { create } from 'zustand';

export type ToastType = 'error' | 'success' | 'warning' | 'info';

type Toast = {
  id: string;
  type: ToastType;
  message: string;
};

type ToastsStore = {
  toasts: Toast[];
  showToast: (toast: Omit<Toast, 'id'>) => void;
  hideToast: (id: string) => void;
};

const AUTO_HIDE_MS = 6000;
const MAX_VISIBLE = 3;

const hideTimers = new Map<string, ReturnType<typeof setTimeout>>();

export const useToasts = create<ToastsStore>()((set, get) => ({
  toasts: [],

  showToast: ({ type, message }) => {
    const existing = get().toasts.find((toast) => toast.message === message);
    const id = existing?.id ?? crypto.randomUUID();

    set((state) => ({
      toasts: [{ id, type, message }, ...state.toasts.filter((toast) => toast.id !== id)].slice(
        0,
        MAX_VISIBLE,
      ),
    }));

    clearTimeout(hideTimers.get(id));
    hideTimers.set(
      id,
      setTimeout(() => get().hideToast(id), AUTO_HIDE_MS),
    );
  },

  hideToast: (id) => {
    clearTimeout(hideTimers.get(id));
    hideTimers.delete(id);

    set((state) => ({ toasts: state.toasts.filter((toast) => toast.id !== id) }));
  },
}));

const show = (type: ToastType) => (message: string) =>
  useToasts.getState().showToast({ type, message });

export const showErrorToast = show('error');
export const showSuccessToast = show('success');
export const showWarningToast = show('warning');
export const showInfoToast = show('info');
