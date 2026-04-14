// File: src/components/NavLink.tsx

import {
  NavLink as RouterNavLink,
  NavLinkProps,
  useLocation,
} from "react-router-dom";
import { forwardRef } from "react";
import { cn } from "@/lib/utils";

export interface NavLinkCompatProps extends Omit<NavLinkProps, "className"> {
  className?:
    | string
    | ((props: { isActive: boolean; isPending: boolean }) => string);
  activeClassName?: string;
  pendingClassName?: string;
  inactiveClassName?: string;
  children?: React.ReactNode;
}

const NavLink = forwardRef<HTMLAnchorElement, NavLinkCompatProps>(
  (
    {
      className,
      activeClassName,
      pendingClassName,
      inactiveClassName,
      to,
      children,
      ...props
    },
    ref,
  ) => {
    return (
      <RouterNavLink
        ref={ref}
        to={to}
        className={({ isActive, isPending }) => {
          // Handle function className
          if (typeof className === "function") {
            return className({ isActive, isPending });
          }

          // Handle string className with modifiers
          return cn(
            className,
            isActive && activeClassName,
            isPending && pendingClassName,
            !isActive && !isPending && inactiveClassName,
          );
        }}
        {...props}
      >
        {children}
      </RouterNavLink>
    );
  },
);

NavLink.displayName = "NavLink";

// Custom hook for active route checking
export const useIsActiveRoute = (path: string, exact: boolean = true) => {
  const location = useLocation();

  if (exact) {
    return location.pathname === path;
  }

  return location.pathname.startsWith(path);
};

// Utility function to check if a route is active (can be used outside React)
export const isRouteActive = (
  currentPath: string,
  targetPath: string,
  exact: boolean = true,
): boolean => {
  if (exact) {
    return currentPath === targetPath;
  }
  return currentPath.startsWith(targetPath);
};

// Hook to check if any child route is active (for dropdown menus)
export const useIsParentRouteActive = (parentPath: string): boolean => {
  const location = useLocation();
  return location.pathname.startsWith(parentPath);
};

// Hook to get active state with pending support
export const useNavState = (path: string, exact: boolean = true) => {
  const location = useLocation();
  const isActive = exact
    ? location.pathname === path
    : location.pathname.startsWith(path);

  return {
    isActive,
    isPending: false, // React Router v6 doesn't expose pending state easily
  };
};

export { NavLink };
export default NavLink;
