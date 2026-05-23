#!/usr/bin/env bash
set -euo pipefail

REPO_PATH_DEFAULT="/mnt/c/Users/LENOVO/Desktop/node-js-app"
REPO_PATH="${REPO_PATH:-$REPO_PATH_DEFAULT}"
APP_NAME="${APP_NAME:-js-app}"
POSTGRES_PASSWORD="${POSTGRES_PASSWORD:-COPHQ}"
POSTGRES_DB="${POSTGRES_DB:-Consulting}"

echo "== Ubuntu VPS-like setup for this repo =="
echo "Repo path: $REPO_PATH"

sudo apt update
sudo apt -y upgrade
sudo apt -y install build-essential curl git unzip ca-certificates

if ! command -v nvm >/dev/null 2>&1; then
  echo "Installing nvm..."
  curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.40.1/install.sh | bash
  # shellcheck disable=SC1090
  export NVM_DIR="$HOME/.nvm"
  # shellcheck disable=SC1091
  [ -s "$NVM_DIR/nvm.sh" ] && . "$NVM_DIR/nvm.sh"
fi

echo "Installing Node LTS..."
nvm install --lts
nvm use --lts

echo "Installing PostgreSQL..."
sudo apt -y install postgresql postgresql-contrib
sudo service postgresql start

echo "Configuring postgres password + database..."
sudo -u postgres psql -c "ALTER USER postgres WITH PASSWORD '${POSTGRES_PASSWORD}';"
sudo -u postgres createdb "${POSTGRES_DB}" 2>/dev/null || true

echo "Installing PM2..."
npm i -g pm2

echo "Installing repo dependencies + building..."
cd "$REPO_PATH"
npm ci
npm run build

echo "Starting app under PM2..."
pm2 start npm --name "$APP_NAME" -- start
pm2 save

echo "Done."
echo "Tips:"
echo "- pm2 logs $APP_NAME"
echo "- If you want autostart, enable systemd in /etc/wsl.conf then run: pm2 startup systemd"

