import { useEffect, useState } from 'react';
import { Outlet, useNavigation } from 'react-router';

import { AccountsPagePlaceholder } from '@/pages/accounts/accounts.placeholder';
import { ReceiptsPagePlaceholder } from '@/pages/receipts/receipts.placeholder';
import { SettingsPagePlaceholder } from '@/pages/settings/settings.placeholder';
import { ROUTES } from '@/shared/model/routes';
import { GlobalNavigation } from '@/widgets/global-navigation';
import { WorkspaceRevealArea } from '@/widgets/workspace';

function useDebouncedIsNavigatingTo(delayMs: number = 5) {
  const navigation = useNavigation();
  const [showPlaceholder, setShowPlaceholder] = useState(false);
  const pendingPathname =
    navigation.state === 'loading' ? navigation.location?.pathname : undefined;

  const isNavigatingTo = (route: string) =>
    Boolean(showPlaceholder && pendingPathname?.startsWith(route));

  useEffect(() => {
    if (!pendingPathname) return;
    const timer = setTimeout(() => setShowPlaceholder(true), delayMs);
    return () => {
      clearTimeout(timer);
      setShowPlaceholder(false);
    };
  }, [delayMs, pendingPathname]);

  return isNavigatingTo;
}

export function PrivateLayout() {
  const isNavigatingTo = useDebouncedIsNavigatingTo();

  return (
    <WorkspaceRevealArea className="flex h-dvh min-h-0 min-w-0 overflow-hidden">
      <GlobalNavigation />

      <div className="min-h-0 min-w-0 flex-1 overflow-hidden">
        {isNavigatingTo(ROUTES.ACCOUNTS) ? (
          <AccountsPagePlaceholder />
        ) : isNavigatingTo(ROUTES.RECEIPTS) ? (
          <ReceiptsPagePlaceholder />
        ) : isNavigatingTo(ROUTES.SETTINGS) ? (
          <SettingsPagePlaceholder />
        ) : (
          <Outlet />
        )}
      </div>
    </WorkspaceRevealArea>
  );
}
