# Comments module (TODO)

Not implemented yet. Follow the same pattern as `users/`:
`comments.routes.ts`, `comments.controller.ts` (thin), `comments.service.ts` (business logic), `comments.schema.ts` (zod).
Then mount the router in `src/routes.ts`.

## Planned

- [ ] GET /videos/:id/comments (cursor pagination)
- [ ] POST /videos/:id/comments (body, optional parentId for replies)
- [ ] DELETE /comments/:id (owner only)
- [ ] Update Video.commentCount and create COMMENT/REPLY notifications
