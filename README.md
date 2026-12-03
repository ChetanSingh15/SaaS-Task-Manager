# Task Manager

Task Manager organizes projects and tasks in shared workspaces. The workspace Home shows the projects you can access and your upcoming tasks. Each project has a dashboard, a task table, and a Kanban board.

## Run locally

1. Use Node.js 22 and run `npm ci`.
2. Set your local environment variables for Neon, Kinde, and UploadThing.
3. Run `npx prisma migrate deploy` for the database you configured.
4. Run `npm run dev` and open [localhost:3000](http://localhost:3000).

| Service | Environment variables |
| --- | --- |
| Neon | `DATABASE_URL`, `DATABASE_URL_UNPOOLED` |
| Kinde | `KINDE_CLIENT_ID`, `KINDE_CLIENT_SECRET`, `KINDE_ISSUER_URL`, `KINDE_SITE_URL`, `KINDE_POST_LOGIN_REDIRECT_URL`, `KINDE_POST_LOGOUT_REDIRECT_URL` |
| UploadThing | `UPLOADTHING_TOKEN` |

For local sign-in, set the Kinde site and logout URLs to `http://localhost:3000` and the post-login URL to `http://localhost:3000/onboarding`. Register `http://localhost:3000/api/auth/kinde_callback` and the logout URL in Kinde.
