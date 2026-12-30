#!/usr/bin/env bash
set -Eeuo pipefail

# APX production deployment
# Usage on the server: bash deploy.sh
# Override defaults when needed, for example:
# APP_DIR=/var/www/apx DEPLOY_BRANCH=master bash deploy.sh

APP_DIR="${APP_DIR:-/var/www/apx}"
DEPLOY_BRANCH="${DEPLOY_BRANCH:-master}"
PHP_BIN="${PHP_BIN:-php}"
PHP_FPM_SERVICE="${PHP_FPM_SERVICE:-php8.3-fpm}"
WEB_SERVICE="${WEB_SERVICE:-nginx}"

cd "$APP_DIR"

if [[ ! -f .env ]]; then
    echo "ERROR: $APP_DIR/.env does not exist. Create and configure it before deploying."
    exit 1
fi

if ! command -v composer >/dev/null 2>&1; then
    echo "ERROR: Composer is not installed or is not on PATH."
    exit 1
fi

if ! command -v npm >/dev/null 2>&1; then
    echo "ERROR: npm is not installed or is not on PATH."
    exit 1
fi

echo "Starting APX deployment in $APP_DIR..."

# Avoid deploying over uncommitted server-side changes.
if [[ -n "$(git status --porcelain)" ]]; then
    echo "ERROR: The working tree is not clean. Commit or stash server changes first."
    git status --short
    exit 1
fi

git config --global --add safe.directory "$APP_DIR" || true

"$PHP_BIN" artisan down --render="errors::503" || true

cleanup() {
    "$PHP_BIN" artisan up || true
}
trap cleanup EXIT

echo "Pulling $DEPLOY_BRANCH from origin..."
git fetch origin "$DEPLOY_BRANCH"
git pull --ff-only origin "$DEPLOY_BRANCH"

echo "Installing PHP dependencies..."
composer install --no-dev --prefer-dist --optimize-autoloader --no-interaction

echo "Installing frontend dependencies and building assets..."
npm ci --no-audit --no-fund
npm run build

echo "Running database migrations..."
"$PHP_BIN" artisan migrate --force

echo "Preparing public storage..."
"$PHP_BIN" artisan storage:link || true
mkdir -p "$APP_DIR/public/profile-pictures"

echo "Refreshing Laravel caches..."
"$PHP_BIN" artisan optimize:clear
"$PHP_BIN" artisan config:cache
"$PHP_BIN" artisan route:cache
"$PHP_BIN" artisan view:cache

echo "Applying runtime permissions..."
if id www-data >/dev/null 2>&1; then
    chown -R www-data:www-data "$APP_DIR/storage" "$APP_DIR/bootstrap/cache" "$APP_DIR/public"
fi
chmod -R ug+rwX "$APP_DIR/storage" "$APP_DIR/bootstrap/cache" "$APP_DIR/public/profile-pictures"

echo "Reloading services..."
if command -v systemctl >/dev/null 2>&1; then
    systemctl reload "$WEB_SERVICE" || true
    systemctl restart "$PHP_FPM_SERVICE" || true
fi

trap - EXIT
"$PHP_BIN" artisan up
echo "APX deployment complete."
