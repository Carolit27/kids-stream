# KidsStream

KidsStream is a streaming service for kids, built with Next.js, React, TypeScript and Tailwind CSS. The plan is to host it on AWS (EC2 instances).

This README is the project log. It covers how the app is set up, what it does, how it's built and deployed, and the problems hit along the way with how each was fixed.

---

## Contents

1. [Tech stack](#tech-stack)
2. [Features](#features)
3. [Project structure](#project-structure)
4. [Local setup](#local-setup)
5. [Configuration](#configuration)
6. [Build and publish log](#build-and-publish-log)
7. [Deploying to AWS EC2](#deploying-to-aws-ec2)
8. [Issues encountered](#issues-encountered)
9. [Roadmap](#roadmap)

---

## Tech stack

| Layer | Choice | Version |
|---|---|---|
| Framework | Next.js (App Router, Turbopack) | 16.4.6 |
| UI | React | 19.3.0 |
| Language | TypeScript | 5.x |
| Styling | Tailwind CSS | 4.3.3 |
| Linting | ESLint (`eslint-config-next`) | 9.x |
| Runtime | Node.js LTS | 26.13.1 |
| Package manager | npm | 11.20.0 |
| Hosting (planned) | AWS EC2 | n/a |

## Features

**Built so far:**
- **Browse page** (`/`) with a sticky header, a featured "hero" show, and side-scrolling rows of shows.
- **Rows by age group:** Ages 2-4, 5-7 and 8-12.
- **Rows by category:** Learning and Adventure.
<<<<<<< HEAD
- **Row arrows:** big left/right buttons page through a row (on screens wider than a phone; phones swipe). Cards snap into place. Each row has a "See all" link.
- **Show cards** link to the show's page. They grow and get a highlight ring on hover or keyboard focus. Each one shows the category and episode count.
- **Show pages** (`/show/[id]`): banner with age group, category and episode count, a Play button (disabled until video exists), "+ My List", and a "More like this" row.
- **Age group pages** (`/age/2-4`, `/age/5-7`, `/age/8-12`) and **category pages** (`/category/learning`, etc.) show every matching show in a grid. The header links to the age pages.
- **My List** (`/my-list`): kids can save shows. The list is kept in the browser (localStorage) under a per-profile key, so each child can get their own list once profiles exist.
- **Friendly 404 page** for shows or pages that don't exist.
- **Security headers** on every page, set in `next.config.ts`: a Content Security Policy (only this site's own scripts, styles, fonts and images may load, and no other site can frame it), plus `X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy` (camera, microphone, location, payments off) and `Cross-Origin-Opener-Policy`. The `X-Powered-By: Next.js` header is turned off.
- **Catalog layer:** every page reads shows through `src/lib/catalog.ts`, so the placeholder data can be swapped for a database or API by changing that one file.
- **Placeholder catalog** in `src/data/shows.ts`. Each show's poster is an emoji on a gradient, so the app has no image files yet.
- **Kid-friendly look:** dark indigo background, bright colors, and the rounded Nunito font.

**Not built yet:** video playback, profiles, sign-in, parental controls, search. See the [Roadmap](#roadmap).
=======
- **Show cards** grow and get a highlight ring on hover. Each one shows the category and episode count.
- **Placeholder catalog** in `src/data/shows.ts`. Each show's poster is an emoji on a gradient, so the app has no image files yet.
- **Kid-friendly look:** dark indigo background, bright colors, and the rounded Nunito font.

**Not built yet:** video playback, profiles, sign-in, parental controls. See the [Roadmap](#roadmap).
>>>>>>> f641048c02438f59017f875af74acca55158ab97

## Project structure

```
kids-stream/
├── src/
│   ├── app/
<<<<<<< HEAD
│   │   ├── layout.tsx            # Root layout: font, header, page metadata
│   │   ├── page.tsx              # Home/browse page
│   │   ├── not-found.tsx         # Friendly 404 page
│   │   ├── show/[id]/page.tsx    # Show detail page
│   │   ├── age/[group]/page.tsx  # All shows for one age group
│   │   ├── category/[slug]/page.tsx  # All shows in one category
│   │   ├── my-list/
│   │   │   ├── page.tsx          # My List page
│   │   │   └── MyListContent.tsx # Reads the saved list in the browser
│   │   └── globals.css           # Tailwind import + global theme
│   ├── components/
│   │   ├── Header.tsx            # Logo, nav links, profile avatar
│   │   ├── Hero.tsx              # Big show banner (home + show pages)
│   │   ├── ShowRow.tsx           # Side-scrolling row with arrow buttons
│   │   ├── ShowGrid.tsx          # Grid of shows (age, category, My List pages)
│   │   ├── ShowCard.tsx          # Single show tile, links to its page
│   │   └── MyListButton.tsx      # "+ My List" / "✓ In My List" toggle
│   ├── lib/
│   │   ├── catalog.ts            # All show lookups go through here
│   │   └── my-list.ts            # useMyList() hook (localStorage, per profile)
│   └── data/
│       └── shows.ts              # Show type + placeholder catalog
=======
│   │   ├── layout.tsx      # Root layout: font, page metadata
│   │   ├── page.tsx        # Home/browse page
│   │   └── globals.css     # Tailwind import + global theme
│   ├── components/
│   │   ├── Header.tsx      # Logo, age-group nav, profile avatar
│   │   ├── Hero.tsx        # Featured show banner
│   │   ├── ShowRow.tsx     # Titled side-scrolling row of shows
│   │   └── ShowCard.tsx    # Single show tile
│   └── data/
│       └── shows.ts        # Show type + placeholder catalog
>>>>>>> f641048c02438f59017f875af74acca55158ab97
├── public/                 # Static assets
├── next.config.ts
├── tsconfig.json
└── package.json
```

## Local setup

**Requirements:** Node.js 20 or newer (built with 26.13.1 LTS), npm and Git.

```bash
git clone https://github.com/Carolit27/kids-stream.git
cd kids-stream
npm install
npm run dev        # http://localhost:3000
```

| Script | What it does |
|---|---|
| `npm run dev` | Starts the dev server with hot reload |
| `npm run build` | Builds the production version |
| `npm start` | Serves the production build (after `build`) |
| `npm run lint` | Runs ESLint |

## Configuration

The project was created with:

```bash
npx create-next-app@latest kids-stream --ts --tailwind --eslint --app --src-dir \
  --import-alias "@/*" --use-npm --turbopack --yes
```

| Setting | Value | Where |
|---|---|---|
| Source folder | `src/` | project layout |
| Import alias | `@/*` → `src/*` | `tsconfig.json` |
| Router | App Router (`src/app`) | Next.js |
| Bundler | Turbopack | `next dev` / `next build` |
| Font | Nunito via `next/font/google` (CSS variable `--font-nunito`) | `src/app/layout.tsx` |
| Theme | Background `#1e1b4b`, white text, `--font-sans` mapped to Nunito | `src/app/globals.css` |
| Page title | "KidsStream" | `metadata` in `layout.tsx` |

**Environment variables:** none needed yet. When the app gets an API, database or AWS keys, put them in `.env.local`, which Git ignores, and list the variable names here.

**Next.js telemetry:** Next.js collects anonymous usage data by default. To turn it off, run `npx next telemetry disable`.

## Build and publish log

Steps taken to create and publish the project, in order.

| # | Step | Command / action | Result |
|---|---|---|---|
| 1 | Confirm Git is installed | `git --version` | 2.45.1 |
| 2 | Install GitHub CLI | `winget install --id GitHub.cli` | Already installed (2.106.0). See [Issue 1](#1-gh-not-recognized-after-install) |
| 3 | Log in to GitHub | `gh auth login --hostname github.com --git-protocol https --web` | Logged in as **Carolit27** through the browser device code |
| 4 | Set the Git commit identity | `git config --global user.name "carolit_dev"` and `user.email` set to the GitHub no-reply address | Commits count toward the GitHub profile without showing a personal email |
| 5 | Install Node.js | `winget install --id OpenJS.NodeJS.LTS` | Node 26.13.1, npm 11.20.0. See [Issue 2](#2-node--npm-not-installed) |
| 6 | Create the app | `create-next-app` command in [Configuration](#configuration) | Project created and Git repo initialized |
| 7 | Build the browse page UI | Wrote the components and data files listed above | Done |
| 8 | Lint and build | `npm run lint` and `npm run build` | Both pass. `/` is generated as a static page |
| 9 | Create the GitHub repo and push | `gh repo create kids-stream --public --source . --push` | Published at https://github.com/Carolit27/kids-stream |

## Deploying to AWS EC2

> **Status: planned.** No AWS resources have been created yet. These are the intended steps; update this section as the deployment happens.

### 1. Launch the instance
- **AMI:** Ubuntu Server 24.04 LTS
- **Instance type:** `t3.small` (2 GB RAM). A `t3.micro` can run out of memory during `npm run build`.
- **Key pair:** create one or pick an existing one, and download the `.pem` file
- **Security group (inbound rules):**

  | Port | Source | Purpose |
  |---|---|---|
  | 22 (SSH) | My IP only | Admin access |
  | 80 (HTTP) | 0.0.0.0/0 | Web traffic |
  | 443 (HTTPS) | 0.0.0.0/0 | Web traffic (TLS) |

- **Elastic IP:** attach one so the public address doesn't change when the instance restarts.

### 2. Install Node.js, Git, PM2 and Nginx
```bash
ssh -i my-key.pem ubuntu@<elastic-ip>
sudo apt update && sudo apt upgrade -y
curl -fsSL https://deb.nodesource.com/setup_lts.x | sudo -E bash -
sudo apt install -y nodejs git nginx
sudo npm install -g pm2
```

<<<<<<< HEAD
Lock the server down:
```bash
# Firewall: only SSH and web traffic in (the security group does this too; this is a second layer)
sudo ufw allow OpenSSH && sudo ufw allow 'Nginx Full' && sudo ufw --force enable
# Install security updates automatically
sudo apt install -y unattended-upgrades && sudo dpkg-reconfigure -f noninteractive unattended-upgrades
# SSH must be key-only. This should print "passwordauthentication no"
sudo sshd -T | grep passwordauthentication
```
- Never put AWS access keys on the server. If the app needs AWS (e.g. S3 later), attach an **IAM role** to the instance instead.
- Keep secrets in **AWS SSM Parameter Store** or a `.env` file on the server only. `.env*` files are git-ignored.

=======
>>>>>>> f641048c02438f59017f875af74acca55158ab97
### 3. Get the app and build it
```bash
git clone https://github.com/Carolit27/kids-stream.git
cd kids-stream
npm ci
npm run build
<<<<<<< HEAD
# Listen on 127.0.0.1 only, so port 3000 can't be reached from the internet. Nginx is the only way in.
pm2 start npm --name kids-stream -- start -- -H 127.0.0.1
=======
pm2 start npm --name kids-stream -- start   # serves on port 3000
>>>>>>> f641048c02438f59017f875af74acca55158ab97
pm2 save && pm2 startup                     # restart the app on reboot
```

### 4. Put Nginx in front of the app (reverse proxy)
`/etc/nginx/sites-available/kids-stream`:
```nginx
server {
    listen 80;
    server_name _;   # replace with your domain when you have one
<<<<<<< HEAD
    server_tokens off;   # don't reveal the Nginx version

    location / {
        proxy_pass http://127.0.0.1:3000;
=======

    location / {
        proxy_pass http://localhost:3000;
>>>>>>> f641048c02438f59017f875af74acca55158ab97
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```
```bash
sudo ln -s /etc/nginx/sites-available/kids-stream /etc/nginx/sites-enabled/
sudo rm /etc/nginx/sites-enabled/default
sudo nginx -t && sudo systemctl reload nginx
```

### 5. HTTPS (once a domain points at the Elastic IP)
```bash
sudo apt install -y certbot python3-certbot-nginx
sudo certbot --nginx -d yourdomain.com
```
<<<<<<< HEAD
Certbot adds a `listen 443 ssl` server block and redirects HTTP to HTTPS. Once HTTPS works, add **HSTS** to that 443 block so browsers always use HTTPS for the site, then reload Nginx:
```nginx
add_header Strict-Transport-Security "max-age=31536000" always;
```
Don't add HSTS before HTTPS works. Browsers remember it, and the site would be unreachable over plain HTTP.

When posters or videos are served from CloudFront, add its domain to `img-src` and `media-src` in the Content Security Policy in `next.config.ts`, or the browser will block them.
=======
>>>>>>> f641048c02438f59017f875af74acca55158ab97

### 6. Deploying updates
```bash
cd ~/kids-stream && git pull && npm ci && npm run build && pm2 restart kids-stream
```

### Video hosting (future)
Don't store video files on the EC2 instance. Put them in **Amazon S3** and serve them through **CloudFront**. For adaptive streaming (HLS), convert them with **AWS Elemental MediaConvert**. The EC2 instance then only serves the web app.

## Issues encountered

### 1. `gh` not recognized after install
- **Symptom:** `gh : The term 'gh' is not recognized...` in PowerShell, but `winget install GitHub.cli` said it was already installed.
- **Cause:** The open terminal was started before GitHub CLI was installed, so it still had the old PATH.
- **Fix:** Called it by its full path, `& "C:\Program Files\GitHub CLI\gh.exe"`. Restarting VS Code or the terminal also fixes it for good.

### 2. Node / npm not installed
- **Symptom:** `node` and `npm` were not recognized commands.
- **Fix:** `winget install --id OpenJS.NodeJS.LTS`. It asks for administrator rights. As with Issue 1, the open terminal didn't pick up the new PATH, so it was added for that session with `$env:Path = "C:\Program Files\nodejs;" + $env:Path`. Restarting VS Code fixes it for good.

### 3. Primary email is private on GitHub
- **Symptom:** `gh api user` returned no email, so there was no obvious address for commits.
- **Fix:** Used the GitHub no-reply address (`<id>+Carolit27@users.noreply.github.com`). Commits still count on the profile and the real email stays private.

### 4. Warnings during setup (no action needed)
- `npm warn deprecated eslint@9...`: comes from the version `create-next-app` installs. It's safe to ignore for now; upgrade it when `eslint-config-next` supports a newer ESLint.
- `New major version of npm available`: optional. Upgrade with `npm install -g npm@latest`.
- Next.js telemetry notice: see [Configuration](#configuration) to turn it off.

<<<<<<< HEAD
### 5. Unknown show pages return status 200, not 404
- **Symptom:** `/show/does-not-exist` shows the friendly 404 page, but the HTTP status is 200.
- **Cause:** `cacheComponents` is on in `next.config.ts`, so pages are partially prerendered. The header is sent before the page learns the show doesn't exist, and the status can't change after that. This is documented Next.js behavior.
- **Effect:** none for users. Next.js adds `<meta name="robots" content="noindex">`, so search engines skip these pages. Completely unknown routes (e.g. `/abc`) still return a real 404.

## Roadmap

- [x] Show detail pages
- [ ] Video player
- [ ] A profile for each child, with filtering by age
- [ ] Parental controls (PIN, screen-time limits)
- [x] "My List" (saved in the browser for now)
- [ ] Continue watching
- [ ] Search (only within the approved catalog)
=======
## Roadmap

- [ ] Show detail pages and a video player
- [ ] A profile for each child, with filtering by age
- [ ] Parental controls (PIN, screen-time limits)
- [ ] "My List" and continue watching
>>>>>>> f641048c02438f59017f875af74acca55158ab97
- [ ] Backend and database for the catalog and user accounts
- [ ] Deploy to AWS EC2 (see [Deploying to AWS EC2](#deploying-to-aws-ec2))
- [ ] Video storage on S3 and delivery through CloudFront
