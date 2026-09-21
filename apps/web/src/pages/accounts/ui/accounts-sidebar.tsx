import { useFormatMoney } from '@/entities/settings';
import { ToggleSidebarPinButton } from '@/features/workspace/toggle-sidebar-pin';
import { WorkspaceSidebar } from '@/widgets/workspace';
import { rqClient } from '@/shared/api/instance';

export function AccountsSidebar() {
  const accountsQuery = rqClient.useQuery('get', '/accounts');
  const accountGroupsQuery = rqClient.useQuery('get', '/account-groups');
  const formatMoney = useFormatMoney();

  return (
    <WorkspaceSidebar header="Счета" headerControls={<ToggleSidebarPinButton />}>
      {accountGroupsQuery.data?.groups.map((group) => (
        <ul className="list-disc pl-4" key={group.id}>
          <li>
            {group.name} ({formatMoney(group.total, group.currency)})
          </li>
          <ul className="list-disc pl-4">
            {accountsQuery.data?.accounts
              .filter((account) => account.group.id === group.id)
              .map((account) => (
                <li key={account.id}>
                  {account.name} {formatMoney(account.balance, account.currency)}
                </li>
              ))}
          </ul>
        </ul>
      ))}
    </WorkspaceSidebar>
  );
}
