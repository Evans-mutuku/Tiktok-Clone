# Search module (TODO)

Not implemented yet. Follow the same pattern as `users/`:
`search.routes.ts`, `search.controller.ts` (thin), `search.service.ts` (business logic), `search.schema.ts` (zod).
Then mount the router in `src/routes.ts`.

## Planned

- [ ] GET /search?q= (users by username/displayName, videos by caption, hashtags by name)
- [ ] Consider pg_trgm indexes once data grows
