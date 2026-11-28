# Clipping Rewards website

Responsive Next.js website for Clipping Rewards. The root page contains the service overview, Tiffany Queen campaign snapshot, process, FAQ, campaign transparency note, contact CTA, and a server-backed AI client guidance assistant.

## Run locally

1. Copy `.env.example` to `.env.local`.
2. Add Google OAuth client credentials and a refresh token with Google Calendar and Gmail send scopes to enable live appointments and email notifications.
3. Run `npm install`, then `npm run dev`.

## Environment settings

- `NEXT_PUBLIC_CONTACT_EMAIL`: public contact address (currently `clippigreward@gmail.com`).
- `NEXT_PUBLIC_SITE_URL`: canonical domain used for metadata, sitemap, robots, and production HTTP-to-HTTPS redirects (default `https://clippingrewards.in`).
- `NEXT_PUBLIC_ANALYTICS_ID`: optional Google Analytics measurement ID. The analytics script and events load only after a visitor allows optional analytics. Visitors can reopen their choice from the footer.
- `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`, `GOOGLE_REFRESH_TOKEN`: server-only OAuth credentials for Google Calendar availability, event creation, and Gmail notifications. Never use `NEXT_PUBLIC_*` for secrets.
- `GOOGLE_CALENDAR_ID`, `GOOGLE_SENDER_EMAIL`, `BOOKING_NOTIFICATION_EMAIL`: calendar source, sending account, and business notification inbox. Both email settings default to `clippigreward@gmail.com`.
- `BUSINESS_TIMEZONE`, `BUSINESS_DAYS`, `BUSINESS_START_TIME`, `BUSINESS_END_TIME`, `MEETING_DURATION`, `BUFFER_TIME`, `BOOKING_MIN_NOTICE_HOURS`, `BOOKING_MAX_DAYS_AHEAD`: configurable calendar hours and booking rules. Dates and times are stored as instants and converted with the IANA timezone database provided by `Intl` on the server and browser.
- `AI_PROVIDER=openai`, `CHATBOT_API_KEY`, and `CHATBOT_MODEL`: configure the server-side client guidance assistant. The key is read only by `/api/chat` and must never use a `NEXT_PUBLIC_` variable. The route sends recent chat context to the OpenAI Responses API with `store: false`, applies request-size and process-local rate limits, and does not persist a provider conversation ID. Add a shared rate limit at the deployment edge for multi-instance production.

The AI assistant is transparent about its role, answers from verified website facts, and must avoid inventing campaign data. When the provider key is absent, it reports that the AI is unavailable and directs visitors to the enquiry form; it does not pretend that chat messages were delivered. Chat history and an optional campaign lead draft stay in the current browser tab's session storage and can be cleared in the widget. A lead draft only pre-fills `/contact`; it is not sent or saved until the visitor reviews and submits the campaign form. The contact form emails the configured team inbox; this project has no database for lead storage. The provided Tiffany Queen image is used in the client case study, which contains no fabricated performance metrics.

Official Instagram, YouTube, Discord, and Whop URLs are centralized in `app/lib/social.ts` and linked from the footer. Change each URL there when an account link changes.

Without Google OAuth credentials, the booking calendar offers future date/time preferences within the configured booking window (90 days by default) and prepares an email request to the business inbox; the visitor must send that email, and the team confirms the time by email. It does not mark the request as booked. With Google OAuth configured, the calendar displays verified free slots using the configured working days, checks availability again on submission, inserts a calendar event, notifies the business inbox, and emails the client. Configure the connected OAuth project to allow Calendar API access and Gmail `gmail.send`; test notifications on a non-production calendar before launch.

`/contact` accepts campaign enquiries for objective, platform, approximate budget, timeline, and campaign description. The enquiry is emailed through the configured Google integration; it is not stored in a first-party database. If email is unavailable, the form displays an email fallback.

Legal routes are available at `/privacy`, `/terms`, `/refunds`, `/content-authorization`, and `/results-disclaimer`. Each page is marked as a draft requiring owner and legal review and approval before publication. Confirm the actual operator's legal name and structure, the hosting provider and log retention, Google account configuration, final refund periods, payment terms, and campaign-specific rights language before approving these pages. The pages are drafts, not a legal-compliance guarantee.

Campaign forms have browser and server-side validation, a honeypot, request body limits, and process-local rate limits. Process-local limits are defense in depth only; configure a shared rate-limit store or edge/WAF rule for a multi-instance or serverless production deployment. Do not treat these limits as a replacement for deployment-level abuse controls.

The root and API apps set baseline security headers. Production HTTPS redirect and HSTS behavior depend on the hosting proxy forwarding `x-forwarded-proto` correctly and serving a valid TLS certificate. Verify these settings at the deployment host before launch. Google OAuth secrets must remain server-side. No admin interface exists in this codebase.

The project contains a `backend/` Next.js API app mirroring booking, enquiry, and chat routes. Keep its `AI_PROVIDER`, `CHATBOT_API_KEY`, and `CHATBOT_MODEL` environment variables, security settings, and rate-limit behavior aligned if it is deployed separately. `backend-backup/` is an archival copy and is not the active application.
