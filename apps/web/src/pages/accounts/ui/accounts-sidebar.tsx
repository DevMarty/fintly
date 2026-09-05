import { ToggleSidebarPinButton } from '@/features/workspace/toggle-sidebar-pin';
import { WorkspaceSidebar } from '@/widgets/workspace';
import { rqClient } from '@/shared/api/instance';

export function AccountsSidebar() {
  const accountsQuery = rqClient.useQuery('get', '/accounts');
  const accountGroupsQuery = rqClient.useQuery('get', '/account-groups');

  const formatMoneyAmount = (amount: number, minorUnits: number, symbol: string) => {
    const str = amount.toString();
    return str.slice(0, -minorUnits) + ',' + str.slice(-minorUnits) + ' ' + symbol;
  };
  return (
    <WorkspaceSidebar header="Счета" headerControls={<ToggleSidebarPinButton />}>
      {accountGroupsQuery.data?.groups.map((group) => (
        <ul className="list-disc pl-4" key={group.id}>
          <li>
            {group.name} (
            {formatMoneyAmount(group.total, group.currency.minorUnits, group.currency.symbol)})
          </li>
          <ul className="list-disc pl-4">
            {accountsQuery.data?.accounts
              .filter((account) => account.group.id === group.id)
              .map((account) => (
                <li key={account.id}>
                  {account.name}{' '}
                  {formatMoneyAmount(
                    account.balance,
                    account.currency.minorUnits,
                    account.currency.symbol,
                  )}
                </li>
              ))}
          </ul>
        </ul>
      ))}
    </WorkspaceSidebar>
  );
}
