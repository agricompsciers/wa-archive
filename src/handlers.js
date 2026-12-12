import { getContentType, normalizeMessageContent } from '@whiskeysockets/baileys';

const GROUP = process.env.GROUP_JID;

export async function handleMessage(sock, msg) {
  if (msg.key.remoteJid !== GROUP) return;      // ignores DMs and other groups
  if (msg.key.fromMe || !msg.message) return;

  const content = normalizeMessageContent(msg.message); // unwraps ephemeral / view-once wrappers
  const type = getContentType(content);
  const text = content.conversation ?? content.extendedTextMessage?.text ?? '';

  if (text.startsWith('!')) return handleCommand(sock, msg, text);

  switch (type) {
    case 'imageMessage':
    case 'videoMessage':
    case 'documentMessage':
    case 'audioMessage':
      // TODO: saveMedia(sock, msg, type)
      // TODO: decide what to do with view-once media. Skipping it is the respectful default
      break;
    case 'contactMessage':        // content.contactMessage.vcard
    case 'contactsArrayMessage':  // content.contactsArrayMessage.contacts[]
      // TODO: insert row with contact_vcard, parse FN and TEL out of the vcard
      break;
    default:
      // TODO: if text contains a URL (write the regex), insert kind='link'
      // stickers fall through here on purpose: ignore them
  }
}

async function handleCommand(sock, msg, text) {
  const [cmd, ...rest] = text.slice(1).trim().split(/\s+/);
  const q = rest.join(' ');
  // TODO: !cari q    -> searchItems(q, 5)
  // TODO: !kontak q  -> kind='contact', LIKE on contact_vcard and sender_name
  // TODO: !list      -> latest 10
  // TODO: reply(): sendPresenceUpdate('composing', jid), wait 1.5 to 3 s, then sendMessage(jid, content, { quoted: msg })
}