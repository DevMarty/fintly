import { useHideInspector } from '../model/use-toggle-inspector';

export function HideInspectorButton() {
  const { hide } = useHideInspector();

  return (
    <button type="button" onClick={hide} aria-label="Скрыть инспектор" title="Скрыть инспектор">
      →
    </button>
  );
}
