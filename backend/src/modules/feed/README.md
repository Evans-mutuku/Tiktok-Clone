# Feed module (TODO)

Not implemented yet. Follow the same pattern as `users/`:
`feed.routes.ts`, `feed.controller.ts` (thin), `feed.service.ts` (business logic), `feed.schema.ts` (zod).
Then mount the router in `src/routes.ts`.

## Planned

- [ ] GET /feed/for-you (optionalAuth, cursor pagination on createdAt/id)
- [ ] GET /feed/following (requireAuth)
- [ ] Include isLiked for signed-in viewers
