This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Google Sheets lead submissions

The lead form appends rows to the `Sheet1` tab using the Google Sheets API and a server-side service account.

1. Enable the Google Sheets API in Google Cloud and create a service account.
2. Share the target spreadsheet with the service account email as an editor. The tab must be named `Sheet1`.
3. Set these environment variables in `.env.local` for local development and in your hosting provider for deployment:

   - `GOOGLE_SHEET_ID` or `GOOGLE_SHEETS_SPREADSHEET_ID`: the ID from the spreadsheet URL.
   - `GOOGLE_SERVICE_ACCOUNT_EMAIL`: the service account email.
   - `GOOGLE_PRIVATE_KEY` or `GOOGLE_SERVICE_ACCOUNT_PRIVATE_KEY`: the private key from the service account JSON key. Preserve its newlines, or encode them as `\n`.

   In Vercel, add each value separately under **Project Settings → Environment Variables**. Use only the spreadsheet ID (not the full URL), the service account's `client_email`, and the complete private key without surrounding JSON quotes. Select the environments where the app is deployed, save, then redeploy so the new values are available.

Never commit the service-account private key. The app writes a timestamp, student name, parent name, mobile, grade, city, and course to columns A–G.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
