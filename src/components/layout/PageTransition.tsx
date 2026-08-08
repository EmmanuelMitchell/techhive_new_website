import type { ReactNode } from "react";
import { useLocation } from "react-router";

export default function PageTransition({ children }: { children: ReactNode }) {
  const { pathname } = useLocation();

  return (
    <div key={pathname} className="th-page-enter">
      {children}
    </div>
  );
}
