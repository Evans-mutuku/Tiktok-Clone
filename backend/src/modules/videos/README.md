# Videos module (TODO)

Not implemented yet. Follow the same pattern as `users/`:
`videos.routes.ts`, `videos.controller.ts` (thin), `videos.service.ts` (business logic), `videos.schema.ts` (zod).
Then mount the router in `src/routes.ts`.

## Planned

- [ ] POST /videos (create metadata after the client uploads to Firebase Storage)
- [ ] GET /videos/:id
- [ ] PATCH /videos/:id (caption, isPublic)
- [ ] DELETE /videos/:id (also delete storagePath from Firebase Storage)
- [ ] POST /videos/:id/view (record View, bump viewCount)
- [ ] Parse #hashtags from caption into Hashtag/VideoHashtag
