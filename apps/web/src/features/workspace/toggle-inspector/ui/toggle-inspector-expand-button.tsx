import { useToggleInspectorExpand } from '../model/use-toggle-inspector';

export function ToggleInspectorExpandButton() {
  const { expanded, toggle } = useToggleInspectorExpand();

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={expanded ? 'Вернуть инспектор в боковую панель' : 'Развернуть инспектор'}
      title={expanded ? 'Вернуть' : 'Развернуть'}
    >
      {expanded ? '↙' : '⛶'}
    </button>
  );
}
