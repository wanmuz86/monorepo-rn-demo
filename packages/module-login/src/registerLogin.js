import { addRoute, addTab } from "rn-common-lib";
import { LoginScreen } from "./screens/LoginScreen.jsx";


export const LoginRoutes = {
  LOGIN: "Login"
};

export const LoginTabs = {
  TAB_LOGIN: "TabLogin"
};

export function registerLogin(registry) {
  addRoute(registry, {
    name: LoginRoutes.LOGIN,
    component: LoginScreen
  });

  addTab(registry, {
    name: LoginTabs.TAB_LOGIN,
    title: "Login",
    routeName: LoginRoutes.LOGIN,
    icon: "🔐"
  });
}
