# Dinesh Prusty — Developer Portfolio

A responsive, single-page portfolio with a custom React Three Fiber hero scene, animated project previews, reduced-motion support, and an Express contact endpoint.

## Run locally

1. Install dependencies: `npm install`
2. Copy `.env.example` to `.env` and configure SMTP values to enable contact email.
3. Optionally set `MONGODB_URI` to archive successfully delivered messages.
4. Start the frontend and API: `npm run dev`
5. Open `http://localhost:5173`

The frontend proxies `/api` requests to the Express server on port `5000`. Without SMTP credentials, the contact API returns a visible configuration error; it does not pretend to send mail. MongoDB archival is optional and reported by `/api/health`. Direct email remains available at `prustydinesh33@gmail.com`.

## Content to verify before publishing

- Add the correct GitHub and LinkedIn profile URLs.
- Supply the CareConnect description, technology list, repository, and live demo URL.
- Add a resume asset if a pre-authored PDF is preferred; the “Save my résumé” control opens the browser print dialog with the provided profile facts, ready to save as PDF.
- Replace project concept previews with approved product screenshots when available.
- Add credential issuer details and event photos/certificates if available.

The shared visual reference could not be retrieved from the supplied ChatGPT share URL. The robot and project preview artwork are composed in code and do not claim to be product screenshots.
