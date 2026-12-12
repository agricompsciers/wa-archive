import makeWASocket, { useMultiFileAuthState, DisconnectReason, Browsers } from '@whiskeysockets/baileys';
import pino from 'pino';
import qrcode from 'qrcode-terminal';
import { handleMessage } from './handlers.js';

async function start() {
  const { state, saveCreds } = await useMultiFileAuthState('./auth');
  const sock = makeWASocket({
    auth: state,
    logger: pino({ level: 'silent' }),
    browser: Browsers.ubuntu('Archive Bot'),
  });

  sock.ev.on('creds.update', saveCreds);

  sock.ev.on('connection.update', ({ connection, lastDisconnect, qr }) => {
    if (qr) qrcode.generate(qr, { small: true }); // printQRInTerminal is deprecated, render it yourself
    if (connection === 'close') {
      const code = lastDisconnect?.error?.output?.statusCode;
      if (code === DisconnectReason.loggedOut) {
        // TODO: session is dead. Delete ./auth and rescan the QR
      } else {
        setTimeout(start, 3000); // TODO: backoff + cap retries
      }
    }
  });

  sock.ev.on('messages.upsert', async ({ messages, type }) => {
    if (type !== 'notify') return; // skip history sync and old messages
    for (const msg of messages) {
      try { await handleMessage(sock, msg); }
      catch (e) { console.error('handler failed', msg.key?.id, e); } // one bad message must not kill the rest
    }
  });
}

start();