import { SectionWorkspace } from '@/widgets/workspace';

import { AccountsContent } from './ui/accounts-content';
import { AccountsInspector } from './ui/accounts-inspector';
import { AccountsSidebar } from './ui/accounts-sidebar';

export function AccountsPage() {
  return (
    <SectionWorkspace
      sidebar={<AccountsSidebar />}
      content={<AccountsContent />}
      inspector={<AccountsInspector />}
    />
  );
}

export { AccountsPage as Component };
