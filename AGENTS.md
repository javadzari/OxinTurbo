<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Project rules

- Each content area is its own route file under `src/routes/`; the shared header and footer live in `src/routes/__root.tsx`. Why: every page needs its own shareable title and description.
- Business contact details live only in `src/lib/site.ts` and are covered by `src/lib/site.test.ts`. Why: they must stay identical everywhere they appear.
- Photos are pre-sized AVIF/WebP/JPEG files in `src/assets/photos/` rendered through `src/components/site/Photo.tsx` (register dimensions and widths there). Why: explicit sizes and modern formats keep pages fast without a build-time image plugin.
- The document is `lang="fa" dir="rtl"`; Latin codes and numerals use the `tech` utility. Why: keeps mixed-direction text readable.
- Educational content (technologies, diagnostic cases, installation steps, mistakes) lives only in `src/lib/content.ts`, covered by `src/lib/content.test.ts`; pages and the home page read from it. Why: the home summaries and detail pages must never drift apart.
- Alternating section surfaces use the `.sheet` scope in `src/styles.css`, which re-points the semantic tokens; never add separate surface variants or hardcoded colors to components. Why: one set of components works on every surface.
- Header navigation lives in `NAV` and deeper reference pages in `GUIDE_NAV` (`src/lib/site.ts`); header, mobile menu and footer read from them. Why: a new page appears everywhere at once.
- Cross-page section links use `<Link to hash>` with ids taken from the content data (symptom, service, component ids). Why: summaries on the home page must land on the matching detail block.
- WhatsApp inquiry buttons use `whatsappInquiry()` from `src/lib/site.ts`, never a hand-built URL. Why: the prefilled message stays on the supplied number.
- Reusable content blocks (notice, symptom index, FAQ list, case list) live in `src/components/site/blocks.tsx`. Why: home and detail pages render the same data the same way.