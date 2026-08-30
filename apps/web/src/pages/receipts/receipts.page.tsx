import { SectionWorkspace } from '@/widgets/workspace';

import { ReceiptsContent } from './ui/receipts-content';
import { ReceiptsInspector } from './ui/receipts-inspector';
import { ReceiptsSidebar } from './ui/receipts-sidebar';

export function ReceiptsPage() {
  return (
    <SectionWorkspace
      sidebar={<ReceiptsSidebar />}
      content={<ReceiptsContent />}
      inspector={<ReceiptsInspector />}
    />
  );
}

export { ReceiptsPage as Component };
