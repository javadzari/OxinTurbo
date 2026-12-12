import { QueryClient } from "@tanstack/react-query";
import { createRouter, rootRouteId } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";

import { routeTree } from "@/routeTree.gen";

// Match routes without running loaders or rendering: loaders may need a server or
// network the test run lacks, and jsdom never loads the stylesheets React waits on.
describe("App routing", () => {
  it("matches a page for / instead of falling back to not found", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });

    const matches = router.matchRoutes("/");

    expect(matches.at(-1)?.routeId).not.toBe(rootRouteId);
  });

  it("registers the catalog index and product detail routes", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });

    const catalogMatches = router.matchRoutes("/catalog");
    const productMatches = router.matchRoutes("/catalog/cartridge-dena-plus");

    expect(catalogMatches.at(-1)?.routeId).toBe("/catalog/");
    expect(productMatches.at(-1)?.routeId).toBe("/catalog/$slug");
  });
});
