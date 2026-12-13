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
  which are enabled; `get_connector_setup_url` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Project rules
- `profiles.id` equals the auth user id but has no FK to auth.users, so demo profiles can exist; a trigger deletes the profile when the auth user is deleted.
- Public reads (feed, profiles, reviews) use the browser Supabase client in queryOptions in `src/lib/queries.ts`; RLS protects writes.
- Feed reads the `provider_cards` view (security_invoker) for rating averages.
- Profile photos use the private `avatars` bucket (public buckets stay blocked): the owner uploads, replaces and deletes their own file under an owner-folder path, the browser signs only its own file, and other people's photos reach the UI as short-lived links from `signProviderAvatars`, which signs only professionals listed in the directory; avatars fall back to initials when there is no file.
- Education is a public file-based route with curated external links; distinguish verified financial courses from complementary training so provider offerings are not misrepresented.
- Service photo posts use a public `/feed` route and paginated Query reads; private Storage objects receive temporary signed URLs only when posted or owned, with provider-only inserts and owner-only deletion enforced by RLS.
- Post validation lives in `service-post-validation.ts` for shared testable limits; uploads use unique owner-folder paths, verify image decoding and remove the upload if the post insert fails.

- Public reads of community topics/replies and service posts (with signed photo URLs) go through server functions in `public-reads.functions.ts`; database and storage read rules stay author-only so raw rows are never openly readable.
- Community uses paginated topic/reply queries in `community.ts`; authenticated browser writes are protected by author-only RLS. Expertise is not verified, so never label users as verified experts.
- Curated demo identities are explicitly listed in `demo-profiles.ts`; label their profile cards and pages as fictional. Demo community rows label their content; `DemoWorks` uses CDN asset pointers and never impersonates uploads by real users.
- Validate id inputs with a uuid-shaped regex instead of `z.uuid()`: demo rows use ids whose version bits are zero, which zod rejects and so fails the whole request.
- Advertising placements share `SponsorSpot` and appear after the first content card, including the empty feed's demo works; preserve advertising labels without fake advertisers or tracking so commercial activation stays separate from presentation.
- Profile professions use `profession_tags` arrays and shared validation/display helpers; retain the deprecated scalar column only for compatibility, preserve legacy labels, and invalidate provider, community and work queries after profile edits so every surface reflects the same tags.
- Enable the services search input after route hydration and capture its text before the navigation updater, so early typing is not lost and URL filters remain reliable.
- Services filtering and sorting use the client-safe `service-filters.ts` helpers and URL search state; derive location and custom profession options from loaded profiles so filters reflect the catalog without changing public-read access.
- Services filters live in a panel collapsed by default and toggled by the Filtros button in the search row: panel openness is local state while every filter stays in URL search state, and it closes on Escape or outside click.
- Services "Perto de mim" (`perto=1` in URL) ranks providers by the signed-in user's own profile neighborhood, then city, via `proximityRank`, before the chosen sort; no device geolocation, so no permission prompt or coordinates are stored.
