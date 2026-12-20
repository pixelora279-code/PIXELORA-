# PIXELORA TEAM HUB
Mobile-first Arabic team workspace served at `/team-hub/` from the PIXELORA Vercel site.

## Backend
- Supabase project: `node` (`npnqhsxolzxsxaolevno`)
- Uses the browser-safe publishable key in `config.js`; never add a service-role key to this folder.
- Database currently contains team, department, task, project, chat, notification, and points tables with RLS enabled.
- Department-change requests are owner-reviewed through the `review_department_change` RPC.

## Account setup still required
The 16 team member records exist, but none are linked to Supabase Auth users yet. Each member must create an Auth account and the owner must link that Auth user ID to the correct `members.auth_user_id` record in the Supabase dashboard before the member can enter the workspace. Do not share passwords.

## Deployment
The existing Vercel output directory is `pixelora-site`, so this app is available under `/team-hub/` after the GitHub commit deploys.
