import type { ComponentProps } from "react";
import { Link, useRouterState } from "@tanstack/react-router";

type Props = Omit<ComponentProps<"a">, "href"> & {
  /** "/historia" (página propia) o "#seccion" (sección de la página principal). */
  href: string;
};

/** Enlace interno que funciona igual desde la página principal y desde /historia. */
export function SiteLink({ href, ...props }: Props) {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  if (href === "/historia") return <Link to="/historia" {...props} />;
  if (pathname === "/") return <a href={href} {...props} />;
  return <Link to="/" hash={href.replace("#", "")} {...props} />;
}
