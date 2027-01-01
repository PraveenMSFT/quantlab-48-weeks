# Deploy private progress sync

## 64-week course upgrade

After the original progress migration, apply [the calendar migration](migrations/202701010003_curriculum.sql) in the same project. It changes the existing save validator and preserves the table, access rules, ownership and version checks. Run [the rollback test](tests/curriculum.sql) and the isolation checks below. No existing learner records need to be rewritten.

The course identifier stays at v1. Slots 1–48 keep their original meanings. Slots 49–64 are 03A, 04A, 05A, 06A, 06B, 10A, 14A, 18A, 22A, 24A, 27A, 28A, 28B, 29A, 30A and 41A. The display order is independent of these indices. The browser accepts a legacy snapshot and appends empty weeks in memory. The first deliberate edit saves the expanded snapshot. A stale 48-week client cannot replace an expanded record. Refresh older tabs after saving pending work. A legacy backup import keeps added-week progress intact. Tutor records remain separate.

GitHub Pages serves the public tracker, guide and labs. Signing in is optional. Supabase Auth handles GitHub OAuth and Postgres stores each learner’s start date, checkmarks and notes. Course access and guest tracking work without a backend.

## Tutor pilot

After the original progress setup below, run the [tutor migration](migrations/202701010002_tutor.sql) **once** as the project database owner. An existing deployment only needs the new migration. Leave the original migration, GitHub provider, redirect URLs and progress records in place.

Run [the complete tutor test](tests/tutor.sql) separately as the owner in one execution. Expect `QuantLab tutor isolation checks passed`. The script uses temporary identities inside a transaction and ends in `rollback`. If a check fails, roll back any open test transaction and investigate before relying on cloud results.

The browser reads the signed-in learner's row in `public.quantlab_tutor` and posts validated event histories through `public.quantlab_tutor_save`. It uses the existing GitHub identity check. A stale version produces HTTP 409 so clients can fetch, merge by event ID and retry. Keep `quantlab_internal` private. No extra provider tokens are needed. See the [learner guide](../TUTOR.md) for guest and offline behaviour.

## Configure the services

1. Create a dedicated hosted Supabase project. Enable the Data API for `public`. Keep `quantlab_internal` outside the exposed schemas. Run [the migration](migrations/202701010001_quantlab.sql) once as the database owner in the SQL Editor. It creates new objects and is not a reset script.
2. Register a [GitHub OAuth app](https://supabase.com/docs/guides/auth/social-login/auth-github). Set the homepage to [the tracker](https://praveenmsft.github.io/quantlab-48-weeks/). For the authorization callback, copy the URL from the Supabase GitHub provider panel. Its path ends in `/auth/v1/callback` on the Supabase host. Enter the client ID and secret in that panel only.
3. Enable GitHub as the **only** sign-in provider. Allow new users if enrollment is open. Disable email/password, phone, anonymous access, manual identity linking and other providers. Set the Supabase Site URL and [redirect allow-list](https://supabase.com/docs/guides/auth/redirect-urls) to the exact tracker URL above, including the final slash. Avoid wildcards.
4. Set `url` and `key` in [cloud-config.js](../assets/cloud-config.js) to the project’s HTTPS origin and its [publishable key](https://supabase.com/docs/guides/getting-started/api-keys) beginning with `sb_publishable_`. Match the exact project origin in the `connect-src` policy in [index.html](../index.html). Never commit provider secrets, database passwords, session tokens or privileged keys.
5. Publish the repository root via GitHub Pages. [account.js](../assets/account.js) restricts sign-in to the production tracker and its `index.html` alias. A fork on another domain must also update `HOME`, the OAuth homepage, Supabase redirects and the tests.

## Privacy and access controls

- The client requests GitHub email access without repository permissions. [PKCE](https://supabase.com/docs/guides/auth/sessions/pkce-flow) requires returning to the original tab. Credentials and pending account edits use `sessionStorage`. Keep the tab open until sync succeeds. Guest progress stays separately in browser storage. Exported backups contain readable notes.
- Row-level security limits reads to the owner. The database requires an authenticated, non-anonymous JWT with an OAuth authentication method, GitHub as the original provider and exactly one linked provider, GitHub. The save function derives the owner from `auth.uid()`, validates the course snapshot and checks the expected revision. Direct table writes are disabled. Keep these checks in place when troubleshooting.
- This is **not end-to-end encryption**. Privileged project administrators can read records. Protect deployment access and trust only reviewed scripts. Other repositories on the same GitHub Pages origin share browser security boundaries. Use a dedicated origin if those publishers are untrusted.
- Sign-out clears this tab and requests [revocation of its session](https://supabase.com/docs/reference/javascript/auth-signout). Offline revocation can fail. An issued access token can remain valid until expiry. Signing out preserves saved progress.

## Verify each rollout

Run [the isolation checks](tests/progress.sql) as a single script in the Supabase SQL Editor after applying the migration. It uses two temporary synthetic identities and rolls back. Look for **QuantLab isolation checks passed**. This covers the database policies and the save function independently of the browser.

Run the offline tests from the repository root with a current Node.js release.

```sh
node --test tests/account.test.cjs tests/merge.test.cjs tests/sync.test.cjs
```

The tests use simulated services. Check the deployed site separately with disposable notes and two test accounts in separate browser profiles.

1. As a guest, open a PDF and notebook, mark a session and reload. Confirm no progress request reaches Supabase.
2. Sign in as A. Verify the callback code disappears and guest edits stay separate. Save a distinctive note. Open a fresh profile, sign in as A again and confirm the saved note returns.
3. Sign out and sign in as B. Confirm A’s note is absent. Save a different note and check A’s original in the first profile. Verify each signed-in read returns at most one row. Avoid sharing network logs containing credentials.
4. With A on two devices, make independent changes and then conflicting edits to the same note while one device is offline. Reconnect with both tabs open. Check [sync.js](../assets/sync.js) merges independent changes and prompts for conflicting notes. A stale revision returns HTTP 409 and triggers a fresh read.
5. Sign out and reload. Confirm the guest view contains no account notes and the second device remains signed in.
