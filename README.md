# WA Group Archive Bot

A small WhatsApp bot that quietly saves the photos, files, links and contact cards shared in our group, so anyone can find them again later, even after a phone reset, a new device, or lost chat history.

> **Status:** work in progress (skeleton stage). The features below describe the MVP target, not what is finished today.

## Why this exists

Our program shares schedules, contacts and documentation photos in WhatsApp, because that is where everyone already is. But when a phone is reset, replaced, or a backup fails, those items disappear and someone has to dig them up and send them again.

This bot keeps a copy outside anyone's phone and lets anybody search it from inside the chat. No extra app, no folder to open, no new habit to learn.

## Features (MVP)

- Auto-saves images, videos, documents, audio, links and contact cards from **one** allow-listed group
- Records who sent each item and when
- Search from the chat with plain commands (see below)
- Ignores stickers, private messages and every other group
- Nightly backup of the database and files (planned)

## How to use (for group members)

Tidak perlu install apa-apa. Cukup kirim di grup seperti biasa, bot yang menyimpan.

| Ketik di grup | Fungsi |
| --- | --- |
| `!cari <kata>` | Cari foto, file, link, atau kontak yang pernah dikirim |
| `!kontak <nama>` | Tampilkan nomor kontak yang tersimpan |
| `!list` | Lihat 10 item terakhir yang tersimpan |

Contoh: `!cari jadwal` atau `!kontak pak budi`

## How it works

```mermaid
flowchart LR
  A[Group message] --> B[Baileys listener]
  B --> C{Starts with !}
  C -- yes --> D[Search SQLite] --> E[Reply in group]
  C -- no --> F[Save file and metadata]
  F --> G[(SQLite + data/media)]
  D --> G
```

The bot connects to WhatsApp as a linked device, listens passively, and only replies when someone uses a command. Files are downloaded the moment they arrive (WhatsApp media links expire) and stored on the server running the bot.

## Tech stack

| Part | Choice |
| --- | --- |
| Runtime | Node.js 20.6 or newer |
| WhatsApp connection | [Baileys](https://github.com/WhiskeySockets/Baileys) (`@whiskeysockets/baileys`) |
| Database | SQLite via `better-sqlite3` |
| File storage | Local disk (`data/media/`) |
| Process manager | PM2 |

## Requirements

- Node.js 20.6+ and npm
- A **separate WhatsApp number** for the bot (not anyone's personal number)
- A place to keep it running: an always-on computer or a small VPS

## Getting started

```bash
git clone https://github.com/YOUR-USERNAME/YOUR-REPO.git
cd YOUR-REPO
npm install
```

Create a `.env` file in the project root:

```text
GROUP_JID=
MAX_MB=20
```

- `GROUP_JID`: the ID of the group to archive (ends in `@g.us`)
- `MAX_MB`: files larger than this are skipped

Then start the bot:

```bash
npm start
```

On the first run a QR code appears in the terminal. On the bot's phone, open WhatsApp, go to **Linked devices**, choose **Link a device**, and scan it. The session is stored in `auth/` so the QR is only needed once.

## Project structure

```text
src/
  index.js      connection and event wiring
  handlers.js   message routing: save or command
  media.js      download and write files to disk
  db.js         SQLite setup and queries
data/
  media/        saved files, grouped by month
  archive.db    SQLite database
auth/           WhatsApp session (never commit this)
```

`auth/`, `data/`, `.env` and `node_modules/` are listed in `.gitignore`.

## Running in production

```bash
npm i -g pm2
pm2 start src/index.js --name wa-archive --node-args='--env-file=.env'
pm2 save
pm2 startup
```

Back up `data/` regularly (for example a nightly job that copies it to cloud storage).

## Privacy and consent

The bot stores **everything** of the supported types that is sent to the group, including photos and contact details. Every member should know the bot is there and what it saves. Anyone can ask for their items to be removed.

Do not use this in a group where members have not agreed to it.

## Limitations and disclaimer

- Baileys is an unofficial library. This project is not affiliated with or endorsed by WhatsApp or Meta, and using unofficial clients may breach their terms. The bot's number could be restricted or banned, which is why it should never be a personal number.
- The bot only sees messages while it is running. Downtime means missed messages.
- Anything sent before the bot joined the group is not archived.

## Roadmap

- [ ] Connect and log group messages
- [ ] Save media, links and contact cards
- [ ] `!cari`, `!kontak` and `!list`
- [ ] Deploy with PM2 and nightly backup
- [ ] Better search (SQLite FTS5)
- [ ] OCR for screenshots and text extraction from PDFs
- [ ] Admin command to delete items

## License

To be decided.
