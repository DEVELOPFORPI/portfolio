**English** · [한국어](README.ko.md)

# Portfolio

**Website: [developforpi.github.io/portfolio](https://developforpi.github.io/portfolio/)** — the same projects with screenshots.

Full-stack web apps I have built and run. My first app, BLIND Lounge, won 1st place overall at Pi Hackathon 2025.
Four of them are for the [Pi Network](https://minepi.com) ecosystem: they run in Pi Browser, sign users in with their Pi account, and are live on Pi mainnet.
Cameo is a team project on Solana.

The source code of the Pi apps is private, so their sections describe what each app does and how it is built. Cameo's code is public.

| Project | What it is | Live |
|---|---|---|
| [BLIND Lounge](#blind-lounge) | Social app with lounges, posts and real-time chat | [blindlounge.com](https://blindlounge.com) |
| [MarketPiePie](#marketpiepie) | Second-hand marketplace for Pi users | [marketpiepie.com](https://marketpiepie.com) |
| [PiPeek](#pipeek) | Block explorer for the Pi blockchain | [pipeek.com](https://pipeek.com) |
| [LoungeMap](#loungemap) | World map of lounges and local businesses | [loungemap.world](https://loungemap.world) |
| [Cameo](#cameo) | Shared drawing canvas whose artworks become Solana NFTs | [cameoprint.com](https://cameoprint.com) |

---

## BLIND Lounge

A mobile social app where people join lounges, write posts, and meet others through random-match and real-time chat.

36,000+ Pi accounts have signed in. In September–October 2026 it had about 1,800 signed-in users a day, peaking at 2,100.

**Features**
- Lounges with posts, comments, stories, and member approval by the lounge owner
- Real-time chat, friend messages, and a live space for everyone online
- Posts, stories, notices and comments translated automatically into 24 languages
- Credits bought with Pi payments
- Admin panel for users, reports, notices, guides and translation status

**How it works**
- After Pi sign-in, the server checks the user with Pi and issues its own session token. Every request and chat connection is tied to that user.
- Credits are added only after the server confirms the Pi payment.
- A background job translates new content with Gemini. Failed languages are retried with growing delays and are never filled in with the original text.
- Uploaded images and videos are processed on the server.

**Stack:** Next.js 15, React 19, TypeScript, Tailwind CSS 4, Tiptap, Socket.IO · Node.js, Express, MongoDB · Sentry · Vercel, Docker, GitHub Actions

---

## MarketPiePie

A marketplace where Pi users buy and sell second-hand goods with each other.

**Features**
- List items with photos, chat with the seller, and make offers
- Arrange a meetup or shipping, follow each trade step by step, confirm receipt, and leave a review
- Open a dispute when a trade goes wrong; disputes are handled from the admin panel
- Item location set by GPS verification and kept on the account for 30 days; the home screen shows items from your own country first
- Optional identity verification and profile badges, paid in Pi
- Community board, notices and notifications in 24 languages

**How it works**
- Chat and notifications are real-time over Socket.IO.
- Photos are uploaded to Cloudflare R2 through the server instead of being stored in the database.

**Stack:** React 18, TypeScript, Vite, Tailwind CSS, React Router, Socket.IO · Node.js, Express, MySQL · Cloudflare R2 · Vercel, Docker, GitHub Actions

---

## PiPeek

A block explorer for the Pi blockchain, covering Mainnet, Testnet1 and Testnet2.

About 300 visitors a day from 116 countries, bots excluded (measured since October 22, 2026).

**Features**
- Blocks, transactions, payments and accounts, each network under its own address
- Latest blocks and payments refresh about every 10 seconds
- Top 10,000 wallets, and the rank of any address
- Pi price, wallet distribution, the day's largest transfers and migrations, and PI staked with exchanges and services
- Tokens and launchpad pages
- Pi sign-in, community posts, wallet ratings and saved wallets
- Badges paid in Pi, granted only after the payment is found on the blockchain
- 10 interface languages

**How it works**
- The backend reads the public Pi Horizon API and indexes wallets into its own database, catching up from saved checkpoints after a restart.
- Each network is kept separate: if one network is down, the app never shows another network's data instead.
- Every outside call has a time limit, stalled background jobs restart themselves, and pages show "as of" times when data is delayed.

**Stack:** Next.js 16, React 19, TypeScript, WebGPU · Node.js, SQLite · Pi Horizon API

---

## LoungeMap

A world map where anyone can find lounges and local businesses, and owners pay in Pi to be easier to find.

**Features**
- World map with country borders and names in the selected language
- Search by region, place name or category
- Place pages with photos, opening hours, amenities and reviews; save places into folders
- Owners register places and buy a yearly badge in Pi to list more places and show them from further out on the map
- Admin panel with two-factor login, an action log, and errors reported from users' screens
- 24 interface languages, including Arabic and Urdu (right-to-left)

**How it works**
- The server checks every Pi sign-in with Pi instead of trusting the browser.
- Badge payments are approved and completed on the server, which checks who paid, how much, and for which badge. Unfinished payments are finished on the next sign-in.
- The map is drawn from vector map files with Leaflet.
- Tests run on every push, and both databases are backed up every day.

**Stack:** React 19, TypeScript, Vite, Leaflet, Protomaps · Node.js, Express 5, MongoDB · Cloudflare R2 · Vercel, Docker, GitHub Actions

---

## Cameo

A shared canvas where every wallet can leave one stroke, forever. Anyone can also open a drawing season; when it ends, the artwork is minted as NFTs on Solana for the people who drew it.

Built with one other developer. Code: [frontend](https://github.com/crypto-worlds-fair-cameo/cameo-frontend) · [backend](https://github.com/crypto-worlds-fair-cameo/cameo-backend)

**Features**
- Main canvas drawn by everyone in real time, with zoom, a minimap and a practice mode
- Snapshot history of the main canvas
- Seasons with their own canvas, capacity, entry rules and entry fee
- Season artwork minted as NFTs, which participants then claim
- Sign-in with Phantom, Solflare or Backpack wallets
- Profiles with photo, balance and transaction history

**What I built**
- Season NFT minting, front to back: the creator chooses how many to mint and pays the file storage cost; the wallet signs first and the server signs after; the preparation steps were cut from three transactions to one, and remaining NFTs are approved in batches
- Minting screen: progress steps, a clear reason when a signature fails, blocking a mint when the wallet lacks SOL, and keeping the user from leaving mid-mint
- Paid and unlimited seasons with entry rules, an NFT holder list, and profile balance and transaction history (API and screens)
- Profile page, profile photo upload, and the account menu
- Main canvas zoom and minimap, the snapshot history page, and small preview images to speed up the history and home pages
- Solflare and Backpack wallet support
- CI on GitHub Actions, automatic deploys to the production server, and the Vercel setup

**Stack:** React 19, TypeScript, Vite, Tailwind CSS 4, Radix UI, TanStack Query, Zustand, i18next, Socket.IO · NestJS, PostgreSQL, Socket.IO · Solana Wallet Standard, Metaplex Core, Arweave · Vercel, GitHub Actions

---

## Shared across the Pi apps

- **Pi sign-in and payments** checked on the server, never trusted from the browser
- **Testnet first:** each app has a separate test deployment, so changes are checked on Pi testnet before they reach mainnet
- **Many languages**, including right-to-left scripts
- **Admin panels** for running the service, not only building it
