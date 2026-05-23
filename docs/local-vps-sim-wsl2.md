# Local VPS Simulation on Windows (WSL2 + Ubuntu + Node + PM2)

This repo is a Node.js + TypeScript app that builds to `dist/` (`npm run build`) and starts with `npm start`. It also uses PostgreSQL via Prisma (`DATABASE_URL` in `.env`).

Goal: run this app inside a Linux environment on your Windows machine like a small VPS:
- Ubuntu in WSL2 (Linux userland)
- Node via `nvm` (per-user Node installs)
- PM2 to keep the app running like a service
- (Optional) Nginx as a reverse proxy (ports 80/443) like a real VPS
- PostgreSQL running in Ubuntu (same as a VPS)

## 0) Prereqs
- Windows 10/11 with virtualization enabled
- Admin PowerShell for enabling WSL features (first-time only)

## 1) Install WSL2 + Ubuntu
Open **PowerShell as Administrator** and run:

```powershell
wsl --install -d Ubuntu
wsl --set-default-version 2
```

Reboot if prompted. After install finishes, launch **Ubuntu** from the Start menu and create a Linux username/password.

## 2) Update Ubuntu packages + install baseline tooling
In Ubuntu:

```bash
sudo apt update
sudo apt -y upgrade
sudo apt -y install build-essential curl git unzip ca-certificates
```

## 2.1) (Optional) Use the helper scripts in this repo
From Windows PowerShell:
```powershell
powershell -ExecutionPolicy Bypass -File .\\scripts\\setup-wsl2.ps1
```

Then in Ubuntu:
```bash
chmod +x scripts/setup-ubuntu.sh
./scripts/setup-ubuntu.sh
```

## 3) Install Node.js with NVM (recommended for dev/VPS sim)
In Ubuntu:

```bash
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.40.1/install.sh | bash
```

Then reload your shell:

```bash
source ~/.bashrc
```

Install an LTS Node (works well with Prisma native deps):

```bash
nvm install --lts
nvm use --lts
node -v
npm -v
```

## 4) Install PostgreSQL (VPS-like)
In Ubuntu:

```bash
sudo apt -y install postgresql postgresql-contrib
sudo service postgresql start
```

Set the `postgres` user password to match your `.env` (or update `.env` to match what you set here):

```bash
sudo -u postgres psql -c "ALTER USER postgres WITH PASSWORD 'COPHQ';"
sudo -u postgres createdb Consulting
```

Note: using a simple password is fine for a local sim, but change it for anything exposed externally.

## 5) Get the repo into Ubuntu (two good options)

### Option A (recommended): Work from the Windows folder via `/mnt/c`
In Ubuntu:

```bash
cd /mnt/c/Users/LENOVO/Desktop/node-js-app
```

Pros: you keep using your existing Windows editor + files.
Cons: file I/O can be slower than the Linux filesystem for some workloads.

### Option B: Clone into the Linux filesystem
In Ubuntu:

```bash
mkdir -p ~/repos
cd ~/repos
git clone <your-repo-url>
cd node-js-app
```

Pros: best Linux performance.
Cons: you’ll open/edit via WSL-aware tooling (VS Code Remote - WSL, etc).

## 6) Install dependencies + build
In Ubuntu, from the repo directory:

```bash
npm ci
npm run build
```

If you use Prisma migrations in your workflow:

```bash
npx prisma generate
```

## 7) Run once in the foreground (sanity check)
In Ubuntu:

```bash
npm start
```

If the server listens on a port, test it from Windows:
- WSL ports are reachable at `http://localhost:<port>` on Windows by default.

Stop with `Ctrl+C`.

## 8) Install PM2 and run the app as a “service”
In Ubuntu:

```bash
npm i -g pm2
```

Start the app (from the repo directory):

```bash
pm2 start npm --name js-app -- start
pm2 logs js-app
```

Persist PM2 process list:

```bash
pm2 save
```

### Autostart on WSL boot (two approaches)
WSL does not behave exactly like a full VPS by default. Pick one:

**Approach 1 (recommended): enable systemd for Ubuntu in WSL**
1) Create/edit `/etc/wsl.conf`:
```bash
sudo tee /etc/wsl.conf >/dev/null <<'EOF'
[boot]
systemd=true
EOF
```
2) From Windows PowerShell:
```powershell
wsl --shutdown
```
3) Re-open Ubuntu and confirm:
```bash
systemctl is-system-running
```
4) Set up PM2 startup:
```bash
pm2 startup systemd
```
Copy/paste the command PM2 prints (it includes your username and paths), then:
```bash
pm2 save
```

**Approach 2: use Windows Task Scheduler to start WSL + PM2**
If you don’t want systemd, create a scheduled task that runs at logon:
```powershell
wsl -d Ubuntu -- bash -lc "cd /mnt/c/Users/LENOVO/Desktop/node-js-app && pm2 resurrect"
```

## 9) (Optional) Nginx reverse proxy like a real VPS
If your app listens on `3000`, you can proxy `80 -> 3000`:

```bash
sudo apt -y install nginx
```

Create a site config:
```bash
sudo tee /etc/nginx/sites-available/js-app >/dev/null <<'EOF'
server {
  listen 80;
  server_name _;

  location / {
    proxy_pass http://127.0.0.1:3000;
    proxy_http_version 1.1;
    proxy_set_header Upgrade $http_upgrade;
    proxy_set_header Connection "upgrade";
    proxy_set_header Host $host;
    proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
    proxy_set_header X-Forwarded-Proto $scheme;
  }
}
EOF
sudo ln -sf /etc/nginx/sites-available/js-app /etc/nginx/sites-enabled/js-app
sudo nginx -t
sudo service nginx restart
```

Now browse from Windows: `http://localhost/` (port 80).

## 10) Useful PM2 commands
```bash
pm2 status
pm2 restart js-app
pm2 stop js-app
pm2 delete js-app
pm2 logs js-app
```

## 11) Notes specific to this repo
- `.env` contains `DATABASE_URL` pointing to `localhost:5432` (inside Ubuntu). That’s correct if PostgreSQL is running in Ubuntu.
- If you run PostgreSQL on Windows instead, `localhost` inside Ubuntu points to Ubuntu, not Windows; you’d need to point to the Windows host IP. For a VPS-like sim, run PostgreSQL in Ubuntu.
