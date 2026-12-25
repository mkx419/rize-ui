import { error } from "@sveltejs/kit";

import { COMPONENTS_REGISTRY, getComponentDoc } from "../../../../docs/components-registry.js";
import type { EntryGenerator, PageLoad } from "./$types";

export const entries: EntryGenerator = () =>
  COMPONENTS_REGISTRY.map((component) => ({ slug: component.slug }));

export const load: PageLoad = ({ params }) => {
  const doc = getComponentDoc(params.slug);
  if (!doc) {
    error(404, `Component "${params.slug}" not found`);
  }
  return { doc };
};
