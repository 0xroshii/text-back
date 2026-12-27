(globalThis.PACKS = globalThis.PACKS || {})['el-GR'] = (() => {
const GROUPS = ['Starters', 'Everyday & Food', 'Roshi Life', 'Grammar Traps'];
const NAMES = { xiaolin: 'Nikos', friend: 'Elena', customer: 'Customer' };
const CHATS = [
  { id: 'hello', group: 'Starters', who: 'xiaolin', title: 'Say hello', lines: [
    { f: 'Γεια σου!|Yia sou!/Πόσος καιρός!|Pósos kerós!', en: 'Hi! Long time no see!' },
    { m: 'Γεια σου!|Yia sou!/Τι ti/κάνεις; kánis?', en: 'Hi! How are you?', no: 'πού pou' },
    { f: 'Πολύ Polý/καλά, kalá,/εσύ; esý?', en: 'Very well, and you?' },
    { m: 'Καλά kalá/είμαι, íme,/ευχαριστώ! efcharistó!', en: 'I’m good, thanks!', no: 'έχω écho', alt: ['ευχαριστώΚαλάείμαι'] },
    { f: 'Έχεις Échis/πολλή pollí/δουλειά douliá/αυτόν aftón/τον ton/καιρό; keró?', en: 'Have you been busy lately?' },
    { m: 'Ναι, ne,/έχω écho/λίγη lígi/δουλειά. douliá.', en: 'Yes, I have a bit of work.', no: 'πολύ polý' }],
    send: { l: 'Γεια σου!|Yia sou!/Τι ti/κάνεις; kánis?', en: 'Hi! How are you?' } },
  { id: 'learning', group: 'Starters', who: 'xiaolin', title: 'I’m learning Greek', lines: [
    { f: 'Τι Ti/κάνεις kánis/τώρα; tóra?', en: 'What are you doing right now?' },
    { m: 'Μαθαίνω Mathéno/ελληνικά! elliniká!', en: 'I’m learning Greek!', no: 'είμαι íme' },
    { f: 'Σοβαρά; Sovará?/Μπράβο! Brávo!', en: 'Seriously? Awesome!' },
    { m: 'Ευχαριστώ! Efcharistó!/Μιλάω Miláo/λίγο lígo/ελληνικά. elliniká.', en: 'Thanks! I speak a little Greek.', no: 'πολύ polý' },
    { f: 'Μπορώ Boró/να na/σε se/βοηθήσω! voithíso!', en: 'I can help you!' },
    { m: 'Τέλεια! Télia!/Μπορώ Boró/να na/μιλάω miláo/ελληνικά elliniká/μαζί σου;|mazí sou?', en: 'Great! Can I speak Greek with you?', no: 'ότι óti', tip: 'Use να after μπορώ (can) — Greek has no infinitive.' },
    { f: 'Φυσικά! Fysiká!', en: 'Of course!' },
    { m: 'Αν An/κάνω káno/λάθος, láthos,/πες pes/μου. mou.', en: 'If I make a mistake, tell me.', no: 'σου sou' }],
    send: { l: 'Μαθαίνω Mathéno/ελληνικά! elliniká!/Μπορώ Boró/να na/μιλάω miláo/μαζί σου;|mazí sou?', en: 'I’m learning Greek! Can I practise with you?' } },
  { id: 'stuck', group: 'Starters', who: 'friend', title: 'Help, I’m lost', lines: [
    { f: 'Πάμε Páme/σινεμά sinemá/το to/Σαββατοκύριακο; Savvatokýriako?', en: 'Shall we go to the movies this weekend?' },
    { m: 'Συγγνώμη, Syngnómi,/δεν den/κατάλαβα. katálava.', en: 'Sorry, I didn’t understand.', no: 'μην min', alt: ['δενκατάλαβαΣυγγνώμη'] },
    { f: 'Δεν Den/πειράζει! pirázi!', en: 'No problem!' },
    { m: 'Μπορείς Borís/να na/το to/πεις pis/ξανά; xaná?', en: 'Can you say it again?', no: 'τώρα tóra' },
    { f: 'Σινεμά Sinemá/το to/Σαββατοκύριακο; Savvatokýriako?', en: 'Movies this weekend?' },
    { m: 'Πιο Pio/αργά, argá,/παρακαλώ. parakaló.', en: 'Slower, please.', no: 'γρήγορα grígora' },
    { f: 'Σαββατοκύριακο, Savvatokýriako,/ταινία. tenía.', en: 'Weekend, movie.' },
    { m: 'Τι Ti/σημαίνει siméni/αυτή aftí/η i/λέξη; léxi?', en: 'What does this word mean?', no: 'αυτό aftó' },
    { f: 'Σημαίνει Siméni/Σάββατο Sávvato/και ke/Κυριακή. Kyriakí.', en: 'It means Saturday and Sunday.' },
    { m: 'Κατάλαβα, Katálava,/ευχαριστώ! efcharistó!', en: 'Got it, thanks!', no: 'δεν den', alt: ['ευχαριστώΚατάλαβα'] }],
    send: { l: 'Πώς Pós/λέγεται léyete/αυτό aftó/στα sta/ελληνικά; elliniká?', en: 'How do you say this in Greek?' } },
  { id: 'whatsapp', group: 'Starters', who: 'xiaolin', title: 'Add me on WhatsApp', lines: [
    { f: 'Έχεις Échis/WhatsApp; WhatsApp?', en: 'Do you have WhatsApp?' },
    { m: 'Ναι, ne,/σου sou/στέλνω stélno/τον ton/αριθμό μου.|arithmó mou.', en: 'Yes, I’ll send you my number.', no: 'μου mou' },
    { f: 'Τέλεια! Télia!/Η I/φωτογραφία fotografía/σου sou/είναι íne/γάτα; gáta?', en: 'Great! Is your photo a cat?' },
    { m: 'Ναι, ne,/είναι íne/η i/γάτα gáta/μου. mou.', en: 'Yes, that’s my cat.', no: 'ο o', tip: 'γάτα is feminine, so use η.' },
    { f: 'Γράφεις Gráfis/εύκολα éfkola/στα sta/ελληνικά; elliniká?', en: 'Is it easy to type in Greek?' },
    { m: 'Γράφω Gráfo/λίγο lígo/αργά, argá,/αλλά allá/προσπαθώ! prospathó!', en: 'I type a bit slowly, but I’m trying!', no: 'γρήγορα grígora' }],
    send: { l: 'Σου Sou/στέλνω stélno/μήνυμα mínyma/στο sto/WhatsApp! WhatsApp!', en: 'I’ll message you on WhatsApp!' } },
  { id: 'coffee', group: 'Everyday & Food', who: 'friend', title: 'Coffee & frappé', lines: [
    { f: 'Είμαι Íme/στο sto/καφέ. kafé./Θέλεις Thélis/κάτι; káti?', en: 'I’m at the café. Do you want anything?' },
    { m: 'Θέλω Thélo/έναν énan/φρέντο εσπρέσο,|fréndo espréso,/μέτριο. métrio.', en: 'I’d like a freddo espresso, medium sweet.', no: 'ένα éna', tip: 'καφές / φρέντο is masculine: έναν.' },
    { f: 'Με Me/γάλα gála/ή í/σκέτο; skéto?', en: 'With milk or plain?' },
    { m: 'Με Me/λίγο lígo/γάλα, gála,/ευχαριστώ! efcharistó!', en: 'With a little milk, thanks!', no: 'χωρίς chorís' },
    { f: 'Θέλεις Thélis/και ke/ένα éna/νερό; neró?', en: 'Do you want a water too?' },
    { m: 'Ναι, ne,/ένα éna/κρύο krýo/νερό, neró,/παρακαλώ. parakaló.', en: 'Yes, a cold water, please.', no: 'μία mía' },
    { f: 'Κάνει Káni/τέσσερα téssera/ευρώ. evró.', en: 'That’s four euros.' },
    { m: 'Ευχαριστώ! Efcharistó!/Εγώ Egó/πληρώνω pliróno/σήμερα! símera!', en: 'Thanks! I’m paying today!', no: 'αύριο ávrio' }],
    send: { l: 'Θέλω Thélo/έναν énan/καφέ kafé/μέτριο, métrio,/παρακαλώ. parakaló.', en: 'I’d like a medium-sweet coffee, please.' } },
  { id: 'dinner', group: 'Everyday & Food', who: 'friend', title: 'Dinner plans', lines: [
    { f: 'Πεινάς; Pinás?/Πάμε Páme/για yia/φαγητό; fayitó?', en: 'Are you hungry? Shall we grab food?' },
    { m: 'Ναι, ne,/πεινάω pináo/πολύ! polý!', en: 'Yes, I’m really hungry!', no: 'λίγο lígo' },
    { f: 'Τι Ti/σου sou/αρέσει arési/να na/τρως; tros?', en: 'What do you like to eat?' },
    { m: 'Μου Mou/αρέσει arési/το to/σουβλάκι souvláki/και ke/η i/χωριάτικη. choriátiki.', en: 'I like souvlaki and Greek salad.', no: 'σου sou', alt: ['Μουαρέσειηχωριάτικηκαιτοσουβλάκι'] },
    { f: 'Ξέρω Xéro/μια mia/πολύ polý/καλή kalí/ταβέρνα. tavérna.', en: 'I know a really good taverna.' },
    { m: 'Πάμε Páme/μαζί mazí/απόψε! apópse!', en: 'Let’s go together tonight!', no: 'χθες chthes' },
    { f: 'Σου Sou/αρέσουν arésoun/τα ta/καυτερά; kafterá?', en: 'Do you like spicy food?' },
    { m: 'Λίγο, Lígo,/αλλά allá/όχι óchi/πολύ polý/καυτερό. kafteró.', en: 'A little, but not too spicy.', no: 'μην min' }],
    send: { l: 'Πάμε Páme/για yia/φαγητό fayitó/απόψε; apópse?', en: 'Shall we go for food tonight?' } },
  { id: 'plans', group: 'Everyday & Food', who: 'friend', title: 'Plan a call', lines: [
    { f: 'Έχεις Échis/χρόνο chróno/αύριο; ávrio?', en: 'Are you free tomorrow?' },
    { m: 'Αύριο Ávrio/το απόγευμα|to apóyevma/έχω écho/χρόνο. chróno.', en: 'I have time tomorrow afternoon.', no: 'χθες chthes' },
    { f: 'Ωραία! Oréa!/Μπορούμε Boroúme/να na/μιλήσουμε; milísoume?', en: 'Nice! Can we talk?' },
    { m: 'Ναι, ne,/τι ώρα|ti óra/να na/μιλήσουμε; milísoume?', en: 'Yes, what time shall we talk?', no: 'πού pou' },
    { f: 'Στις Stis/πέντε pénde/είναι íne/εντάξει; endáxi?', en: 'Is five o’clock okay?' },
    { m: 'Στις Stis/πέντε pénde/είναι íne/τέλεια! télia!/Τα λέμε|Ta léme/αύριο! ávrio!', en: 'Five is perfect! Talk tomorrow!', no: 'χθες chthes' }],
    send: { l: 'Έχεις Échis/χρόνο chróno/το to/Σαββατοκύριακο; Savvatokýriako?', en: 'Are you free this weekend?' } },
  { id: 'bye', group: 'Everyday & Food', who: 'xiaolin', title: 'Say goodnight', lines: [
    { f: 'Είναι Íne/αργά argá/τώρα. tóra./Πάω Páo/για yia/ύπνο. ýpno.', en: 'It’s late now. I’m going to sleep.' },
    { m: 'Εντάξει, Endáxi,/καλή kalí/ξεκούραση! xekoúrasi!', en: 'Okay, get good rest!', no: 'δουλειά douliá' },
    { f: 'Χάρηκα Chárika/πολύ polý/που pou/μιλήσαμε! milísame!', en: 'So glad we chatted!' },
    { m: 'Κι εγώ|Ki egó/χάρηκα chárika/πολύ! polý!', en: 'I’m really glad too!', no: 'εσύ esý' },
    { f: 'Ευχαριστώ Efcharistó/για yia/το to/μήνυμα! mínyma!/Καληνύχτα! Kalinýchta!', en: 'Thanks for texting! Good night!' },
    { m: 'Ευχαριστώ Efcharistó/για yia/τη ti/βοήθεια. voíthia./Καληνύχτα! Kalinýchta!', en: 'Thanks for the help. Good night!', no: 'τον ton' }],
    send: { l: 'Ευχαριστώ Efcharistó/για yia/τη ti/βοήθεια! voíthia!/Καληνύχτα! Kalinýchta!', en: 'Thanks for the help! Good night!' } },
  { id: 'hawaii', group: 'Roshi Life', who: 'xiaolin', title: 'News from Hawaii', lines: [
    { f: 'Μόλις Mólis/τελείωσα telíosa/τη δουλειά.|ti douliá./Πού Poú/μένεις; ménis?', en: 'Just finished work. Where do you live?' },
    { m: 'Μένω Méno/στη sti/Χαβάη. Chavái.', en: 'I live in Hawaii.', no: 'στον ston', tip: 'Χαβάη is feminine: στη Χαβάη.' },
    { f: 'Τι ώρα|Ti óra/είναι íne/εκεί ekí/τώρα; tóra?', en: 'What time is it there now?' },
    { m: 'Εδώ Edó/είναι íne/πρωί. proí./Τι ώρα|Ti óra/είναι íne/στην stin/Αθήνα; Athína?', en: 'It’s morning here. What time is it in Athens?', no: 'εκεί ekí' },
    { f: 'Εδώ Edó/είναι íne/βράδυ. vrády./Πώς Pós/είναι íne/ο o/καιρός; kerós?', en: 'It’s evening here. How’s the weather?' },
    { m: 'Έχει Échi/ήλιο! ílio!/Μου Mou/λείπει lípi/η i/Ελλάδα! Elláda!', en: 'It’s sunny! I miss Greece!', no: 'σου sou' }],
    send: { l: 'Πώς Pós/είναι íne/ο o/καιρός kerós/στην stin/Αθήνα Athína/σήμερα; símera?', en: 'How’s the weather in Athens today?' } },
  { id: 'pets', group: 'Roshi Life', who: 'friend', title: 'Cat photos', lines: [
    { f: 'Έχεις Échis/κατοικίδια; katikídia?', en: 'Do you have pets?' },
    { m: 'Ναι, ne,/έχω écho/δύο dýo/γάτες. gátes.', en: 'Yes, I have two cats.', no: 'ένα éna' },
    { f: 'Δείξε Díxe/μου mou/φωτογραφία! fotografía!', en: 'Show me a photo!' },
    { m: 'Οριστέ! Oristé!/Είναι Íne/πολύ polý/γλυκές glykés/και ke/τεμπέλες. tembéles.', en: 'Here! They’re super cute and lazy.', no: 'μικρός mikrós' },
    { f: 'Αχ, Ach,/τι ti/όμορφες! ómorfes!/Σου Sou/αρέσουν arésoun/οι i/σκύλοι; skýli?', en: 'Aw, how pretty! Do you like dogs?' },
    { m: 'Μου Mou/αρέσουν, arésoun,/αλλά allá/δεν den/έχω écho/σκύλο. skýlo.', en: 'I like them, but I don’t have a dog.', no: 'μην min' }],
    send: { l: 'Έχω Écho/δύο dýo/γάτες, gátes,/είναι íne/πολύ polý/γλυκές! glykés!', en: 'I have two cats, they’re so cute!' } },
  { id: 'delivery', group: 'Roshi Life', who: 'customer', title: 'Your food is here', lines: [
    { f: 'Γεια σου,|Yia sou,/έρχεται érchete/το to/φαγητό; fayitó?', en: 'Hi, is the food coming?' },
    { m: 'Έρχομαι Érchome/τώρα, tóra,/είμαι íme/στον ston/δρόμο. drómo.', en: 'Coming now, I’m on the way.', no: 'στην stin' },
    { f: 'Εντάξει, Endáxi,/μένω méno/στον ston/τρίτο tríto/όροφο. órofo.', en: 'Okay, I live on the third floor.' },
    { m: 'Συγγνώμη, Syngnómi,/δεν den/βρίσκω vrísko/την tin/είσοδο. ísodo.', en: 'Sorry, I can’t find the entrance.', no: 'μην min' },
    { f: 'Κατεβαίνω Katevéno/εγώ egó/τώρα. tóra.', en: 'I’ll come down now.' },
    { m: 'Δεν Den/χρειάζεται, chriázete,/τη ti/βρήκα! vríka!', en: 'No need, I found it!', no: 'βρίσκω vrísko', tip: 'βρίσκω = finding/looking. βρήκα = found.' },
    { f: 'Πού Poú/το to/άφησες; áfises?', en: 'Where did you leave it?' },
    { m: 'Άφησα Áfisa/το to/φαγητό fayitó/στην stin/πόρτα. pórta.', en: 'I left the food at the door.', no: 'στον ston' }],
    send: { l: 'Άφησα Áfisa/το to/φαγητό fayitó/στην stin/πόρτα. pórta.', en: 'I left the food at the door.' } },
  { id: 'tech', group: 'Roshi Life', who: 'xiaolin', title: 'What do you do?', lines: [
    { f: 'Τι Ti/δουλειά douliá/κάνεις; kánis?', en: 'What work do you do?' },
    { m: 'Φτιάχνω Ftiáchno/μια mia/εφαρμογή efarmogí/με me/τεχνητή νοημοσύνη.|technití noimosýni.', en: 'I’m building an AI app.', no: 'ένας énas' },
    { f: 'Τι ωραία!|Ti oréa!/Είναι Íne/δύσκολο; dýskolo?', en: 'How cool! Is it hard?' },
    { m: 'Λίγο Lígo/δύσκολο, dýskolo,/αλλά allá/πολύ polý/ενδιαφέρον. endiaféron.', en: 'A bit hard, but very interesting.', no: 'εύκολο éfkolo' },
    { f: 'Δουλεύεις Doulévis/από apó/το to/σπίτι; spíti?', en: 'Do you work from home?' },
    { m: 'Ναι, ne,/δουλεύω doulévo/από apó/το to/σπίτι spíti/στον ston/υπολογιστή. ypologistí.', en: 'Yes, I work from home on the computer.', no: 'στην stin' }],
    send: { l: 'Δουλεύω Doulévo/από apó/το to/σπίτι spíti/στον ston/υπολογιστή. ypologistí.', en: 'I work from home on my computer.' } },
  { id: 'den-min', group: 'Grammar Traps', who: 'friend', title: 'Not vs Don’t: δεν or μην?', lines: [
    { f: 'Πίνεις Pínis/καφέ; kafé?', en: 'Do you drink coffee?' },
    { m: 'Δεν Den/πίνω píno/καφέ, kafé,/πίνω píno/τσάι. tsái.', en: 'I don’t drink coffee, I drink tea.', no: 'μην min', tip: 'Use δεν for normal negative statements.' },
    { f: 'Πήγες Píyes/χθες chthes/στο sto/γυμναστήριο; yimnastírio?', en: 'Did you go to the gym yesterday?' },
    { m: 'Δεν Den/πήγα píga/χθες, chthes,/έβρεχε. évreche.', en: 'I didn’t go yesterday, it was raining.', no: 'μην min', tip: 'Past statements also take δεν.' },
    { f: 'Συγγνώμη Syngnómi/που pou/άργησα! árgisa!', en: 'Sorry I’m late!' },
    { m: 'Μην Min/ανησυχείς, anisychís,/είναι íne/εντάξει! endáxi!', en: 'Don’t worry, it’s fine!', no: 'δεν den', tip: 'Use μην for commands (“don’t...”).' },
    { f: 'Φεύγουμε Févgoume/στις stis/οκτώ; októ?', en: 'Are we leaving at eight?' },
    { m: 'Ναι, ne,/θέλω thélo/να na/μην min/αργήσουμε! argísoume!', en: 'Yes, I don’t want us to be late!', no: 'δεν den', tip: 'After να, always negate with μην, never δεν.' }],
    send: { l: 'Μην Min/ανησυχείς, anisychís,/είναι íne/εντάξει! endáxi!', en: 'Don’t worry, it’s okay!' } },
  { id: 'gender', group: 'Grammar Traps', who: 'friend', title: 'Agreement: ένας, μία or ένα?', lines: [
    { f: 'Τι Ti/θα tha/πάρετε; párete?', en: 'What will you have?' },
    { m: 'Θέλω Thélo/έναν énan/καφέ, kafé,/παρακαλώ. parakaló.', en: 'I’d like a coffee, please.', no: 'μία mía', tip: 'καφές is masculine -> object form έναν.' },
    { f: 'Και Ke/για yia/φαγητό; fayitó?', en: 'And for food?' },
    { m: 'Μία Mía/σαλάτα, saláta,/παρακαλώ. parakaló.', en: 'One salad, please.', no: 'ένα éna', tip: 'σαλάτα ends in -α -> feminine μία.' },
    { f: 'Θέλετε Thélete/νερό; neró?', en: 'Would you like water?' },
    { m: 'Ναι, ne,/ένα éna/μεγάλο megálo/νερό. neró.', en: 'Yes, one large water.', no: 'ένας énas', tip: 'νερό ends in -ο -> neuter ένα.' },
    { f: 'Πώς Pós/είναι íne/το to/φαγητό; fayitó?', en: 'How’s the food?' },
    { m: 'Αυτό Aftó/το to/φαγητό fayitó/είναι íne/πολύ polý/νόστιμο! nóstimo!', en: 'This food is delicious!', no: 'αυτή aftí', tip: 'Neuter φαγητό matches αυτό and νόστιμο.' }],
    send: { l: 'Αυτό Aftó/το to/φαγητό fayitó/είναι íne/πολύ polý/νόστιμο! nóstimo!', en: 'This food is delicious!' } },
  { id: 'na-subjunctive', group: 'Grammar Traps', who: 'xiaolin', title: 'Using να: want to & can', lines: [
    { f: 'Τι Ti/θέλεις thélis/να na/κάνουμε kánoume/σήμερα; símera?', en: 'What do you want to do today?' },
    { m: 'Θέλω Thélo/να na/πάω páo/στην stin/παραλία. paralía.', en: 'I want to go to the beach.', no: 'ότι óti', tip: 'θέλω + να + verb (no infinitive in Greek).' },
    { f: 'Μπορείς Borís/να na/έρθεις érthis/αύριο; ávrio?', en: 'Can you come tomorrow?' },
    { m: 'Ναι, ne,/μπορώ boró/να na/έρθω értho/αύριο! ávrio!', en: 'Yes, I can come tomorrow!', no: 'θα tha', tip: 'μπορώ + να + verb (verb conjugates for “I”).' },
    { f: 'Θα Tha/μείνεις mínis/κι άλλο;|ki állo?', en: 'Will you stay longer?' },
    { m: 'Όχι, Óchi,/πρέπει prépi/να na/φύγω fýgo/τώρα. tóra.', en: 'No, I have to leave now.', no: 'θα tha', tip: 'πρέπει + να + verb = must / have to.' },
    { f: 'Πεινάς; Pinás?', en: 'Hungry?' },
    { m: 'Ναι! Ne!/Πάμε Páme/να na/φάμε! fáme!', en: 'Yes! Let’s go eat!', no: 'ότι óti', tip: 'πάμε + να + verb = let’s go do...' }],
    send: { l: 'Θέλω Thélo/να na/πάω páo/στην stin/παραλία. paralía.', en: 'I want to go to the beach.' } },
  { id: 'mou-poso', group: 'Grammar Traps', who: 'xiaolin', title: 'μου/σου & πόσο κάνει', lines: [
    { f: 'Σου Sou/αρέσει arési/η i/Αθήνα; Athína?', en: 'Do you like Athens?' },
    { m: 'Μου Mou/αρέσει arési/πάρα πολύ!|pára polý!', en: 'I love it!', no: 'σου sou', tip: 'μου αρέσει = I like (literally “it pleases me”).' },
    { f: 'Έχεις Échis/τις tis/φωτογραφίες; fotografíes?', en: 'Do you have the photos?' },
    { m: 'Ναι, ne,/σου sou/στέλνω stélno/τώρα! tóra!', en: 'Yes, I’m sending them to you now!', no: 'μου mou', tip: 'σου before the verb = to you.' },
    { f: 'Αυτό Aftó/το to/βιβλίο vivlío/είναι íne/ωραίο. oréo.', en: 'This book is nice.' },
    { m: 'Πόσο Póso/κάνει káni/αυτό; aftó?', en: 'How much does this cost?', no: 'πόσα pósa', tip: 'πόσο κάνει = how much does it cost (singular).' },
    { f: 'Κάνει Káni/δέκα déka/ευρώ. evró./Τελειώσαμε; Teliósame?', en: 'It’s ten euros. Are we done?' },
    { m: 'Μου Mou/δίνεις dínis/τον ton/λογαριασμό, logariasmó,/παρακαλώ; parakaló?', en: 'Could you give me the bill, please?', no: 'σου sou' }],
    send: { l: 'Πόσο Póso/κάνει káni/αυτό, aftó,/παρακαλώ; parakaló?', en: 'How much is this, please?' } }
];
const ASK = 'Hey! I’m learning Greek. Can I text you a line in Greek now and then? Please correct me when I get it wrong.';
const STUCK = [
  { l: 'Συγγνώμη, Syngnómi,/δεν den/κατάλαβα katálava/το to/μήνυμα. mínyma.', en: 'Sorry, I didn’t understand your message.' },
  { l: 'Συγγνώμη, Syngnómi,/δεν den/κατάλαβα. katálava.', en: 'Sorry, I didn’t understand.' },
  { l: 'Μπορείς Borís/να na/το to/πεις pis/ξανά; xaná?', en: 'Can you say it again?' },
  { l: 'Πιο Pio/αργά, argá,/παρακαλώ. parakaló.', en: 'Slower, please.' },
  { l: 'Τι Ti/σημαίνει siméni/αυτή aftí/η i/λέξη; léxi?', en: 'What does this word mean?' },
  { l: 'Το To/είπα ípa/σωστά; sostá?', en: 'Did I say that right?' },
  { l: 'Μισό Misó/λεπτό, leptó,/παρακαλώ. parakaló.', en: 'One moment, please.' }
];
const MEANS = Object.fromEntries('Γεια σου=hi, hello|Τι=what|κάνεις=you do / are doing|πού=where|Καλά=well, good|είμαι=I am|ευχαριστώ=thanks|έχω=I have|Ναι=yes|λίγη=a little (fem.)|δουλειά=work|πολύ=very, much|Μαθαίνω=I learn|ελληνικά=Greek|Ευχαριστώ=thanks|Μιλάω=I speak|λίγο=a little|Τέλεια=great, perfect|Μπορώ=I can|να=(to / subjunctive)|μιλάω=I speak|μαζί σου=with you|ότι=that (statement)|Αν=if|κάνω=I make, do|λάθος=mistake|πες=tell (imperative)|μου=to me, my|σου=to you, your|Συγγνώμη=sorry|δεν=not (facts)|κατάλαβα=I understood|μην=don’t (command/να)|Μπορείς=you can|το=it, the (neut.)|πεις=you say|ξανά=again|τώρα=now|Πιο=more|αργά=slowly, late|παρακαλώ=please|γρήγορα=fast|σημαίνει=means|αυτή=this (fem.)|η=the (fem.)|λέξη=word|αυτό=this (neut.)|Κατάλαβα=I understood|στέλνω=I send|τον=the (masc. obj.)|αριθμό μου=my number|είναι=is, are|γάτα=cat|ο=the (masc.)|Γράφω=I write|αλλά=but|προσπαθώ=I try|Θέλω=I want|έναν=a (masc. obj.)|φρέντο εσπρέσο=freddo espresso|μέτριο=medium sweet|ένα=a, one (neut.)|Με=with|γάλα=milk|χωρίς=without|κρύο=cold|νερό=water|μία=a, one (fem.)|Εγώ=I|πληρώνω=I pay|σήμερα=today|αύριο=tomorrow|πεινάω=I’m hungry|Μου=to me|αρέσει=pleases (I like)|σουβλάκι=souvlaki|και=and|χωριάτικη=Greek salad|Πάμε=let’s go|μαζί=together|απόψε=tonight|χθες=yesterday|Λίγο=a little|όχι=no, not|καυτερό=spicy|Αύριο=tomorrow|το απόγευμα=in the afternoon|χρόνο=time|τι ώρα=what time|μιλήσουμε=we talk|Στις=at (time)|πέντε=five|τέλεια=perfect|Τα λέμε=see you, talk soon|Εντάξει=okay|καλή=good (fem.)|ξεκούραση=rest|Κι εγώ=me too|χάρηκα=I was glad|εσύ=you|για=for|τη=the / it (fem.)|βοήθεια=help|Καληνύχτα=good night|Μένω=I live|στη=in the (fem.)|Χαβάη=Hawaii|στον=at/in the (masc.)|Εδώ=here|πρωί=morning|Τι ώρα=what time|στην=in/at the (fem.)|Αθήνα=Athens|εκεί=there|Έχει=it has (weather)|ήλιο=sun|λείπει=is missing (I miss)|Ελλάδα=Greece|δύο=two|γάτες=cats|Οριστέ=here you go|Είναι=they are, it is|γλυκές=sweet, cute (fem. pl.)|τεμπέλες=lazy (fem. pl.)|μικρός=small (masc.)|αρέσουν=please (plural)|σκύλο=dog|Έρχομαι=I’m coming|δρόμο=road, way|βρίσκω=I find|την=the (fem. obj.)|είσοδο=entrance|Δεν=not (facts)|χρειάζεται=it’s needed|βρήκα=I found|Άφησα=I left|φαγητό=food|πόρτα=door|Φτιάχνω=I make, build|μια=a (fem.)|εφαρμογή=app|με=with|τεχνητή νοημοσύνη=AI|ένας=a (masc.)|δύσκολο=hard|ενδιαφέρον=interesting|εύκολο=easy|δουλεύω=I work|από=from|σπίτι=home|υπολογιστή=computer|πίνω=I drink|καφέ=coffee|τσάι=tea|πήγα=I went|έβρεχε=it was raining|Μην=don’t|ανησυχείς=you worry|εντάξει=okay|θέλω=I want|αργήσουμε=we are late|Μία=one (fem.)|σαλάτα=salad|μεγάλο=large (neut.)|Αυτό=this (neut.)|νόστιμο=delicious (neut.)|πάω=I go|παραλία=beach|μπορώ=I can|έρθω=I come|θα=will|Όχι=no|πρέπει=must, have to|φύγω=I leave|φάμε=we eat|πάρα πολύ=very much|Πόσο=how much|κάνει=costs, does|πόσα=how many|δίνεις=you give|λογαριασμό=bill, check|μήνυμα=message|είπα=I said|σωστά=correctly|Μισό=half|λεπτό=minute'.split('|').map(x => x.split('=')));
const words = l => l.split('/').map(w => { const i = w.includes('|') ? w.indexOf('|') : w.indexOf(' '); return { hz: w.slice(0, i), py: w.slice(i + 1) }; });
const bare = s => s.replace(/[，。！？“”«»;,.\!?]/g, '');
const text = l => words(l).map(w => w.hz).join(' ');
const rom = l => words(l).map(w => w.py).join(' ').replace(/(^|[.!?] )(“?)(\p{Ll})/gu, (_, a, q, c) => a + q + c.toUpperCase());
const goodToKnow = '<p>To type Greek on iPhone, add a keyboard in Settings, General, Keyboard: Greek. Long-press a vowel to add the stress mark (τόνος), like <b>ά, έ, ό</b>.</p><p>Modern Greek uses <b>;</b> as a question mark (like <b>Τι κάνεις;</b>), though friends also use <b>?</b> in casual texts.</p>';
const PACK = {
  lang: 'el-GR', langName: 'Greek', scriptLang: 'el-GR', romLang: 'el-Latn',
  manifest: 'audio/manifest-el.json', pasteHint: 'WhatsApp, Instagram, or Messages',
  voiceMatch: vs => vs.find(v => /el[-_]GR/i.test(v.lang)) || vs.find(v => /^el\b/i.test(v.lang)) || null,
  GROUPS, NAMES, CHATS, STUCK, ASK, MEANS, words, bare, text, rom, goodToKnow
};
if (typeof module !== 'undefined') module.exports = PACK;
return PACK;
})();
