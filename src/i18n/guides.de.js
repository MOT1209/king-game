/** German game guides. Same structure as src/i18n/guides.js (ar): keep them in step. */
export const GUIDES_DE = {
  moto: {
    title: 'Bike Racing 3D: Steuerung, Punkte und Tipps',
    description: 'Anleitung für Bike Racing 3D auf King Game: Steuerung am PC und Handy, Punkte und Combo, die fünf Welten und Tipps für längere Fahrten. Kostenlos im Browser.',
    lead: 'Ein Motorrad, ein Fahrer mit Krone und eine Straße ohne Ende. Du startest nachts zwischen Bergen und Bäumen. Du springst über Gruben, weichst Barrieren aus und landest nach jedem Salto gerade. Beim ersten Unfall ist die Runde vorbei. Wie weit kommst du?',
    sections: [
      { h: 'So wird gespielt', blocks: [
        { p: 'Das Motorrad fährt von selbst, mit Gas wird es schneller. Die ersten 90 Meter sind frei, damit du das Lenken üben kannst. Danach kommen Gruben, Mauern und Barrieren. Je weiter du fährst, desto schneller wird es und desto breiter werden die Gruben.' },
        { img: '/guides/moto-ride.webp', alt: 'Rotes Motorrad fährt nachts durch einen goldenen Bogen auf einer leuchtenden Straße', cap: 'Am Start ist die Straße frei, die Münzen liegen in der Mitte.' },
        { p: 'Für jedes Hindernis gibt es eine klare Lösung:' },
        { ul: [
          'Grube: Spring beim orangen Streifen. Wer viel zu früh springt, landet in der Grube.',
          'Violette Mauer: Sie sperrt die ganze Straße. Spring darüber.',
          'Barriere: Sie sperrt nur eine Seite. Lenke auf die freie Seite, die Münzen zeigen dir den Weg.',
          'Bewegliche Barriere: Sie kommt später und gleitet hin und her. Beobachte sie, bevor du eine Seite wählst.',
        ] },
        { img: '/guides/moto-barrier.webp', alt: 'Rot-weiße Barriere auf einer Straßenseite und ein Hinweis zum Ausweichen', cap: 'Am Anfang zeigt dir das Spiel die sichere Seite.' },
      ] },
      { h: 'Steuerung', blocks: [
        { table: [
          ['Aktion', 'PC', 'Handy'],
          ['Gas', '↑ oder W', 'Gas-Taste rechts'],
          ['Bremse', '↓ oder S', 'Brems-Taste links'],
          ['Lenken', '← und →', 'Zwei Tasten links'],
          ['Springen', 'Leertaste', 'Sprung-Taste oder nach oben wischen'],
          ['Flip oder Wheelie', 'Shift', 'Flip-Taste rechts'],
          ['Pause', 'P oder Esc', 'Pause-Taste oben'],
        ] },
        { p: 'In den Einstellungen kannst du die Seiten der Tasten tauschen, ihre Größe ändern oder durch Neigen des Handys lenken. Für den Anfang hilft „Auto-Gas“: Das Motorrad beschleunigt allein, du musst nur springen und lenken.' },
      ] },
      { h: 'So bekommst du Punkte', blocks: [
        { table: [
          ['Aktion', 'Punkte'],
          ['Je 10 Meter', '1'],
          ['Münze', '5'],
          ['Knapp an einem Hindernis vorbei', '15'],
          ['Wheelie (Vorderrad oben)', '12 pro Sekunde'],
          ['Ganzer Rückwärtssalto', '50'],
          ['Ganzer Vorwärtssalto', '70'],
        ] },
        { p: 'Für hohe Ergebnisse brauchst du die Combo. Jeder Salto und jedes knappe Vorbeifahren erhöht den Faktor um eins, bis ×8. Er gilt für alle Punkte außer der Strecke. Ein Vorwärtssalto bringt bei ×8 also 560 statt 70 Punkte. Nach fünf Sekunden ohne neue Aktion fällt die Combo zurück auf ×1.' },
      ] },
      { h: 'Fünf Welten', blocks: [
        { p: 'Alle 1000 Meter wechselt die Welt. In drei Welten fährt sich das Motorrad auch anders:' },
        { ul: [
          'Königliche Nacht: der Start, ohne Überraschungen.',
          'Goldene Wüste: Seitenwind drückt dich zum Rand. Lenke dagegen.',
          'Neonstadt: normales Fahren, aber schon mit hohem Tempo.',
          'Eistal: Die Straße ist glatt und das Motorrad reagiert spät. Lenke früher.',
          'Weltraumstraße: Hier ist die Schwerkraft kleiner. Sprünge werden länger und Saltos leichter.',
        ] },
      ] },
      { h: 'Extras und Garage', blocks: [
        { p: 'Auf der Straße gibt es drei Extras: Der Schild rettet dich vor einem Unfall, der Magnet zieht acht Sekunden lang Münzen an, und die Zeitlupe bremst das Spiel für vier Sekunden. Dazu kommen Boost-Pfeile auf dem Boden, die dich gut eine Sekunde lang stark beschleunigen.' },
        { p: 'Mit den Münzen kaufst du in der Garage neue Farben für Motorrad, Anzug und Krone. Außerdem gibt es drei Upgrades mit je drei Stufen: Motor für mehr Tempo, Federung für höhere Sprünge und Nitro für einen längeren Boost. Jeden Tag warten drei neue Missionen mit Münzen.' },
        { img: '/guides/moto-menu.webp', alt: 'Hauptmenü von Bike Racing 3D mit Spielen, Tagesstrecke, Garage und Missionen', cap: 'Das Hauptmenü: endlose Strecke, Tagesstrecke, Garage und Missionen.' },
      ] },
      { h: 'Die Tagesstrecke', blocks: [
        { p: 'Im endlosen Modus ist die Straße jedes Mal anders. Die Tagesstrecke ist für alle Spieler gleich und wechselt um Mitternacht (UTC). Upgrades wirken hier nicht, nur dein Können zählt. Deine beste Runde fährt als Geist mit. So siehst du, wo du langsamer bist als vorher.' },
      ] },
      { h: 'Tipps für mehr Punkte', blocks: [
        { ul: [
          'Lass die Flip-Taste kurz vor dem Boden los. Das Motorrad richtet sich in der Luft selbst auf.',
          'Mach nicht bei jedem Sprung einen Salto. Über schmale Gruben ist die Zeit zu kurz.',
          'Geht die Combo gleich zu Ende und die Straße ist flach? Dann mach einen Wheelie, er hält sie am Leben.',
          'Fahre knapp an Barrieren vorbei. Das bringt 15 Punkte und einen höheren Faktor.',
          'Fällst du oft in Gruben, kaufe zuerst die Federung. Kommst du schon weit, nimm den Motor.',
        ] },
      ] },
    ],
    faqTitle: 'Häufige Fragen',
    faq: [
      ['Ist das Spiel kostenlos?', 'Ja. Es läuft direkt im Browser, ohne Download. Münzen bekommst du durch Spielen.'],
      ['Brauche ich ein Konto?', 'Nein, du kannst sofort spielen. Ohne Konto bleiben deine Ergebnisse auf deinem Gerät, mit Anmeldung gehören sie zu deinem Konto.'],
      ['Das Spiel ruckelt auf meinem Handy. Was hilft?', 'Stelle in den Einstellungen die Grafik auf „Schnell“. Dann gibt es weniger Dekoration und das Spiel läuft flüssiger.'],
      ['Warum stürze ich nach dem Salto?', 'Das Motorrad war beim Landen zu schräg. Beginne den Salto früh und lass die Taste vor der Landung los.'],
    ],
  },
  arena: {
    title: 'Königliche Arena 3D: Monster, Kampf und Upgrades',
    description: 'Anleitung für die Königliche Arena 3D: sechs Monster, Schwert, Schild und Ausweichen, die besten Upgrades und die Tagesherausforderung. Kostenlos im Browser.',
    lead: 'Ein Ritter steht in einer runden Arena, die Ränge sind voll, und von allen Seiten kommen Monster. Verstecken kannst du dich nicht. Aber du hast ein Schwert, einen Schild und schnelle Füße. Nach je fünf besiegten Monstern beginnt eine schwerere Welle.',
    sections: [
      { h: 'So läuft eine Runde', blocks: [
        { p: 'Du startest mit 100 Lebenspunkten gegen wenige, langsame Monster. Ein normales Monster verletzt dich nur, wenn es dich berührt. Abstand ist also deine beste Waffe: Lass es kommen, schlag zu, bevor es dich erreicht, und geh wieder zurück. Mit jeder neuen Welle bekommst du 15 Lebenspunkte zurück.' },
        { img: '/guides/arena-fight.webp', alt: 'Der Ritter schlägt in der Arena nach bunten Monstern, das Publikum schaut zu', cap: 'Welle 4: Der helle Bogen zeigt, wie weit das Schwert reicht.' },
        { p: 'Das Schwert trifft einen breiten Bogen vor dir, keinen Kreis. Achte deshalb darauf, wohin du schaust. Ein Monster hinter dir triffst du nur, wenn es direkt an dir klebt.' },
      ] },
      { h: 'Steuerung', blocks: [
        { table: [
          ['Aktion', 'PC', 'Handy'],
          ['Bewegen', 'WASD oder Pfeiltasten', 'Stick erscheint unter deinem Finger'],
          ['Schlagen', 'Linke Maustaste', 'Große Taste'],
          ['Schild', 'Rechte Maustaste halten', 'Schild-Taste halten'],
          ['Ausweichen', 'Leertaste', 'Ausweich-Taste'],
          ['Spezialangriff', 'E', 'Spezial-Taste, wenn der Ring voll ist'],
          ['Pause', 'P', 'Pause-Taste'],
        ] },
        { p: 'Auf dem Handy zielt der Schlag von selbst auf das nächste Monster. In den Einstellungen kannst du das ausschalten.' },
      ] },
      { h: 'Deine Gegner', blocks: [
        { table: [
          ['Monster', 'Ab', 'Besonderheit', 'Punkte'],
          ['Normal, violett', 'Welle 1', 'Am Anfang reicht ein Treffer', '10'],
          ['Schnell, rot', 'Welle 2', 'Viel schneller als das normale', '15'],
          ['Schütze, orange', 'Welle 3', 'Schießt aus der Ferne', '20'],
          ['Panzer, grün', 'Welle 4', 'Langsam, hält drei Treffer aus', '25'],
          ['Bomber, gelb', 'Welle 6', 'Explodiert in deiner Nähe', '18'],
          ['Boss', 'Alle 5 Wellen', 'Riesig, schlägt auf den Boden', '200'],
        ] },
        { p: 'Mit jeder Welle bringen Monster mehr Punkte. Besiegst du das nächste Monster innerhalb von zweieinhalb Sekunden, steigt dein Faktor bis ×1,9.' },
      ] },
      { h: 'Schild, Ausweichen und Spezialangriff', blocks: [
        { ul: [
          'Der Schild schützt nur nach vorne, macht dich langsamer und braucht Energie. Hebe ihn kurz vor dem Angriff und senke ihn danach wieder.',
          'Beim Ausweichen kannst du nicht getroffen werden. Nach weniger als einer Sekunde ist es wieder bereit. Nutze es, um aus einer Gruppe zu entkommen.',
          'Der Spezialangriff trifft alle um dich herum. Du lädst ihn durch Treffer, Siege und geblockte Angriffe auf. Hebe ihn für gefährliche Momente auf.',
          'Mit dem Schwert kannst du auch die Geschosse der Schützen zerstören.',
        ] },
      ] },
      { h: 'Welches Upgrade ist gut?', blocks: [
        { p: 'Alle zwei Wellen und nach jedem Boss stoppt der Kampf, und du wählst eines von drei Upgrades. Sie gelten nur für diese Runde.' },
        { img: '/guides/arena-upgrade.webp', alt: 'Auswahl zwischen Heilung, schnelleren Schritten und stärkerem Schwert', cap: 'Eins von drei: Schau erst auf deine Lebenspunkte.' },
        { ul: [
          'Schärferes Schwert: am Anfang die sichere Wahl, weil Panzer schneller fallen.',
          'Mehr Reichweite: 20 % mehr Abstand, du triffst also früher.',
          'Lebensraub: zwei Lebenspunkte pro Monster. Lohnt sich in langen Runden.',
          'Heilung: sofort 40 Lebenspunkte. Nimm sie, wenn es knapp wird.',
        ] },
      ] },
      { h: 'Waffenkammer und Tagesherausforderung', blocks: [
        { p: 'Jede gesammelte Münze zählt doppelt für dein Konto, und jede geschaffte Welle bringt drei dazu. Damit kaufst du Farben für Rüstung, Schwert und Krone sowie drei dauerhafte Upgrades: Vitalität für mehr Leben, Schärfe für die Chance auf doppelten Schaden und Gewandtheit für schnelleres Ausweichen.' },
        { img: '/guides/arena-armory.webp', alt: 'Waffenkammer mit Farben für Rüstung und Schwert und ihren Preisen', cap: 'Farben ändern nur das Aussehen, Upgrades machen dich stärker.' },
        { p: 'Die Tagesherausforderung hat jeden Tag eine andere Regel: zum Beispiel 30 % schnellere Monster, ein Boss alle drei Wellen oder halbe Lebenspunkte und dafür Punkte ×1,5. Gekaufte Upgrades wirken hier nicht, alle haben die gleiche Chance.' },
      ] },
      { h: 'Tipps aus der Arena', blocks: [
        { ul: [
          'Lauf in einem großen Kreis. Die Monster sammeln sich hinter dir, dann drehst du dich um und triffst mehrere auf einmal.',
          'Besiege zuerst die Schützen, denn sie treffen dich auch von weit weg.',
          'Bleib nicht am Rand stehen. Dort fehlt dir die Hälfte der Fluchtwege.',
          'Ein Herz bringt 10 Lebenspunkte. Bist du noch fit, lass es liegen und hole es später.',
        ] },
      ] },
    ],
    faqTitle: 'Häufige Fragen',
    faq: [
      ['Hat die Arena ein Ende?', 'Nein. Die Wellen werden immer schwerer. Dein Ziel ist eine höhere Welle und mehr Punkte.'],
      ['Verliere ich meine Münzen, wenn der Ritter fällt?', 'Nein, die Münzen der Runde bleiben dir auch dann.'],
      ['Warum schützt mich der Schild manchmal nicht?', 'Der Angriff kam von hinten, oder die Energie war leer. Warte kurz, sie kommt zurück.'],
    ],
  },
  farm: {
    title: '3D Farming Simulator: Pflanzen, Gewinn und Jahreszeiten',
    description: 'Anleitung für die Farm auf King Game: Preise und Wachstum aller sechs Pflanzen, Jahreszeiten, Regen, Tiere und Gebäude. Kostenlos im Browser spielen.',
    lead: 'Du beginnst mit 25 Feldern Gras, 40 Gold und vier Samen. Ein Tag auf der Farm dauert nur vier Minuten. Was du in dieser Zeit machst, entscheidet: Verkaufst du immer nur Rettich, oder hast du bald einen Stall und Kühe?',
    sections: [
      { h: 'Ein Tag auf der Farm', blocks: [
        { p: 'Alles dreht sich um vier Schritte: säen, gießen, Tag beenden, ernten. Eine Pflanze wächst nur, wenn du sie vor dem Ende des Tages gegossen hast. Bekommt sie zwei Tage hintereinander kein Wasser, geht sie ein.' },
        { img: '/guides/farm-field.webp', alt: 'Der Bauer steht zwischen bepflanzten und gegossenen Feldern', cap: 'Dunkle Felder sind bepflanzt und gegossen, der weiße Rahmen zeigt das gewählte Feld.' },
        { p: 'Du musst nicht die ganzen vier Minuten warten. Nach der Hälfte des Tages kannst du auf „Tag beenden“ drücken.' },
      ] },
      { h: 'Steuerung', blocks: [
        { table: [
          ['Aktion', 'PC', 'Handy'],
          ['Bewegen', 'WASD oder Pfeiltasten', 'Stick, oder Richtungstasten in den Einstellungen'],
          ['Säen', '1', 'Taste „Säen“'],
          ['Gießen', '2', 'Taste „Gießen“'],
          ['Ernten', '3', 'Taste „Ernten“'],
          ['Feld wählen', 'Darauf gehen oder klicken', 'Darauf gehen oder tippen'],
        ] },
      ] },
      { h: 'Welche Pflanze lohnt sich?', blocks: [
        { table: [
          ['Pflanze', 'Samen', 'Verkauf', 'Wachstum', 'Ab'],
          ['Rettich', '5', '14', '2 Tage', 'Level 1'],
          ['Karotte', '12', '34', '3 Tage', 'Level 1'],
          ['Weizen', '18', '52', '3 Tage', 'Level 2'],
          ['Tomate', '30', '88', '4 Tage', 'Level 3'],
          ['Kürbis', '28', '85', '4 Tage', 'Level 3'],
          ['Mais', '45', '135', '5 Tage', 'Level 5'],
        ] },
        { p: 'Alle Preise sind in Gold. Der Verkaufspreis ändert sich jeden Tag um bis zu 10 %. Teile den Gewinn durch die Tage, und du siehst: Karotten bringen etwa 7 Gold pro Feld und Tag, Rettich nur 4,5. Mais schafft 18, aber dein Geld steckt dann fünf Tage im Boden.' },
        { img: '/guides/farm-plant.webp', alt: 'Die erste junge Pflanze auf dem Feld nach dem Gießen', cap: 'Die erste Pflanze. Rechts siehst du die drei Werkzeuge.' },
      ] },
      { h: 'Jahreszeiten und Regen', blocks: [
        { p: 'Alle sieben Tage beginnt eine neue Jahreszeit. Im Frühling wächst alles am schnellsten, im Sommer normal und im Herbst etwas langsamer. Im Winter ist das Tempo nur halb so hoch. Pflanze lange Sorten im Frühling. Im Winter sind kurze Sorten und Tiere besser.' },
        { p: 'An etwa jedem dritten Tag regnet es. Dann wird das ganze Feld kostenlos gegossen. Schau also zuerst oben auf das Wetter.' },
      ] },
      { h: 'Wofür gibst du dein Gold aus?', blocks: [
        { ul: [
          'Brunnen (180, ab Level 2): gießt jeden Morgen deine Pflanzen und spart sehr viel Zeit.',
          'Silo (180, ab Level 2): Dein Lager fasst 120 statt 40.',
          'Stall (250, ab Level 2): Ohne ihn kannst du keine Tiere kaufen.',
          'Huhn (100): etwa 16 Gold am Tag, das Futter kostet 4. Höchstens vier Hühner.',
          'Kuh (300, ab Level 4): etwa 34 Gold am Tag, das Futter kostet 8. Höchstens drei Kühe.',
          'Mehr Land: in drei Schritten bis 8×8 Felder, ab Level 3.',
        ] },
        { p: 'Ein Tier ohne Futter bringt an diesem Tag nichts. Füttere deshalb immer, bevor du den Tag beendest.' },
      ] },
      { h: 'Vertrag, Aufgaben und Punkte', blocks: [
        { p: 'Jeden Tag möchte ein Vertrag eine bestimmte Menge einer Pflanze. Er zahlt das 1,6-Fache des normalen Preises. Behalte also immer etwas im Lager. Dazu kommen drei Tagesaufgaben: 10 Pflanzen ernten, 12 Felder gießen und 200 Gold verdienen.' },
        { p: 'Deine Punkte sind der Wert deiner Verkäufe, plus 3 für jede Ernte und 50 für jedes Level. Die Zahl der Tage zählt nicht.' },
      ] },
      { h: 'Plan für die erste Woche', blocks: [
        { ul: [
          'Tag 1: Säe und gieße deine vier Samen. Kaufe mit dem Gold weitere Karotten-Samen.',
          'Tag 2 bis 4: Ernten, verkaufen, sofort neu säen. Ein leeres Feld bringt nichts.',
          'Level 2: Zuerst der Brunnen, dann der Stall und ein Huhn.',
          'Level 3: Tomaten und Kürbisse, danach das erste neue Land.',
        ] },
      ] },
    ],
    faqTitle: 'Häufige Fragen',
    faq: [
      ['Was passiert mit der Farm, wenn ich das Spiel schließe?', 'Es vergehen höchstens drei Tage, dann wartet die Farm auf dich. Mit dem Brunnen sind deine Pflanzen in dieser Zeit sicher.'],
      ['Warum kann ich nicht ernten?', 'Die Pflanze ist noch nicht reif, oder dein Lager ist voll. Verkaufe zuerst etwas im Laden.'],
      ['Bleibt meine Farm, wenn ich das Gerät wechsle?', 'Melde dich an. Dann gehört die Farm zu deinem Konto und nicht nur zu diesem Gerät.'],
    ],
  },
  hotel: {
    title: 'The King Hotel: vom kleinen Haus zum großen Hotel',
    description: 'Anleitung für The King Hotel: Gäste empfangen, Zimmer und Räume in der richtigen Reihenfolge öffnen, Personal, VIP-Gäste und neue Etagen. Kostenlos im Browser.',
    lead: 'Ein König mit Krone putzt selbst die Zimmer. Du beginnst mit zwei Zimmern, einer Schlange von Gästen und null Dollar. Am Ende arbeitet dein Personal, und du planst schon den nächsten Ausbau.',
    sections: [
      { h: 'Die Idee in einer Minute', blocks: [
        { p: 'Du brauchst kaum Tasten, nur Bewegung. Stell dich an den richtigen Platz, dann passiert die Arbeit von selbst: hinter die Rezeption, um einen Gast anzumelden, vor ein schmutziges Zimmer, um es zu putzen, und auf das Geld, um es einzusammeln. Ein gelber Pfeil zeigt dir den nächsten Schritt.' },
        { img: '/guides/hotel-lobby.webp', alt: 'Der König in der Hotelhalle, Gäste warten vor der Rezeption', cap: 'Die ersten Gäste an der Rezeption. Der Pfeil zeigt den Weg.' },
        { p: 'Ein Gast bezahlt die Nacht, schläft etwa acht Sekunden und lässt Trinkgeld da. Danach ist das Zimmer schmutzig, und niemand kann hinein, bis es geputzt ist. Wer schnell zwischen Rezeption und Zimmern wechselt, verdient mehr.' },
      ] },
      { h: 'Steuerung', blocks: [
        { table: [
          ['Aktion', 'PC', 'Handy'],
          ['Bewegen', 'Pfeiltasten oder mit der Maus ziehen', 'Mit dem Finger ziehen'],
          ['Arbeiten', 'Auf den Kreis stellen', 'Auf den Kreis stellen'],
          ['Raum öffnen', 'Auf das goldene Feld stellen', 'Auf das goldene Feld stellen'],
        ] },
        { p: 'Auf einem goldenen Feld fließt dein Geld nach und nach hinein. Du kannst einen Teil bezahlen, einem ungeduldigen Gast helfen und später weitermachen. Die Texte im Spiel sind auf Arabisch.' },
      ] },
      { h: 'Reihenfolge auf der ersten Etage', blocks: [
        { table: [
          ['Raum', 'Preis', 'Nutzen'],
          ['Zimmer 3', '150 $', 'Ein Gast mehr zur gleichen Zeit'],
          ['Bad 1', '250 $', 'Kleine Einnahme von Gästen, die gehen'],
          ['Zimmer 4', '300 $', 'Du kannst Personal für die Rezeption einstellen'],
          ['Wasserspender', '400 $', 'Gäste warten 30 % länger'],
          ['Zimmer 5', '600 $', 'Du kannst eine Reinigungskraft einstellen'],
          ['Zimmer 6', '1000 $', 'Das letzte normale Zimmer'],
          ['Bad 2', '700 $', 'Du kannst Personal für die Bäder einstellen'],
          ['Wartebereich', '900 $', 'Platz für 7 statt 4 wartende Gäste'],
          ['Königssuite', '3500 $', 'Für VIP-Gäste'],
          ['Aufzug', '5000 $', 'Weiter zur nächsten Etage'],
        ] },
        { p: 'Die Räume öffnen sich in dieser Reihenfolge, du kannst also nichts Falsches wählen. Deine wichtigste Entscheidung ist: Baue ich weiter aus, oder kaufe ich zuerst ein Upgrade?' },
      ] },
      { h: 'Personal und Upgrades', blocks: [
        { p: 'Die Reinigungskraft (500 $) und die Hilfe an der Rezeption (800 $) ändern das Spiel, weil du nicht mehr hin und her laufen musst. Für 1200 $ füllt jemand in den Bädern das Papier auf. Es reicht nämlich nur für fünf Gäste.' },
        { img: '/guides/hotel-rooms.webp', alt: 'Zwei Hotelzimmer und ein goldenes Feld mit dem Preis 150 Dollar für Zimmer 3', cap: 'Zwei Zimmer am Anfang. Das goldene Feld zeigt den Preis für Zimmer 3.' },
        { ul: [
          'Tempo des Königs: 10 % schneller pro Stufe, die erste kostet nur 40 $.',
          'Arbeitstempo: Du putzt und meldest Gäste 15 % schneller an, pro Stufe.',
          'Qualität der Zimmer: 25 % mehr pro Nacht und 50 % mehr Trinkgeld, pro Stufe. Das stärkste Upgrade für dein Einkommen.',
          'Tempo der Rezeption und des Personals: gut, sobald du viele Zimmer hast.',
        ] },
      ] },
      { h: 'Wütende Gäste und VIPs', blocks: [
        { p: 'Ein normaler Gast wartet etwa 25 Sekunden. Kurz vorher siehst du ein rotes Zeichen über ihm. Danach geht er, ohne zu bezahlen. In den ersten zwei Minuten haben alle doppelt so viel Geduld, damit du in Ruhe lernen kannst.' },
        { p: 'Mit der Königssuite kommen manchmal VIP-Gäste. Sie warten nur halb so lange, zahlen aber viel mehr. Halte die Suite immer sauber, sonst kommt kein VIP.' },
      ] },
      { h: 'Neue Etage und Krone', blocks: [
        { p: 'Mit dem Aufzug kommst du auf eine neue Etage. Zimmer und Personal kaufst du dort neu, aber Preise und Einnahmen sind 2,5-mal so hoch. Außerdem bekommt deine Krone einen Edelstein, der dein Einkommen für immer um 10 % erhöht. Ab der zweiten Etage gibt es eine Küche: Gäste möchten Frühstück und geben gutes Trinkgeld, wenn du es rechtzeitig bringst.' },
        { p: 'Dein Hotel verdient auch ein wenig, wenn du nicht spielst. Dafür brauchst du eine Reinigungskraft oder Personal an der Rezeption. Auf der ersten Etage zählt höchstens eine halbe Stunde, danach zwei Stunden.' },
      ] },
      { h: 'Tipps für gute Chefs', blocks: [
        { ul: [
          'Kaufe früh zwei Stufen Tempo für den König. Das ist billig und hilft bei jedem Weg.',
          'Putze zuerst und sammle danach das Geld. Das Geld wartet, der Gast nicht.',
          'Schau oft in die Aufgaben. Ein neuer Raum bringt dir drei Minuten lang doppeltes Einkommen.',
          'Gibt es zu viele schmutzige Zimmer? Stelle die Reinigungskraft vor Zimmer 6 ein.',
        ] },
      ] },
    ],
    faqTitle: 'Häufige Fragen',
    faq: [
      ['Warum kann ich den Gast nicht anmelden?', 'Es gibt kein freies, sauberes Zimmer. Putze zuerst eines und geh dann zurück zur Rezeption.'],
      ['Verliere ich meine Upgrades auf der neuen Etage?', 'Tempo und Qualität bleiben. Personal und Räume kaufst du neu.'],
      ['Das Laden dauert lange. Ist das normal?', 'Ja, beim ersten Mal wird das ganze Spiel geladen. Danach geht es schneller.'],
    ],
  },
  kingcraft: {
    title: 'King Craft: Überleben und Bauen für Anfänger',
    description: 'Anleitung für King Craft: die erste Nacht überleben, Erze und ihre Tiefe, Steuerung am PC und Handy, Überleben oder Kreativ. Kostenlos im Browser spielen.',
    lead: 'Eine Welt aus Würfeln, und du stehst mit leeren Händen darin. Fälle einen Baum, baue eine Spitzhacke, grabe und baue ein Haus, bevor die Sonne untergeht. Niemand sagt dir, was du bauen sollst, und genau das macht Spaß.',
    sections: [
      { h: 'Wähle deinen Modus', blocks: [
        { ul: [
          'Überleben: Du sammelst alles selbst, wirst hungrig und triffst nachts auf Monster. Nur hier gibt es Punkte.',
          'Kreativ: Du hast alle Blöcke und kannst fliegen. Gut für ruhiges Bauen.',
        ] },
        { img: '/guides/kingcraft-menu.webp', alt: 'Hauptmenü von King Craft vor einer Würfelwelt am Abend', cap: 'Das Hauptmenü mit Spielen, Lexikon, Welten und Erfolgen.' },
        { p: 'Bei einer neuen Welt wählst du Modus und Schwierigkeit. Auf „Friedlich“ gibt es keine Monster und keinen Hunger, das ist ideal für Kinder. Auf „Schwer“ machen Gegner anderthalbmal so viel Schaden wie normal. Mit einem „Seed“ bekommst du dieselbe Welt wie ein Freund.' },
      ] },
      { h: 'Steuerung', blocks: [
        { table: [
          ['Aktion', 'PC', 'Handy'],
          ['Bewegen', 'WASD', 'Stick links'],
          ['Umschauen', 'Maus', 'Über den Bildschirm wischen'],
          ['Block abbauen', 'Linke Maustaste halten', 'Lange auf den Block drücken'],
          ['Setzen oder benutzen', 'Rechte Maustaste', 'Einmal tippen'],
          ['Springen', 'Leertaste', 'Sprung-Taste'],
          ['Rennen', 'Zweimal W', 'Renn-Taste'],
          ['Tasche', 'E', 'Taschen-Taste'],
          ['Lexikon', 'J', 'Im Menü'],
        ] },
        { p: 'Auf dem Handy spielst du im Querformat. In den Einstellungen kannst du die Tasten ändern oder ein Gamepad benutzen. Das Spiel selbst gibt es auf Englisch und Arabisch.' },
      ] },
      { h: 'Plan für den ersten Tag', blocks: [
        { p: 'Ein ganzer Tag dauert zehn Minuten: fünf Minuten hell, fünf Minuten dunkel. Das schaffst du vor dem Abend:' },
        { img: '/guides/kingcraft-beach.webp', alt: 'Sandstrand mit einem Tier am Wasser bei Sonnenaufgang', cap: 'Start am Strand. Der rote Balken ist dein Leben, der gelbe dein Essen.' },
        { ul: [
          'Baue mit der Hand zwei oder drei Stämme vom nächsten Baum ab.',
          'Öffne die Tasche, mach Bretter daraus und baue eine Werkbank und Stöcke.',
          'Baue eine Spitzhacke aus Holz, hole Stein und mach eine Spitzhacke aus Stein.',
          'Suche Kohle in den Hügeln und baue Fackeln. Im Licht entstehen keine Monster.',
          'Grabe einen kleinen Raum in einen Hügel und schließe ihn. Für die erste Nacht reicht das.',
        ] },
        { p: 'Mit einem Bett kannst du die Nacht überspringen und deinen Startpunkt festlegen. Wenn du stirbst, bleiben deine Sachen an dieser Stelle liegen. Geh zurück und hole sie.' },
      ] },
      { h: 'Wo findest du Erze?', blocks: [
        { table: [
          ['Erz', 'Höhe', 'Hinweis'],
          ['Kohle', 'Unter 58', 'Häufig, für Feuer und Fackeln'],
          ['Kupfer', 'Unter 46', 'In großen Gruppen'],
          ['Ferrit', 'Unter 40', 'Braucht eine Spitzhacke aus Stein, wichtig für gute Werkzeuge'],
          ['Glut-Erz', 'Unter 30', 'Tief unten'],
          ['Aurum', 'Unter 24', 'Selten, braucht eine Spitzhacke aus Ferrit'],
          ['Aetherit', 'Unter 15', 'Am seltensten, für die stärksten Werkzeuge'],
        ] },
        { p: 'Die meisten Erze musst du erst im Ofen schmelzen. Fällt aus einem Block nichts heraus? Dann ist dein Werkzeug zu schwach.' },
        { img: '/guides/kingcraft-bag.webp', alt: 'Die Tasche mit Rüstung, Figur und kleinem Feld zum Bauen', cap: 'Die Tasche: ein kleines Feld zum Herstellen und vier Plätze für Rüstung.' },
      ] },
      { h: 'Die Welt um dich herum', blocks: [
        { p: 'Es gibt sieben Landschaften: Ebene, Wald, Wüste, Berge, verschneite Taiga, Strand und Meer. Friedliche Tiere geben dir Essen und Material. Mit Weizen oder Samen kannst du sie vermehren. Monster kommen nachts und an dunklen Orten. Manche verbrennen, wenn die Sonne aufgeht.' },
        { p: 'Drücke J für das Lexikon. Dort stehen alle Blöcke, Werkzeuge und Tiere, wo du sie findest und wie du sie herstellst. Du musst also keine Rezepte auswendig lernen.' },
      ] },
      { h: 'Punkte und letzte Tipps', blocks: [
        { p: 'Im Überlebensmodus bekommst du 10 Punkte für jeden abgebauten Block, 50 für jeden besiegten Gegner und 100 für jeden überlebten Tag.' },
        { ul: [
          'Grabe nie direkt unter dir. Du könntest in eine Höhle fallen.',
          'Setze Fackeln im Tunnel immer auf dieselbe Seite. So findest du zurück.',
          'Pflanze früh Weizen am Wasser. Brot ist ein einfaches Essen für jeden Tag.',
          'Nimm immer Erde mit. Damit sperrst du einen Weg oder kletterst aus einem Loch.',
        ] },
      ] },
    ],
    faqTitle: 'Häufige Fragen',
    faq: [
      ['Wo wird meine Welt gespeichert?', 'Ohne Konto: in deinem Browser auf diesem Gerät. Löschst du die Browserdaten, kann die Welt weg sein. Mit Anmeldung liegen deine Welten auch in deinem Konto, und du findest sie auf deinen anderen Geräten.'],
      ['Kann ich mehrere Welten haben?', 'Ja. Unter „Welten“ im Menü kannst du wechseln oder eine Welt löschen.'],
      ['Das Spiel ist langsam. Was kann ich tun?', 'Stelle Sichtweite und Bildqualität niedriger ein. Die Sichtweite hilft am meisten.'],
    ],
  },
  referee: {
    title: 'The King Referee: Entscheidungen, Karten und VAR',
    description: 'Anleitung für The King Referee: Wann gibt es Elfmeter, Gelb oder Rot, wo stehst du am besten, und wie kommst du bis ins große Finale? Kostenlos im Browser.',
    lead: 'In Fußballspielen bist du meistens der Stürmer. Hier bist du der Mann, den alle anschreien. Du läufst mit, siehst den Zweikampf und hast dann ein paar Sekunden: Foul oder Schwalbe? Gelb oder Rot?',
    sections: [
      { h: 'So läuft ein Spiel', blocks: [
        { p: 'Der Ball läuft, und du läufst mit. Plötzlich passiert etwas: ein Zweikampf, ein Handspiel, ein Abseits oder ein verdächtiger Sturz. Das Spiel stoppt und du siehst die Wiederholung. Dann wählst du eine Entscheidung und eine Karte. Ist sie richtig, bleibt es ruhig. Ist sie falsch, werden Spieler und Fans wütend.' },
        { img: '/guides/referee-replay.webp', alt: 'Wiederholung eines Zweikampfs mit Tasten für Entscheidung und Karten', cap: 'Oben die Wiederholung, darunter Entscheidung, Karte und Bestätigung.' },
        { p: 'Während der Wiederholung rufen die Fans ihre Meinung. Sie haben nicht immer recht.' },
      ] },
      { h: 'Steuerung', blocks: [
        { table: [
          ['Aktion', 'PC', 'Handy'],
          ['Bewegen', 'WASD', 'Stick links'],
          ['Rennen', 'Shift', 'Renn-Taste'],
          ['Pfeifen', 'Leertaste', 'Pfeifen-Taste'],
          ['Entscheidung', '1 bis 4', 'Tasten für die Entscheidung'],
          ['Karte', '5 bis 7', 'Tasten für die Karten'],
          ['Kamera wechseln', 'C', 'Kamera-Taste'],
          ['VAR-Raum', 'V', 'VAR-Taste'],
          ['Bestätigen', 'Enter', 'Grüne Taste'],
        ] },
        { p: 'Die Texte im Spiel sind auf Arabisch. Diese Anleitung hilft dir bei den Tasten und Regeln.' },
      ] },
      { h: 'Die Regeln kurz erklärt', blocks: [
        { table: [
          ['Du siehst', 'Richtig ist'],
          ['Der Verteidiger trifft zuerst den Ball', 'Weiterspielen'],
          ['Er trifft den Mann außerhalb des Strafraums', 'Freistoß'],
          ['Er trifft den Mann im Strafraum', 'Elfmeter'],
          ['Arm eng am Körper', 'Weiterspielen'],
          ['Ausgestreckter Arm stoppt den Ball', 'Foul, im Strafraum Elfmeter und Gelb'],
          ['Stürmer beim Pass vor dem letzten Verteidiger', 'Abseits'],
          ['Sturz ohne Kontakt', 'Weiterspielen und Gelb für die Schwalbe'],
          ['Harter Stoß, der Ball ist weit weg', 'Foul und Rot'],
        ] },
        { p: 'Bei Zweikämpfen hängt die Karte von der Härte ab: leichter Kontakt ohne Karte, Schuh am Bein Gelb, Schuh am Knie Rot. Von hinten wird es strenger. Bekommt ein Spieler zweimal Gelb, muss er gehen.' },
      ] },
      { h: 'Gut stehen, gut entscheiden', blocks: [
        { p: 'Das Spiel misst, wie gut du die Szene gesehen hast. Am besten stehst du 10 bis 20 Meter vom Ball entfernt, seitlich zu den Spielern und mit freier Sicht. Der Balken unten zeigt dir, ob deine Sicht schlecht, mittel oder sehr gut ist.' },
        { ul: [
          'Sehr gute Sicht: fünf Kameras für die Wiederholung.',
          'Mittlere Sicht: zwei Kameras.',
          'Schlechte Sicht: eine Kamera und weniger Zeit.',
        ] },
        { p: 'Rennen kostet Kraft und macht deine Sicht etwas schlechter. Renne, um den Angriff zu erreichen, und werde langsamer, bevor der Ball im Strafraum ist.' },
      ] },
      { h: 'So bekommst du Punkte', blocks: [
        { table: [
          ['Grund', 'Punkte'],
          ['Richtige Entscheidung', '60'],
          ['Richtige Karte für den richtigen Spieler', '40'],
          ['Gute Position', 'bis 20'],
          ['Schnell und richtig', '20'],
          ['VAR benutzt', '−5'],
          ['Der Videoraum ruft dich nach einem großen Fehler', '−30'],
        ] },
        { p: 'Pro Szene sind höchstens 140 Punkte möglich. Aus allen Szenen ergeben sich ein bis fünf Sterne, und davon hängen Ruf und Münzen ab. Jeder Stern bringt 50 Münzen.' },
        { img: '/guides/referee-verdict.webp', alt: 'Anzeige einer falschen Entscheidung mit der richtigen Regel und den Punkten', cap: 'Nach jeder Entscheidung siehst du die richtige Lösung und den Grund.' },
      ] },
      { h: 'Deine Karriere', blocks: [
        { table: [
          ['Liga', 'Ruf', 'Szenen', 'VAR', 'Zeit'],
          ['Straßenliga', '0', '5', 'keiner', '20 s'],
          ['Lokale Liga', '300', '6', '1', '16 s'],
          ['Erste Klasse', '900', '6', '2', '14 s'],
          ['Top-Liga', '2000', '7', '2', '12 s'],
          ['Großes Finale', '4000', '8', '3', '10 s'],
        ] },
        { p: 'Nach drei schwachen Spielen hintereinander kannst du absteigen. Das lässt sich in den Einstellungen ausschalten. Hast du wenig Zeit, gibt es ein schnelles Spiel mit drei Szenen und halbem Ruf.' },
        { img: '/guides/referee-menu.webp', alt: 'Hauptmenü von The King Referee mit Karriere und schnellem Spiel', cap: 'Im Menü: Karriere, schnelles Spiel und das Regelbuch des Königs.' },
      ] },
      { h: 'Tipps für gute Schiedsrichter', blocks: [
        { ul: [
          'Achte auf den ersten Kontakt: Ball oder Fuß? Das entscheidet die meisten Zweikämpfe.',
          'Verdächtiger Sturz? Wechsle die Kamera und suche eine Lücke zwischen den Spielern. Gibt es eine, war es eine Schwalbe.',
          'Nimm den VAR, wenn du bei einem Elfmeter unsicher bist. Fünf Punkte weniger sind besser als ein großer Fehler.',
          'Behalte die Stimmung im Blick. Wird sie zu heiß, gibt es mehr Gewalt und am Ende einen Spielabbruch.',
        ] },
      ] },
    ],
    faqTitle: 'Häufige Fragen',
    faq: [
      ['Muss ich die Fußballregeln kennen?', 'Nein. Das Regelbuch im Menü erklärt sie, und die erste Liga ist leicht und gibt dir viel Zeit.'],
      ['Wer ist beim Abseits der „letzte Verteidiger“?', 'Der vorletzte Spieler des Gegners, denn der letzte ist meistens der Torwart.'],
      ['Wie bekomme ich die Königskrone?', 'Du musst das große Finale erreichen. Für die goldene Pfeife brauchst du zehn Spiele mit fünf Sternen.'],
    ],
  },
}
