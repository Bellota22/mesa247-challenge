//src/hooks/useOnlineStatus.ts
import { useEffect, useState } from "react";
import NetInfo from "@react-native-community/netinfo";

export function useOnlineStatus() {
  const [isOnline, setIsOnline] = useState<boolean>(true);

  useEffect(() => {
    const sub = NetInfo.addEventListener((state) => {
      const ok =
        Boolean(state.isConnected) &&
        Boolean(state.isInternetReachable ?? true);
      setIsOnline(ok);
    });

    NetInfo.fetch().then((state) => {
      const ok =
        Boolean(state.isConnected) &&
        Boolean(state.isInternetReachable ?? true);
      setIsOnline(ok);
    });

    return () => sub();
  }, []);

  return { isOnline };
}
