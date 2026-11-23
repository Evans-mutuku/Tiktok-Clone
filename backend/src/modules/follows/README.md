# Follows module (TODO)

Not implemented yet. Follow the same pattern as `users/`:
`follows.routes.ts`, `follows.controller.ts` (thin), `follows.service.ts` (business logic), `follows.schema.ts` (zod).
Then mount the router in `src/routes.ts`.

## Planned

- [ ] POST /users/:username/follow and DELETE /users/:username/follow
- [ ] GET /users/:username/followers and /following
- [ ] Update followerCount/followingCount in a transaction and create a FOLLOW notification
