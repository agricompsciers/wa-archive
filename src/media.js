import { downloadMediaMessage } from '@whiskeysockets/baileys';

export async function saveMedia(sock, msg, type) {
  // 1. size check: content[type].fileLength (may be a Long or string, wrap in Number()). Skip if over MAX_MB
  // 2. const buf = await downloadMediaMessage(msg, 'buffer', {}, { reuploadRequest: sock.updateMediaMessage })
  //    pass the ORIGINAL msg here. Check the Media docs page for the logger option
  // 3. write to data/media/YYYY-MM/<msg.key.id>.<ext> (ext from mime, keep fileName for documents)
  // 4. insertItem({ id, group_jid, sender, sender_name, kind, caption, file_name, mime, file_path, created_at })
}