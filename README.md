# APX Systems Logistics

Laravel 13, React 19, TypeScript, Inertia 3 and Vite application for the APX public website and operations portal.

## Requirements

- PHP 8.3 or newer with `pdo_mysql`, `pdo_sqlite`, `mbstring`, `openssl`, `fileinfo`, `gd` or `imagick`, `xml`, `curl` and `zip`
- Composer 2
- Node.js 22 and npm
- MySQL 8.0+ for production

## Local setup

1. Install PHP dependencies with `composer install` and JavaScript dependencies with `npm install`.
2. Copy `.env.example` to `.env`, set a unique `APP_KEY` using `php artisan key:generate`, and configure the local database and mail values. The checked-in example is configured for MySQL. The development `.env` in this workspace uses a disposable SQLite database.
3. Create the configured database, then run `php artisan migrate --seed`.
4. Run `php artisan storage:link` to serve uploaded company and service images.
5. Run `npm run build` for production assets, or `npm run dev` while developing.
6. Run `php artisan serve` for the local development server.

## Administrator access

Create an administrator interactively with `php artisan apx:admin:create admin@example.com "Operations Admin"`. The command prompts for a password and creates an active, verified administrator. Set the actual authorized account details directly; no default password is provided. Staff accounts can be managed in the `users` table with the `operations_staff` role, but administrator access is restricted to active users with the `admin` role.

The admin portal is available at `/admin/login`. Configure public company contact details and the notification email in `/admin/settings`. Set a working mail transport in `.env` to deliver booking, inquiry, and status messages. Form submissions are saved even if email is unavailable; notification failures are logged.

## Verification

- `php artisan test` runs the public pages, form persistence, idempotency, validation and admin access tests.
- `npm run types:check` checks TypeScript.
- `npm run build` generates optimized assets.

## Production notes

- Point the web server document root to `public/`. Use HTTPS, configure MySQL, storage permissions, queue/cache/session drivers and SMTP, and set `APP_ENV=production`, `APP_DEBUG=false`, and the real `APP_URL` before deployment.
- Run `php artisan migrate --force` as part of deployment and `php artisan optimize` after setting production configuration. Back up the database and uploaded files.
- Configure queue, cache and session connections for production. If notification delivery or other jobs are moved to Laravel's database queue, keep a worker running with `php artisan queue:work --tries=3 --timeout=90` under a process supervisor and run `php artisan queue:restart` during deploys.
- Set at minimum `APP_KEY`, `APP_URL`, `DB_*`, `SESSION_*`, `CACHE_STORE`, `QUEUE_CONNECTION`, `MAIL_*`, and `FILESYSTEM_DISK` in the environment. Keep secrets out of source control.
- Use `/sitemap.xml` and `/robots.txt` for indexing. Privacy and terms pages are explicitly marked as drafts until reviewed by the business.
- No verified office address, phone, email, operating statistics, or project history were present in the supplied materials. Add confirmed details through the admin settings instead of publishing placeholders. Mission and vision wording is labeled as draft content in the About page.
- The reference folder supplied page screenshots, not original site photography or logo files. Current optimized photos and logo artwork are crops from the supplied visual references and should be replaced with approved source assets before a public launch. The hero crane is a procedural WebGL model built for this implementation.
