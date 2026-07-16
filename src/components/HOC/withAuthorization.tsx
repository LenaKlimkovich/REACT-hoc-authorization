import { ComponentType } from "react";
import AccessDenied from "../AccessDenied.tsx";
import { allowedRoles } from "../../App.jsx";

export interface CurrentUser {
  roles: string[];
}

export interface WithAuthorizationProps {
  currentUser?: CurrentUser | null;
}

export default function withAuthorization<P extends WithAuthorizationProps>(
  WrappedComponent: ComponentType,
  currentUser: string[],
) {
  return function WithAuthorizationComponent(props: P) {
    const { currentUser } = props;

    const hasAccess =
      currentUser &&
      currentUser.roles.some((role: string) => allowedRoles.includes(role));

    if (!hasAccess) {
      return <AccessDenied />;
    }

    return <WrappedComponent {...props} />;
  };
}
