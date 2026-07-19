# Clean deployment checklist

1. Create a completely new GitHub repository named `vasuproject`.
2. Upload this folder as the repository root.
3. Import that repository as a new Vercel project.
4. Keep Framework Preset on Other or let Vercel auto-detect Flask.
5. Do not set a build command or output directory.
6. Install Neon from Vercel Marketplace and connect it to `vasuproject`.
7. Confirm `DATABASE_URL` and `DATABASE_URL_UNPOOLED` exist.
8. Add a sensitive `SECRET_KEY` environment variable.
9. Redeploy after adding environment variables.
10. Test `/ping`, then `/health`, then registration.
