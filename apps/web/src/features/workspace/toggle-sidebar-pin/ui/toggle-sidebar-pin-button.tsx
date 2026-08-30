import { useToggleSidebarPin } from '../model/use-toggle-sidebar-pin';

export function ToggleSidebarPinButton() {
  const { pinned, toggle } = useToggleSidebarPin();

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={pinned ? 'Открепить боковую панель' : 'Закрепить боковую панель'}
      title={pinned ? 'Открепить' : 'Закрепить'}
    >
      {pinned ? '●' : '○'}
    </button>
  );
}
