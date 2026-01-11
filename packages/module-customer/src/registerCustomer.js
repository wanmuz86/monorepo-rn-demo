import { addRoute, addTab } from "rn-common-lib";
import { CustomerListScreen } from "./screens/CustomerListScreen.jsx";
import { CustomerDetailScreen } from "./screens/CustomerDetail.jsx";

export const CustomerRoutes = {
  LIST: "CustomerList",
  DETAIL: "CustomerDetail"
};

export const CustomerTabs = {
  TAB_CUSTOMERS: "TabCustomers"
};

export function registerCustomer(registry) {
  addRoute(registry, {
    name: CustomerRoutes.LIST,
    component: CustomerListScreen
  });

  addRoute(registry, {
    name: CustomerRoutes.DETAIL,
    component: CustomerDetailScreen
  });

  addTab(registry, {
    name: CustomerTabs.TAB_CUSTOMERS,
    title: "Customers",
    routeName: CustomerRoutes.LIST,
    icon: "👥"
  });
}
