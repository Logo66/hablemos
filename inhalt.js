// Lerninhalte der Spanisch-App «¡Hablemos!» – kolumbianisches Spanisch.
// Lautschrift für Deutschsprachige: Silben mit «-», BETONTE Silbe in GROSSBUCHSTABEN.
//   ch = wie in «Bach» (spanisch j/ge/gi) · tsch = spanisch ch · j = spanisch ll/y
//   nj = ñ · rr = gerolltes R · s immer scharf · b = spanisch b UND v · h ist stumm
'use strict';
(() => {
const k = (es, l, de, t) => ({ es, l, de, t });

const themen = [
  { id: 'gruss', emoji: '👋', titel: 'Begrüssen & höflich sein', karten: [
    k('Hola.', 'O-la', 'Hallo.', 'Das H ist im Spanischen immer stumm.'),
    k('Buenos días.', 'BWE-nos DI-as', 'Guten Morgen. (bis Mittag)'),
    k('Buenas tardes.', 'BWE-nas TAR-des', 'Guten Tag. (ab Mittag)'),
    k('Buenas noches.', 'BWE-nas NO-tsches', 'Guten Abend. / Gute Nacht.'),
    k('¿Cómo está?', 'KO-mo es-TA', 'Wie geht es Ihnen?', 'In Kolumbien siezt man sehr viel. «Usted» ist ganz normal, auch unter Freunden.'),
    k('Muy bien, gracias. ¿Y usted?', 'MUI BJEN, GRA-sjas. i us-TE(d)', 'Sehr gut, danke. Und Ihnen?'),
    k('Mucho gusto.', 'MU-tscho GUS-to', 'Freut mich.'),
    k('Por favor.', 'por fa-BOR', 'Bitte.'),
    k('Muchas gracias.', 'MU-tschas GRA-sjas', 'Vielen Dank.'),
    k('Con mucho gusto.', 'kon MU-tscho GUS-to', 'Gern geschehen.', 'Das sagen Kolumbianer auf «gracias», sehr typisch und freundlich.'),
    k('Disculpe.', 'dis-KUL-pe', 'Entschuldigung. (um jemanden anzusprechen)'),
    k('¡Qué pena!', 'KE PE-na', 'Oh, Entschuldigung!', 'Kolumbianisch für kleine Missgeschicke, z. B. wenn du jemanden anrempelst.'),
    k('Hasta luego.', 'AS-ta LWE-go', 'Bis später.'),
    k('Chao.', 'TSCHA-o', 'Tschüss.', 'In Kolumbien das normale Tschüss.'),
  ]},
  { id: 'rettung', emoji: '🛟', titel: 'Rettungssätze: Ich verstehe nicht', karten: [
    k('No entiendo.', 'no en-TJEN-do', 'Ich verstehe nicht.'),
    k('Hablo poco español.', 'A-blo PO-ko es-pa-NJOL', 'Ich spreche wenig Spanisch.', 'Dieser Satz ist Gold wert. Danach reden die Leute langsamer und freundlicher.'),
    k('¿Puede hablar más despacio, por favor?', 'PWE-de a-BLAR MAS des-PA-sjo, por fa-BOR', 'Können Sie bitte langsamer sprechen?'),
    k('¿Puede repetir, por favor?', 'PWE-de rre-pe-TIR, por fa-BOR', 'Können Sie das bitte wiederholen?'),
    k('¿Cómo se dice esto en español?', 'KO-mo se DI-se ES-to en es-pa-NJOL', 'Wie sagt man das auf Spanisch?', 'Dazu auf etwas zeigen. So lernst du jeden Tag neue Wörter.'),
    k('¿Qué significa eso?', 'KE sig-ni-FI-ka E-so', 'Was bedeutet das?'),
    k('¿Habla inglés?', 'A-bla in-GLES', 'Sprechen Sie Englisch?'),
    k('¿Dónde está el baño?', 'DON-de es-TA el BA-njo', 'Wo ist die Toilette?'),
    k('Necesito ayuda.', 'ne-se-SI-to a-JU-da', 'Ich brauche Hilfe.'),
    k('¡Llame a una ambulancia!', 'JA-me a U-na am-bu-LAN-sja', 'Rufen Sie einen Krankenwagen!', 'Notruf in Kolumbien: 123'),
  ]},
  { id: 'cafe', emoji: '☕', titel: 'Café & Restaurant', karten: [
    k('¿Me regala un tinto, por favor?', 'me rre-GA-la un TIN-to, por fa-BOR', 'Einen schwarzen Kaffee, bitte.', '«¿Me regala…?» heisst wörtlich «Schenken Sie mir…?», ist aber in Kolumbien die normale höfliche Bestellung. Du zahlst trotzdem 😄. «Tinto» ist ein kleiner schwarzer Kaffee, kein Rotwein!'),
    k('Un café con leche, por favor.', 'un ka-FE kon LE-tsche, por fa-BOR', 'Einen Milchkaffee, bitte.'),
    k('Una cerveza, por favor.', 'U-na ser-BE-sa, por fa-BOR', 'Ein Bier, bitte.'),
    k('Un agua sin gas.', 'un A-gwa sin GAS', 'Ein stilles Wasser.'),
    k('¿Qué hay de almuerzo?', 'KE AI de al-MWER-so', 'Was gibt es zum Mittagessen?', 'Das günstige Tagesmenü heisst «almuerzo» oder «corrientazo»: Suppe, Hauptgang, Saft.'),
    k('¿Qué me recomienda?', 'KE me rre-ko-MJEN-da', 'Was empfehlen Sie mir?'),
    k('Está delicioso.', 'es-TA de-li-SJO-so', 'Es ist köstlich.'),
    k('Para llevar, por favor.', 'PA-ra je-BAR, por fa-BOR', 'Zum Mitnehmen, bitte.'),
    k('La cuenta, por favor.', 'la KWEN-ta, por fa-BOR', 'Die Rechnung, bitte.'),
    k('¿Puedo pagar con tarjeta?', 'PWE-do pa-GAR kon tar-CHE-ta', 'Kann ich mit Karte zahlen?'),
  ]},
  { id: 'einkauf', emoji: '🛒', titel: 'Einkaufen & Zahlen', karten: [
    k('¿Cuánto cuesta?', 'KWAN-to KWES-ta', 'Wie viel kostet das?'),
    k('¿Cuánto vale?', 'KWAN-to BA-le', 'Was kostet das?', 'In Kolumbien sehr häufig.'),
    k('Es muy caro.', 'es MUI KA-ro', 'Das ist sehr teuer.'),
    k('¿Tiene algo más barato?', 'TJE-ne AL-go MAS ba-RA-to', 'Haben Sie etwas Günstigeres?'),
    k('Quiero esto.', 'KJE-ro ES-to', 'Ich möchte das.'),
    k('Solo estoy mirando.', 'SO-lo es-TOI mi-RAN-do', 'Ich schaue nur.'),
    k('uno, dos, tres', 'U-no, DOS, TRES', 'eins, zwei, drei'),
    k('cuatro, cinco, seis', 'KWA-tro, SIN-ko, SEJS', 'vier, fünf, sechs'),
    k('siete, ocho, nueve, diez', 'SJE-te, O-tscho, NWE-be, DJES', 'sieben, acht, neun, zehn'),
    k('veinte mil pesos', 'BEJN-te MIL PE-sos', '20 000 Pesos', 'Preise sind fast immer in Tausendern. «Mil» = tausend. Oft sagt man nur «veinte mil».'),
    k('cincuenta mil', 'sin-KWEN-ta MIL', '50 000'),
  ]},
  { id: 'taxi', emoji: '🚕', titel: 'Taxi & unterwegs', karten: [
    k('¿Me lleva al centro, por favor?', 'me JE-ba al SEN-tro, por fa-BOR', 'Bringen Sie mich bitte ins Zentrum?'),
    k('¿Cuánto cuesta hasta el aeropuerto?', 'KWAN-to KWES-ta AS-ta el a-e-ro-PWER-to', 'Wie viel kostet es bis zum Flughafen?', 'Preis vor der Fahrt abmachen, wenn kein Taxameter läuft.'),
    k('Aquí está bien, gracias.', 'a-KI es-TA BJEN, GRA-sjas', 'Hier ist gut, danke. (zum Anhalten)'),
    k('A la derecha.', 'a la de-RE-tscha', 'Nach rechts.'),
    k('A la izquierda.', 'a la is-KJER-da', 'Nach links.'),
    k('Derecho.', 'de-RE-tscho', 'Geradeaus.', 'Achtung: «derecho» = geradeaus, «a la derecha» = rechts.'),
    k('¿Está lejos?', 'es-TA LE-chos', 'Ist es weit?'),
    k('¿Dónde está la parada del bus?', 'DON-de es-TA la pa-RA-da del BUS', 'Wo ist die Bushaltestelle?'),
    k('¿A qué hora sale el bus?', 'a KE O-ra SA-le el BUS', 'Um wie viel Uhr fährt der Bus?'),
    k('¿Cuánto le debo?', 'KWAN-to le DE-bo', 'Was schulde ich Ihnen?'),
  ]},
  { id: 'ich', emoji: '🙋', titel: 'Über mich reden', karten: [
    k('Me llamo {name}.', 'me JA-mo {name}', 'Ich heisse {name}.', 'Kolumbianer lesen deinen Namen spanisch: V klingt wie B, J wie «ch», H ist stumm. Aus «Ivo» wird «Ibo» 😄'),
    k('¿Cómo se llama?', 'KO-mo se JA-ma', 'Wie heissen Sie?'),
    k('Soy de {land}.', 'SOI de {land}', 'Ich komme {land}.'),
    k('¿De dónde es usted?', 'de DON-de ES us-TE(d)', 'Woher kommen Sie?'),
    k('Estoy aquí por {dauer}.', 'es-TOI a-KI por {dauer}', 'Ich bin für {dauer} hier.'),
    k('Vuelo en parapente.', 'BWE-lo en pa-ra-PEN-te', 'Ich fliege Gleitschirm.'),
    k('Soy {beruf}.', 'SOI {beruf}', 'Ich bin {beruf}.'),
    k('Estoy aprendiendo español.', 'es-TOI a-pren-DJEN-do es-pa-NJOL', 'Ich lerne Spanisch.'),
    k('Me gusta mucho Colombia.', 'me GUS-ta MU-tscho ko-LOM-bja', 'Kolumbien gefällt mir sehr.'),
  ]},
  { id: 'start', emoji: '🪂', titel: 'Am Startplatz', karten: [
    k('¿Dónde está el despegue?', 'DON-de es-TA el des-PE-ge', 'Wo ist der Startplatz?'),
    k('¿Cómo está el viento?', 'KO-mo es-TA el BJEN-to', 'Wie ist der Wind?'),
    k('El viento está muy fuerte.', 'el BJEN-to es-TA MUI FWER-te', 'Der Wind ist sehr stark.'),
    k('Hay ráfagas fuertes.', 'AI RRA-fa-gas FWER-tes', 'Es hat starke Böen.'),
    k('El viento viene de atrás.', 'el BJEN-to BJE-ne de a-TRAS', 'Der Wind kommt von hinten.'),
    k('Está perfecto para despegar.', 'es-TA per-FEK-to PA-ra des-pe-GAR', 'Es ist perfekt zum Starten.'),
    k('¿Hay térmicas hoy?', 'AI TER-mi-kas OI', 'Hat es heute Thermik?'),
    k('¿Me ayuda con la vela?', 'me a-JU-da kon la BE-la', 'Helfen Sie mir mit dem Schirm?', '«Vela» (Segel) sagen viele Piloten für den Schirm.'),
    k('¿Puedo despegar ahora?', 'PWE-do des-pe-GAR a-O-ra', 'Kann ich jetzt starten?'),
    k('¿Hasta qué hora se puede volar?', 'AS-ta KE O-ra se PWE-de bo-LAR', 'Bis wann kann man fliegen?'),
  ]},
  { id: 'landung', emoji: '🎯', titel: 'Landen & Abholung', karten: [
    k('¿Dónde está el aterrizaje?', 'DON-de es-TA el a-te-rri-SA-che', 'Wo ist der Landeplatz?'),
    k('Aterricé bien.', 'a-te-rri-SE BJEN', 'Ich bin gut gelandet.'),
    k('Estoy bien.', 'es-TOI BJEN', 'Mir geht es gut.', 'Der wichtigste Satz nach einer Aussenlandung!'),
    k('¿Me puede recoger?', 'me PWE-de rre-ko-CHER', 'Können Sie mich abholen?'),
    k('Le envío mi ubicación.', 'le en-BI-o mi u-bi-ka-SJON', 'Ich schicke Ihnen meinen Standort.'),
    k('Estoy cerca de la carretera.', 'es-TOI SER-ka de la ka-rre-TE-ra', 'Ich bin nahe bei der Strasse.'),
    k('¡Qué vuelo tan bueno!', 'KE BWE-lo TAN BWE-no', 'Was für ein schöner Flug!'),
    k('Volé dos horas.', 'bo-LE DOS O-ras', 'Ich bin zwei Stunden geflogen.'),
    k('Subí a tres mil metros.', 'su-BI a TRES MIL ME-tros', 'Ich bin auf dreitausend Meter gestiegen.'),
    k('La térmica estaba muy fuerte.', 'la TER-mi-ka es-TA-ba MUI FWER-te', 'Die Thermik war sehr stark.'),
  ]},
  { id: 'kolumbien', emoji: '🇨🇴', titel: 'Typisch Kolumbien', karten: [
    k('¡Qué chévere!', 'KE TSCHE-be-re', 'Wie cool!'),
    k('¡Bacano!', 'ba-KA-no', 'Super! / Cool!'),
    k('¿Qué más?', 'KE MAS', 'Wie geht\'s? (locker)', 'Lockerer Gruss unter Bekannten. Antwort: «Todo bien.»'),
    k('Todo bien.', 'TO-do BJEN', 'Alles gut.'),
    k('¡Listo!', 'LIS-to', 'Okay! / Abgemacht!', 'Hörst du hundertmal am Tag.'),
    k('¡De una!', 'de U-na', 'Klar, machen wir sofort!'),
    k('A la orden.', 'a la OR-den', 'Gern geschehen. / Zu Diensten.', 'Sagen Verkäufer ständig, auch einfach, um dich in den Laden zu locken.'),
    k('Parcero', 'par-SE-ro', 'Kumpel', 'Vor allem in Medellín, oft kurz «parce».'),
    k('Ahorita', 'a-o-RI-ta', 'Gleich (kann auch «irgendwann» heissen 😄)'),
    k('¡Qué pena con usted!', 'KE PE-na kon us-TE(d)', 'Entschuldigen Sie die Umstände!'),
  ]},
];

// Aussprache-Grundkurs: nur das, was für Deutschsprachige anders ist.
const laute = [
  { id: 'vokale', titel: 'Die 5 Vokale', kurz: 'a e i o u: immer klar', erklaerung:
    'Spanisch hat nur 5 Vokale, und sie klingen immer gleich: kurz, klar, nie verschluckt. Ein «e» am Wortende wird nie zum deutschen «ə» wie in «Hase». Sprich jeden Vokal deutlich aus.',
    beispiele: [k('casa', 'KA-sa', 'Haus'), k('mesa', 'ME-sa', 'Tisch'), k('noche', 'NO-tsche', 'Nacht'), k('uno', 'U-no', 'eins')] },
  { id: 'h', titel: 'H ist stumm', kurz: 'hola = «ola»', erklaerung:
    'Das H spricht man nie aus. «Hola» klingt wie «ola», «hotel» wie «otel».',
    beispiele: [k('hola', 'O-la', 'hallo'), k('hora', 'O-ra', 'Stunde'), k('hotel', 'o-TEL', 'Hotel')] },
  { id: 'j', titel: 'J und G = «ch» wie in Bach', kurz: 'jugo = «chugo»', erklaerung:
    'J klingt immer wie das «ch» in «Bach». G vor e oder i auch. In Kolumbien ist es eher weich gehaucht, nicht kratzig.',
    beispiele: [k('jugo', 'CHU-go', 'Saft'), k('gente', 'CHEN-te', 'Leute'), k('mujer', 'mu-CHER', 'Frau')] },
  { id: 'll', titel: 'LL und Y = «j»', kurz: 'calle = «kaje»', erklaerung:
    'Doppel-L und Y klingen wie das deutsche «j» in «ja». «Me llamo» = «me jamo».',
    beispiele: [k('calle', 'KA-je', 'Strasse'), k('me llamo', 'me JA-mo', 'ich heisse'), k('yo', 'JO', 'ich')] },
  { id: 'enie', titel: 'Ñ = «nj»', kurz: 'mañana = «manjana»', erklaerung:
    'Das Ñ mit Schlange klingt wie «nj», ähnlich wie in «Champagner».',
    beispiele: [k('mañana', 'ma-NJA-na', 'morgen'), k('año', 'A-njo', 'Jahr'), k('español', 'es-pa-NJOL', 'Spanisch')] },
  { id: 'z', titel: 'C und Z = scharfes S', kurz: 'gracias = «grasias»', erklaerung:
    'Z und C vor e/i spricht man in Lateinamerika wie ein scharfes S, nie gelispelt (das macht nur Spanien) und nie wie das deutsche «z» (ts). Auch das normale S ist immer scharf wie in «Bus».',
    beispiele: [k('gracias', 'GRA-sjas', 'danke'), k('cerveza', 'ser-BE-sa', 'Bier'), k('cinco', 'SIN-ko', 'fünf')] },
  { id: 'r', titel: 'R und RR', kurz: 'pero ≠ perro', erklaerung:
    'Ein einfaches R ist ein kurzer Zungenschlag vorne. RR und R am Wortanfang werden gerollt. Viele Schweizer rollen das R schon von Natur aus; dann hast du es leicht. «Pero» heisst «aber», «perro» heisst «Hund».',
    beispiele: [k('pero', 'PE-ro', 'aber'), k('perro', 'PE-rro', 'Hund'), k('rápido', 'RRA-pi-do', 'schnell')] },
  { id: 'v', titel: 'V = B', kurz: 'vuelo = «buelo»', erklaerung:
    'V und B klingen im Spanischen gleich, beide wie ein weiches B. Zwischen Vokalen sind die Lippen dabei nur fast geschlossen.',
    beispiele: [k('vuelo', 'BWE-lo', 'Flug'), k('viento', 'BJEN-to', 'Wind'), k('volar', 'bo-LAR', 'fliegen')] },
  { id: 'qu', titel: 'QU = k, GUE = g', kurz: 'aquí = «aki»', erklaerung:
    'Bei «qu» und «gue/gui» ist das U stumm. «Que» = «ke», «aquí» = «aki».',
    beispiele: [k('que', 'KE', 'was / dass'), k('aquí', 'a-KI', 'hier'), k('despegue', 'des-PE-ge', 'Start')] },
  { id: 'ch', titel: 'CH = «tsch»', kurz: 'mucho = «mutscho»', erklaerung:
    'Das spanische CH klingt wie «tsch» in «Tschüss».',
    beispiele: [k('mucho', 'MU-tscho', 'viel'), k('ocho', 'O-tscho', 'acht'), k('chévere', 'TSCHE-be-re', 'cool')] },
  { id: 'betonung', titel: 'Die Betonung', kurz: 'wo kommt der Druck hin?', erklaerung:
    'Regel: Endet ein Wort auf Vokal, n oder s, betont man die vorletzte Silbe (HA-blo). Sonst die letzte (ha-BLAR). Ein Akzent-Strich (á é í ó ú) zeigt immer an, wo der Druck hinkommt (es-TA). In der Lautschrift dieser App steht die betonte Silbe in GROSSBUCHSTABEN.',
    beispiele: [k('hablo', 'A-blo', 'ich spreche'), k('hablar', 'a-BLAR', 'sprechen'), k('está', 'es-TA', 'ist'), k('teléfono', 'te-LE-fo-no', 'Telefon')] },
];

// Gespräche: s = die andere Person, d = du. alt = weitere akzeptierte Antworten.
const gespraeche = [
  { id: 'g-cafe', emoji: '☕', titel: 'Im Café', situation: 'Du gehst morgens in eine Panadería und willst einen Kaffee.', schritte: [
    { w: 's', es: '¡Buenos días! ¿Qué le provoca?', de: 'Guten Morgen! Worauf haben Sie Lust?' },
    { w: 'd', es: 'Buenos días. ¿Me regala un tinto, por favor?', l: 'BWE-nos DI-as. me rre-GA-la un TIN-to, por fa-BOR', de: 'Guten Morgen. Einen schwarzen Kaffee, bitte.' },
    { w: 's', es: 'Claro que sí. ¿Algo más?', de: 'Aber klar. Sonst noch etwas?' },
    { w: 'd', es: 'No, gracias. Eso es todo.', l: 'NO, GRA-sjas. E-so es TO-do', de: 'Nein, danke. Das ist alles.' },
    { w: 's', es: 'Listo. Son tres mil pesos.', de: 'Gut. Das macht dreitausend Pesos.' },
    { w: 'd', es: '¿Puedo pagar con tarjeta?', l: 'PWE-do pa-GAR kon tar-CHE-ta', de: 'Kann ich mit Karte zahlen?' },
    { w: 's', es: 'Sí, claro. A la orden.', de: 'Ja, klar. Gern geschehen.' },
    { w: 'd', es: 'Muchas gracias. Chao.', l: 'MU-tschas GRA-sjas. TSCHA-o', de: 'Vielen Dank. Tschüss.' },
  ]},
  { id: 'g-taxi', emoji: '🚕', titel: 'Im Taxi', situation: 'Du steigst in ein Taxi und willst ins Zentrum.', schritte: [
    { w: 's', es: 'Buenas tardes. ¿Para dónde va?', de: 'Guten Tag. Wohin geht\'s?' },
    { w: 'd', es: 'Buenas tardes. Al centro, por favor.', l: 'BWE-nas TAR-des. al SEN-tro, por fa-BOR', de: 'Guten Tag. Ins Zentrum, bitte.' },
    { w: 's', es: 'Listo. ¿Y usted de dónde es?', de: 'Okay. Und woher kommen Sie?' },
    { w: 'd', es: 'Soy de {land}.', l: 'SOI de {land}', de: 'Ich komme {land}.' },
    { w: 's', es: '¡Qué chévere! ¿Y le gusta Colombia?', de: 'Wie cool! Und gefällt Ihnen Kolumbien?' },
    { w: 'd', es: 'Sí, me gusta mucho Colombia.', l: 'SI, me GUS-ta MU-tscho ko-LOM-bja', de: 'Ja, Kolumbien gefällt mir sehr.', alt: ['Sí, me gusta mucho.'] },
    { w: 's', es: 'Bueno, ya llegamos.', de: 'So, wir sind da.' },
    { w: 'd', es: '¿Cuánto le debo?', l: 'KWAN-to le DE-bo', de: 'Was schulde ich Ihnen?' },
    { w: 's', es: 'Son quince mil.', de: 'Das macht fünfzehntausend.' },
    { w: 'd', es: 'Aquí tiene. Muchas gracias.', l: 'a-KI TJE-ne. MU-tschas GRA-sjas', de: 'Hier, bitte. Vielen Dank.' },
  ]},
  { id: 'g-start', emoji: '🪂', titel: 'Kennenlernen am Startplatz', situation: 'Am Startplatz spricht dich ein kolumbianischer Pilot an.', schritte: [
    { w: 's', es: '¡Hola! ¿Usted también vuela?', de: 'Hallo! Fliegen Sie auch?' },
    { w: 'd', es: 'Sí, vuelo en parapente. Me llamo {name}.', l: 'SI, BWE-lo en pa-ra-PEN-te. me JA-mo {name}', de: 'Ja, ich fliege Gleitschirm. Ich heisse {name}.' },
    { w: 's', es: 'Mucho gusto, yo soy Andrés. ¿De dónde es?', de: 'Freut mich, ich bin Andrés. Woher kommen Sie?' },
    { w: 'd', es: 'Mucho gusto. Soy de {land}.', l: 'MU-tscho GUS-to. SOI de {land}', de: 'Freut mich. Ich komme {land}.' },
    { w: 's', es: '¡Bacano! ¿Y cómo ve el viento?', de: 'Super! Und wie finden Sie den Wind?' },
    { w: 'd', es: 'Está perfecto para despegar.', l: 'es-TA per-FEK-to PA-ra des-pe-GAR', de: 'Es ist perfekt zum Starten.' },
    { w: 's', es: '¿Le ayudo con la vela?', de: 'Soll ich Ihnen mit dem Schirm helfen?' },
    { w: 'd', es: 'Sí, por favor. Muchas gracias.', l: 'SI, por fa-BOR. MU-tschas GRA-sjas', de: 'Ja, bitte. Vielen Dank.' },
    { w: 's', es: '¡De una! Buen vuelo.', de: 'Klar doch! Guten Flug.' },
  ]},
  { id: 'g-abholung', emoji: '📱', titel: 'Nach der Landung: Abholung', situation: 'Du bist irgendwo gelandet. Der Fahrer ruft dich an.', schritte: [
    { w: 's', es: '¿Aló? ¿Cómo le fue?', de: 'Hallo? Wie ist es gelaufen?' },
    { w: 'd', es: 'Aterricé bien. Estoy bien.', l: 'a-te-rri-SE BJEN. es-TOI BJEN', de: 'Ich bin gut gelandet. Mir geht es gut.' },
    { w: 's', es: '¡Qué bueno! ¿Dónde está?', de: 'Super! Wo sind Sie?' },
    { w: 'd', es: 'No sé. Le envío mi ubicación.', l: 'NO SE. le en-BI-o mi u-bi-ka-SJON', de: 'Ich weiss nicht. Ich schicke Ihnen meinen Standort.' },
    { w: 's', es: 'Listo, ya la vi. Voy por usted en veinte minutos.', de: 'Okay, gesehen. Ich hole Sie in zwanzig Minuten ab.' },
    { w: 'd', es: 'Perfecto. Muchas gracias.', l: 'per-FEK-to. MU-tschas GRA-sjas', de: 'Perfekt. Vielen Dank.' },
    { w: 's', es: '¿Y qué tal el vuelo?', de: 'Und wie war der Flug?' },
    { w: 'd', es: '¡Qué vuelo tan bueno! Volé dos horas.', l: 'KE BWE-lo TAN BWE-no. bo-LE DOS O-ras', de: 'Was für ein schöner Flug! Ich bin zwei Stunden geflogen.' },
  ]},
  { id: 'g-rettung', emoji: '🛟', titel: 'Wenn du nichts verstehst', situation: 'Eine Verkäuferin redet schnell auf dich ein.', schritte: [
    { w: 's', es: 'Buenas, ¿en qué le puedo colaborar?', de: 'Hallo, womit kann ich Ihnen helfen?' },
    { w: 'd', es: 'Disculpe, hablo poco español.', l: 'dis-KUL-pe, A-blo PO-ko es-pa-NJOL', de: 'Entschuldigung, ich spreche wenig Spanisch.' },
    { w: 's', es: 'Ah, {tranquilo}. ¿Qué necesita?', de: 'Ah, kein Problem. Was brauchen Sie?' },
    { w: 'd', es: '¿Puede hablar más despacio, por favor?', l: 'PWE-de a-BLAR MAS des-PA-sjo, por fa-BOR', de: 'Können Sie bitte langsamer sprechen?' },
    { w: 's', es: 'Claro. ¿Qué… necesita?', de: 'Klar. Was… brauchen Sie?' },
    { w: 'd', es: '¿Dónde está el baño?', l: 'DON-de es-TA el BA-njo', de: 'Wo ist die Toilette?' },
    { w: 's', es: 'Al fondo, a la derecha.', de: 'Ganz hinten, rechts.' },
    { w: 'd', es: 'Muchas gracias. Muy amable.', l: 'MU-tschas GRA-sjas. MUI a-MA-ble', de: 'Vielen Dank. Sehr freundlich.' },
  ]},
];

// Profil: daraus werden {name}, {land}, {beruf}, {dauer}, {tranquilo} in den Sätzen.
// Land: [deutsch, «aus …», spanisch, Lautschrift]
const laender = [
  ['Schweiz', 'aus der Schweiz', 'Suiza', 'SWI-sa'],
  ['Deutschland', 'aus Deutschland', 'Alemania', 'a-le-MA-nja'],
  ['Österreich', 'aus Österreich', 'Austria', 'AUS-trja'],
  ['Italien', 'aus Italien', 'Italia', 'i-TA-lja'],
  ['Frankreich', 'aus Frankreich', 'Francia', 'FRAN-sja'],
  ['Niederlande', 'aus den Niederlanden', 'Holanda', 'o-LAN-da'],
  ['England', 'aus England', 'Inglaterra', 'in-gla-TE-rra'],
  ['Spanien', 'aus Spanien', 'España', 'es-PA-nja'],
  ['USA', 'aus den USA', 'Estados Unidos', 'es-TA-dos u-NI-dos'],
];
// Beruf: [deutsch m, deutsch w, spanisch m, spanisch w, Lautschrift m, Lautschrift w]
const berufe = [
  ['Tontechniker', 'Tontechnikerin', 'técnico de sonido', 'técnica de sonido', 'TEK-ni-ko de so-NI-do', 'TEK-ni-ka de so-NI-do'],
  ['Gleitschirmlehrer', 'Gleitschirmlehrerin', 'instructor de parapente', 'instructora de parapente', 'ins-truk-TOR de pa-ra-PEN-te', 'ins-truk-TO-ra de pa-ra-PEN-te'],
  ['Ingenieur', 'Ingenieurin', 'ingeniero', 'ingeniera', 'in-che-NJE-ro', 'in-che-NJE-ra'],
  ['Informatiker', 'Informatikerin', 'informático', 'informática', 'in-for-MA-ti-ko', 'in-for-MA-ti-ka'],
  ['Elektriker', 'Elektrikerin', 'electricista', 'electricista', 'e-lek-tri-SIS-ta', 'e-lek-tri-SIS-ta'],
  ['Mechaniker', 'Mechanikerin', 'mecánico', 'mecánica', 'me-KA-ni-ko', 'me-KA-ni-ka'],
  ['Schreiner', 'Schreinerin', 'carpintero', 'carpintera', 'kar-pin-TE-ro', 'kar-pin-TE-ra'],
  ['Lehrer', 'Lehrerin', 'profesor', 'profesora', 'pro-fe-SOR', 'pro-fe-SO-ra'],
  ['Arzt', 'Ärztin', 'médico', 'médica', 'ME-di-ko', 'ME-di-ka'],
  ['Pfleger', 'Pflegefachfrau', 'enfermero', 'enfermera', 'en-fer-ME-ro', 'en-fer-ME-ra'],
  ['Koch', 'Köchin', 'cocinero', 'cocinera', 'ko-si-NE-ro', 'ko-si-NE-ra'],
  ['Bauer', 'Bäuerin', 'agricultor', 'agricultora', 'a-gri-kul-TOR', 'a-gri-kul-TO-ra'],
  ['Kaufmann', 'Kauffrau', 'comerciante', 'comerciante', 'ko-mer-SJAN-te', 'ko-mer-SJAN-te'],
  ['Student', 'Studentin', 'estudiante', 'estudiante', 'es-tu-DJAN-te', 'es-tu-DJAN-te'],
  ['pensioniert', 'pensioniert', 'jubilado', 'jubilada', 'chu-bi-LA-do', 'chu-bi-LA-da'],
];
// Aufenthalt: [spanisch, Lautschrift, deutsch]
const dauer = [
  ['una semana', 'U-na se-MA-na', 'eine Woche'],
  ['dos semanas', 'DOS se-MA-nas', 'zwei Wochen'],
  ['tres semanas', 'TRES se-MA-nas', 'drei Wochen'],
  ['un mes', 'un MES', 'einen Monat'],
  ['dos meses', 'DOS ME-ses', 'zwei Monate'],
  ['tres meses', 'TRES ME-ses', 'drei Monate'],
  ['seis meses', 'SEJS ME-ses', 'sechs Monate'],
];

window.INHALT = { themen, laute, gespraeche, profil: { laender, berufe, dauer } };
})();
