import { resolve } from "$app/paths";

export type DocRouteHref =
  | "/"
  | "/foundations/colors/"
  | "/foundations/typography/"
  | "/showcase/"
  | "/llms.txt"
  | `/components/${string}/`;

export function docHref(href: DocRouteHref): string {
  if (href === "/") return resolve("/(docs)");
  if (href === "/foundations/colors/") return resolve("/(docs)/foundations/colors");
  if (href === "/foundations/typography/") return resolve("/(docs)/foundations/typography");
  if (href === "/showcase/") return resolve("/showcase");
  if (href === "/llms.txt") return resolve("/llms.txt");
  const slug = href.slice("/components/".length, -1);
  return resolve("/(docs)/components/[slug]", { slug });
}
