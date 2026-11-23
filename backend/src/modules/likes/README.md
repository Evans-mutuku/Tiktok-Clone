# Likes module (TODO)

Not implemented yet. Follow the same pattern as `users/`:
`likes.routes.ts`, `likes.controller.ts` (thin), `likes.service.ts` (business logic), `likes.schema.ts` (zod).
Then mount the router in `src/routes.ts`.

## Planned

- [ ] POST /videos/:id/like and DELETE /videos/:id/like
- [ ] Update Video.likeCount and the owner User.likeCount in a transaction
- [ ] Create a LIKE notification
