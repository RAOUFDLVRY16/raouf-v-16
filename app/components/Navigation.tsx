import { Navigation } from "@shopify/polaris";
import { useLocation } from "@remix-run/react";

export function AppNavigation() {
  const location = useLocation();

  return (
    <Navigation location={location.pathname}>
      <Navigation.Section
        items={[
          {
            url: "/",
            label: "Dashboard",
            selected: location.pathname === "/",
          },
          {
            url: "/orders",
            label: "Orders",
            selected: location.pathname.startsWith("/orders"),
          },
          {
            url: "/tracking",
            label: "Tracking",
            selected: location.pathname === "/tracking",
          },
        ]}
      />
    </Navigation>
  );
}