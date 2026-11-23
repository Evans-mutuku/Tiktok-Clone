# Notifications module (TODO)

Not implemented yet. Follow the same pattern as `users/`:
`notifications.routes.ts`, `notifications.controller.ts` (thin), `notifications.service.ts` (business logic), `notifications.schema.ts` (zod).
Then mount the router in `src/routes.ts`.

## Planned

- [ ] GET /notifications (requireAuth, cursor pagination)
- [ ] PATCH /notifications/read (mark all or the given ids as read)
- [ ] GET /notifications/unread-count
