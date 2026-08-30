import { SectionWorkspace } from '@/widgets/workspace';

import { SettingsContent } from './ui/settings-content';
import { SettingsSidebar } from './ui/settings-sidebar';

export function SettingsPage() {
  return <SectionWorkspace sidebar={<SettingsSidebar />} content={<SettingsContent />} />;
}

export { SettingsPage as Component };
