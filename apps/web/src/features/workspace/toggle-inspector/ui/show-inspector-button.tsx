import { useShowInspector } from '../model/use-toggle-inspector';

export function ShowInspectorButton() {
  const { hidden, show } = useShowInspector();

  if (!hidden) {
    return null;
  }

  return (
    <button type="button" onClick={show} aria-label="Показать инспектор" title="Показать инспектор">
      ←
    </button>
  );
}
