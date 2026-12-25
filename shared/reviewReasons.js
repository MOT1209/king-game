// Why the review agent sent a game back or held it for a person.
// One table for the site (three languages) and for the MCP answers (English).
export const REVIEW_REASONS = {
  not_html: ['الملف ليس صفحة HTML كاملة.', 'Die Datei ist keine vollständige HTML-Seite.', 'The file is not a complete HTML page.'],
  too_big: ['حجم الملف أكبر من 4 ميغابايت.', 'Die Datei ist größer als 4 MB.', 'The file is larger than 4 MB.'],
  missing_files: ['اللعبة تطلب ملفات غير موجودة داخل ملف HTML. ضع الصور والأصوات والكود داخل الملف.', 'Das Spiel braucht Dateien, die nicht in der HTML-Datei sind. Füge Bilder, Töne und Code direkt ein.', 'The game loads files that are not inside the HTML. Put images, sounds and code inside the file.'],
  no_sdk: ['لا يوجد King SDK داخل اللعبة.', 'King SDK fehlt im Spiel.', 'King SDK is missing from the game.'],
  no_touch: ['لا يوجد تحكم باللمس أو النقر، فلا تعمل اللعبة على الهاتف.', 'Das Spiel reagiert nicht auf Tippen oder Klicken und läuft so nicht am Handy.', 'There is no touch or click control, so the game cannot be played on phones.'],
  no_viewport: ['ينقص وسم viewport، فتظهر اللعبة بحجم خاطئ على الهاتف.', 'Das viewport-Tag fehlt. Am Handy stimmt die Größe nicht.', 'The viewport tag is missing, so the game has the wrong size on phones.'],
  link_down: ['رابط اللعبة لا يفتح.', 'Der Link zum Spiel öffnet sich nicht.', 'The game link does not open.'],
  link_blocked: ['استضافة اللعبة تمنع عرضها داخل موقع آخر (X-Frame-Options أو frame-ancestors).', 'Der Server des Spiels verbietet die Anzeige auf anderen Seiten (X-Frame-Options oder frame-ancestors).', 'The game’s host does not allow it to be shown inside another site (X-Frame-Options or frame-ancestors).'],
  file_lost: ['لم نجد ملف اللعبة. ارفعه من جديد.', 'Die Spieldatei wurde nicht gefunden. Lade sie noch einmal hoch.', 'The game file was not found. Upload it again.'],
  password: ['اللعبة تطلب كلمة سر.', 'Das Spiel fragt nach einem Passwort.', 'The game asks for a password.'],
  card: ['اللعبة تطلب بيانات بطاقة دفع.', 'Das Spiel fragt nach Kartendaten.', 'The game asks for payment card details.'],
  wallet: ['اللعبة تتصل بمحفظة عملات رقمية.', 'Das Spiel greift auf eine Krypto-Wallet zu.', 'The game connects to a crypto wallet.'],
  miner: ['في اللعبة كود تعدين عملات رقمية.', 'Das Spiel enthält Code zum Krypto-Mining.', 'The game contains crypto-mining code.'],
  webhook: ['اللعبة ترسل بيانات إلى Discord أو Telegram.', 'Das Spiel sendet Daten an Discord oder Telegram.', 'The game sends data to Discord or Telegram.'],
  obfuscated: ['كود اللعبة مخفي عمدًا ولا يمكن فحصه.', 'Der Code ist absichtlich versteckt und kann nicht geprüft werden.', 'The code is deliberately hidden and cannot be checked.'],
  ext_script: ['اللعبة تحمّل كودًا من موقع غير معروف.', 'Das Spiel lädt Code von einer unbekannten Seite.', 'The game loads code from an unknown site.'],
  ext_frame: ['اللعبة تعرض موقعًا آخر داخلها.', 'Das Spiel zeigt eine andere Webseite an.', 'The game shows another website inside it.'],
  ext_form: ['اللعبة ترسل نموذجًا إلى موقع آخر.', 'Das Spiel sendet ein Formular an eine andere Seite.', 'The game sends a form to another site.'],
  ads: ['في اللعبة إعلانات من شبكة خارجية.', 'Das Spiel enthält Werbung aus einem fremden Netzwerk.', 'The game contains ads from an outside network.'],
  redirect: ['اللعبة تنقل اللاعب إلى صفحة أخرى.', 'Das Spiel leitet Spieler auf eine andere Seite weiter.', 'The game sends players to another page.'],
  words: ['في الاسم أو الوصف كلمات غير مناسبة للموقع.', 'Name oder Beschreibung enthalten unpassende Wörter.', 'The name or description has words that do not fit the site.'],
  limit: ['نشر هذا الحساب ألعابًا كثيرة خلال يوم واحد.', 'Dieses Konto hat an einem Tag sehr viele Spiele veröffentlicht.', 'This account published many games within one day.'],
  manual: ['قرر الفريق سابقًا بشأن هذه اللعبة، فيراجعها شخص مرة أخرى.', 'Das Team hat über dieses Spiel schon entschieden. Darum prüft es wieder eine Person.', 'The team already decided on this game, so a person checks it again.'],
  suspended: ['الحساب موقوف.', 'Das Konto ist gesperrt.', 'The account is suspended.'],
}

const COLUMN = { ar: 0, de: 1, en: 2 }

/** The note under a game: a person's note wins, else the agent's reasons. */
export function reviewText(row, lang = 'en') {
  if (row?.reviewNote) return row.reviewNote
  const reasons = Array.isArray(row?.agent?.reasons) ? row.agent.reasons : []
  return reasons.map((r) => REVIEW_REASONS[r]?.[COLUMN[lang] ?? 2]).filter(Boolean).join(' ')
}
