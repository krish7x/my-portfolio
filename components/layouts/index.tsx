import { ReactNode } from "react";

export const DefaultLayout = ({ children }: { children: ReactNode }) => (
  <div className="flex min-h-screen flex-col">{children}</div>
);
