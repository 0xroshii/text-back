(globalThis.PACKS = globalThis.PACKS || {})['th-TH'] = (() => {
const GROUPS = ['Starters', 'Everyday & Food', 'Roshi Life', 'Grammar Traps'];
const NAMES = { xiaolin: 'Nong Lin', friend: 'May', customer: 'Customer' };
const CHATS = [
  { id: 'hello', group: 'Starters', who: 'xiaolin', title: 'Say hello', lines: [
    { f: 'สวัสดีครับ sà-wàt-dii khráp!/ไม่ได้เจอกันนานเลย mâi dâai jəə kan naan ləəi!', en: 'Hi! Long time no see!' },
    { m: 'สวัสดีครับ sà-wàt-dii khráp!/สบายดี sà-baai-dii/ไหม mái?', en: 'Hi! How are you?', no: 'หรือยัง rʉ̌ʉ yang' },
    { f: 'สบายดีครับ sà-baai-dii khráp,/คุณ khun/ล่ะ lâ?', en: 'I’m good, and you?' },
    { m: 'ผม phǒm/ก็ kɔ̂ɔ/สบายดี sà-baai-dii/ขอบคุณครับ khɔ̀ɔp-khun khráp!', en: 'I’m good too, thanks!', no: 'เป็น pen', alt: ['ขอบคุณครับผมก็สบายดี'] },
    { f: 'ช่วงนี้ chûang-níi/ยุ่ง yûng/ไหม mái?', en: 'Have you been busy lately?' },
    { m: 'ยุ่ง yûng/นิดหน่อย nít-nɔ̀i/ครับ khráp.', en: 'A bit busy.', no: 'มาก mâak' }],
    send: { l: 'สวัสดีครับ sà-wàt-dii khráp!/ช่วงนี้ chûang-níi/สบายดี sà-baai-dii/ไหม mái?', en: 'Hi! Have you been doing well lately?' } },
  { id: 'learning', group: 'Starters', who: 'xiaolin', title: 'I’m learning Thai', lines: [
    { f: 'ทำ tham/อะไร à-rai/อยู่ yùu/ครับ khráp?', en: 'What are you doing?' },
    { m: 'ผม phǒm/กำลัง kam-lang/เรียน rian/ภาษาไทย phaa-sǎa thai.', en: 'I’m studying Thai.', no: 'เป็น pen', tip: 'กำลัง + verb = doing it right now.' },
    { f: 'จริงเหรอ jing rɔ̌ɔ!/เก่งมาก kèng mâak/เลย ləəi!', en: 'Really? That’s awesome!' },
    { m: 'ขอบคุณครับ khɔ̀ɔp-khun khráp!/ผม phǒm/พูด phûut/ได้ dâai/นิดหน่อย nít-nɔ̀i.', en: 'Thanks! I can speak a little.', no: 'มาก mâak' },
    { f: 'ผม phǒm/ช่วย chûai/คุณ khun/ได้ dâai/นะ ná.', en: 'I can help you.' },
    { m: 'ดีจัง dii jang!/คุย khui/ภาษาไทย phaa-sǎa thai/กับ kàp/คุณ khun/ได้ dâai/ไหม mái?', en: 'Great! Can I chat with you in Thai?', no: 'หรือยัง rʉ̌ʉ yang' },
    { f: 'ได้เลย dâai ləəi!', en: 'Of course!' },
    { m: 'ถ้า thâa/ผม phǒm/พูดผิด phûut phìt,/ช่วย chûai/บอก bɔ̀ɔk/หน่อย nɔ̀i/นะ ná.', en: 'If I say something wrong, please tell me.', no: 'ไหม mái' }],
    send: { l: 'ผม phǒm/กำลัง kam-lang/เรียน rian/ภาษาไทย phaa-sǎa thai./คุย khui/ภาษาไทย phaa-sǎa thai/กับ kàp/คุณ khun/ได้ dâai/ไหม mái?', en: 'I’m studying Thai. Can I chat with you in Thai?' } },
  { id: 'stuck', group: 'Starters', who: 'friend', title: 'Help, I’m lost', lines: [
    { f: 'เสาร์อาทิตย์นี้ sǎo aa-thít níi/ไป pai/ดู duu/หนัง nǎng/กัน kan/ไหม mái?', en: 'Want to go see a movie this weekend?' },
    { m: 'ขอโทษนะ khɔ̌ɔ-thôot ná,/ผม phǒm/ฟัง fang/ไม่เข้าใจ mâi khâo-jai.', en: 'Sorry, I didn’t understand.', no: 'ไม่ได้ mâi dâai', alt: ['ผมฟังไม่เข้าใจขอโทษนะ'] },
    { f: 'ไม่เป็นไร mâi pen rai!', en: 'No problem!' },
    { m: 'พูด phûut/อีกที ìik thii/ได้ dâai/ไหม mái?', en: 'Could you say it again?', no: 'แล้ว lɛ́ɛo' },
    { f: 'เสาร์อาทิตย์นี้ sǎo aa-thít níi/ไป pai/ดูหนัง duu nǎng/กัน kan/ไหม mái?', en: 'See a movie this weekend?' },
    { m: 'พูด phûut/ช้าๆ cháa-cháa/หน่อย nɔ̀i/ได้ dâai/ไหม mái?', en: 'Could you speak a bit slower?', no: 'เร็ว reo' },
    { f: 'เสาร์อาทิตย์ sǎo aa-thít,/ดูหนัง duu nǎng.', en: 'Weekend, watch a movie.' },
    { m: 'คำนี้ kham níi/แปลว่า plɛɛ wâa/อะไร à-rai?', en: 'What does this word mean?', no: 'ที่ไหน thîi-nǎi' },
    { f: 'หมายถึง mǎai-thʉ̌ng/วันเสาร์ wan-sǎo/กับ kàp/วันอาทิตย์ wan-aa-thít.', en: 'It means Saturday and Sunday.' },
    { m: 'เข้าใจแล้ว khâo-jai lɛ́ɛo,/ขอบคุณนะ khɔ̀ɔp-khun ná!', en: 'I get it now, thanks!', no: 'ไหม mái', alt: ['ขอบคุณนะเข้าใจแล้ว'] }],
    send: { l: 'คำนี้ kham níi/ภาษาไทย phaa-sǎa thai/พูด phûut/ยังไง yang-ngai?', en: 'How do you say this in Thai?' } },
  { id: 'line', group: 'Starters', who: 'xiaolin', title: 'Add me on LINE', lines: [
    { f: 'แอด ɛ̀t/ไลน์ laai/กัน kan/ไหม mái?', en: 'Want to add each other on LINE?' },
    { m: 'ได้เลย dâai ləəi!/เดี๋ยว dǐao/ผม phǒm/สแกน sà-kɛɛn/ให้ hâi.', en: 'Sure! I’ll scan yours.', no: 'ไหม mái' },
    { f: 'แอดแล้วนะ ɛ̀t lɛ́ɛo ná./รูปโปรไฟล์ rûup proo-faai/เป็น pen/แมว mɛɛo/เหรอ rɔ̌ɔ?', en: 'Added! Is your profile photo a cat?' },
    { m: 'ใช่ châi,/นั่น nân/แมว mɛɛo/ของผม khɔ̌ɔng phǒm.', en: 'Yes, that’s my cat.', no: 'ผม phǒm', tip: 'ของผม = mine / my.' },
    { f: 'พิมพ์ phim/ภาษาไทย phaa-sǎa thai/ได้ dâai/ไหม mái?', en: 'Can you type in Thai?' },
    { m: 'ได้ dâai/นิดหน่อย nít-nɔ̀i,/แต่ tɛ̀ɛ/พิมพ์ phim/ช้า cháa/มาก mâak.', en: 'A little, but I type very slowly.', no: 'เร็ว reo' },
    { f: 'ไม่เป็นไร mâi pen rai,/ส่ง sòng/เสียง sǐang/มา maa/ก็ kɔ̂ɔ/ได้ dâai.', en: 'No problem, voice notes are fine too.' }],
    send: { l: 'แอด ɛ̀t/ไลน์ laai/กัน kan/ไหม mái?', en: 'Want to add each other on LINE?' } },
  { id: 'food', group: 'Everyday & Food', who: 'friend', title: 'Have you eaten?', lines: [
    { f: 'กินข้าว kin khâao/หรือยัง rʉ̌ʉ yang?', en: 'Have you eaten yet?', tip: 'Friends in Thailand ask this as a warm hello.' },
    { m: 'กิน kin/แล้ว lɛ́ɛo,/คุณ khun/ล่ะ lâ?', en: 'I’ve eaten, and you?', no: 'ไหม mái' },
    { f: 'ยังเลย yang ləəi./ชอบ chɔ̂ɔp/กิน kin/อะไร à-rai?', en: 'Not yet. What do you like to eat?' },
    { m: 'ผม phǒm/ชอบ chɔ̂ɔp/กิน kin/ผัดไทย phàt thai/กับ kàp/ก๋วยเตี๋ยว kǔai-tǐao.', en: 'I like to eat pad thai and noodles.', no: 'เป็น pen', alt: ['ผมชอบกินก๋วยเตี๋ยวกับผัดไทย'] },
    { f: 'มี mii/ร้าน ráan/อร่อย à-rɔ̀i/อยู่ yùu/ใกล้ๆ klâi-klâi.', en: 'There’s a tasty spot nearby.' },
    { m: 'ไป pai/กิน kin/ด้วยกัน dûai-kan/ไหม mái?', en: 'Want to go eat together?', no: 'แล้ว lɛ́ɛo' },
    { f: 'ไปสิ pai sì!/กิน kin/เผ็ด phèt/ได้ dâai/ไหม mái?', en: 'Let’s go! Can you eat spicy food?' },
    { m: 'ได้ dâai,/แต่ tɛ̀ɛ/ไม่ mâi/เผ็ด phèt/มาก mâak.', en: 'Yes, but not too spicy.', no: 'ไม่ได้ mâi dâai' }],
    send: { l: 'กินข้าว kin khâao/หรือยัง rʉ̌ʉ yang?', en: 'Have you eaten yet? (Friendly Thai hello)' } },
  { id: 'boba', group: 'Everyday & Food', who: 'friend', title: 'Bubble tea run', lines: [
    { f: 'อยู่ yùu/ร้าน ráan/ชานม chaa nom/แล้ว lɛ́ɛo./เอา ao/อะไร à-rai/ดี dii?', en: 'I’m at the milk tea shop. What do you want?' },
    { m: 'ขอ khɔ̌ɔ/ชานม chaa nom/สอง sɔ̌ɔng/แก้ว kɛ̂ɛo/นะ ná.', en: 'Two milk teas, please.', no: 'ตัว tua', tip: 'Noun + number + classifier (แก้ว for cups).' },
    { f: 'เอา ao/เย็น yen/หรือ rʉ̌ʉ/ร้อน rɔ́ɔn?', en: 'Iced or hot?' },
    { m: 'เอา ao/เย็น yen,/หวาน wǎan/น้อย nɔ́ɔi,/ขอบคุณนะ khɔ̀ɔp-khun ná!', en: 'Iced, less sweet, thanks!', no: 'มาก mâak' },
    { f: 'เอา ao/กาแฟ kaa-fɛɛ/ด้วย dûai/ไหม mái?', en: 'Want coffee too?' },
    { m: 'ไม่เอา mâi ao/กาแฟ kaa-fɛɛ./ขอ khɔ̌ɔ/น้ำ náam/หนึ่ง nʉ̀ng/ขวด khùat.', en: 'No coffee. One bottle of water, please.', no: 'แก้ว kɛ̂ɛo' },
    { f: 'ทั้งหมด tháng-mòt/ร้อยยี่สิบ rɔ́ɔi yîi-sìp/บาท bàat./อร่อย à-rɔ̀i/มาก mâak!', en: '120 baht total. It’s really good!' },
    { m: 'ถูก thùuk/และ lɛ́/อร่อย à-rɔ̀i!/เดี๋ยว dǐao/ผม phǒm/โอนเงิน oon ngən/ให้ hâi.', en: 'Cheap and tasty! I’ll transfer you the money.', no: 'แพง phɛɛng' }],
    send: { l: 'ขอ khɔ̌ɔ/ชานม chaa nom/เย็น yen,/หวาน wǎan/น้อย nɔ́ɔi/หนึ่ง nʉ̀ng/แก้ว kɛ̂ɛo.', en: 'One iced milk tea, less sweet, please.' } },
  { id: 'plans', group: 'Everyday & Food', who: 'friend', title: 'Weekend plans', lines: [
    { f: 'พรุ่งนี้ phrûng-níi/ว่าง wâang/ไหม mái?', en: 'Are you free tomorrow?' },
    { m: 'พรุ่งนี้ phrûng-níi/บ่าย bàai/ว่าง wâang/ครับ khráp.', en: 'I’m free tomorrow afternoon.', no: 'เมื่อวาน mʉ̂a-waan' },
    { f: 'ดีเลย dii ləəi!/โทร thoo/คุย khui/กัน kan/นะ ná.', en: 'Great! Let’s have a call.' },
    { m: 'ได้ dâai,/กี่โมง kìi moong/ดี dii?', en: 'Sure, what time works?', no: 'อะไร à-rai' },
    { f: 'บ่ายสามโมง bàai sǎam moong/โอเค oo-khee/ไหม mái?', en: 'Is 3 PM okay?' },
    { m: 'บ่ายสามโมง bàai sǎam moong/ได้เลย dâai ləəi,/พรุ่งนี้ phrûng-níi/คุยกัน khui kan!', en: '3 PM works, talk tomorrow!', no: 'เมื่อวาน mʉ̂a-waan' }],
    send: { l: 'เสาร์อาทิตย์นี้ sǎo aa-thít níi/ว่าง wâang/ไหม mái?', en: 'Are you free this weekend?' } },
  { id: 'bye', group: 'Everyday & Food', who: 'xiaolin', title: 'How was your day?', lines: [
    { f: 'วันนี้ wan-níi/เป็น pen/ยังไง yang-ngai/บ้าง bâang?', en: 'How was your day?' },
    { m: 'วันนี้ wan-níi/เหนื่อย nʉ̀ai/นิดหน่อย nít-nɔ̀i.', en: 'A bit tired today.', no: 'มาก mâak' },
    { f: 'งาน ngaan/เยอะ yə́/เหรอ rɔ̌ɔ?', en: 'Lots of work?' },
    { m: 'ใช่ châi,/วันนี้ wan-níi/งาน ngaan/เยอะ yə́/มาก mâak.', en: 'Yes, so much work today.', no: 'น้อย nɔ́ɔi' },
    { f: 'พักผ่อน phák-phɔ̀n/เยอะๆ yə́-yə́/นะ ná./ดึกแล้ว dʉ̀k lɛ́ɛo!', en: 'Get plenty of rest. It’s late!' },
    { m: 'ขอบคุณ khɔ̀ɔp-khun/ที่ thîi/ช่วย chûai/สอน sɔ̌ɔn/ภาษาไทย phaa-sǎa thai./ฝันดีนะ fǎn dii ná!', en: 'Thanks for helping teach me Thai. Good night!', no: 'เรียน rian' }],
    send: { l: 'วันนี้ wan-níi/เป็น pen/ยังไง yang-ngai/บ้าง bâang?', en: 'How was your day?' } },
  { id: 'hawaii', group: 'Roshi Life', who: 'xiaolin', title: 'News from Hawaii', lines: [
    { f: 'เพิ่ง phə̂ng/เลิกงาน lə̂ək ngaan/เลย ləəi./อยู่ yùu/ที่ไหน thîi-nǎi?', en: 'Just got off work. Where are you?' },
    { m: 'ผม phǒm/อยู่ yùu/ฮาวาย haa-waai/ครับ khráp.', en: 'I’m in Hawaii.', no: 'เป็น pen', tip: 'Use อยู่ for location, not เป็น.' },
    { f: 'ที่ฮาวาย thîi haa-waai/อากาศ aa-kàat/ดี dii/ไหม mái?', en: 'Is the weather nice in Hawaii?' },
    { m: 'อากาศ aa-kàat/ดี dii/มาก mâak,/แต่ tɛ̀ɛ/คิดถึง khít-thʉ̌ng/กรุงเทพ krung-thêep!', en: 'Great weather, but I miss Bangkok!', no: 'ไป pai' },
    { f: 'จะ jà/กลับ klàp/มา maa/เมื่อไหร่ mʉ̂a-rài?', en: 'When are you coming back?' },
    { m: 'ยัง yang/ไม่รู้ mâi rúu/เลย ləəi.', en: 'I don’t know yet.', no: 'ไม่ได้ mâi dâai' }],
    send: { l: 'ที่กรุงเทพ thîi krung-thêep/อากาศ aa-kàat/เป็น pen/ยังไง yang-ngai?', en: 'How’s the weather in Bangkok?' } },
  { id: 'pets', group: 'Roshi Life', who: 'friend', title: 'Cat photos', lines: [
    { f: 'คุณ khun/เลี้ยง líang/สัตว์เลี้ยง sàt-líang/ไหม mái?', en: 'Do you have pets?' },
    { m: 'มี mii,/ผม phǒm/มี mii/แมว mɛɛo/สอง sɔ̌ɔng/ตัว tua.', en: 'Yes, I have two cats.', no: 'อัน an', tip: 'ตัว is the classifier for animals.' },
    { f: 'ส่ง sòng/รูป rûup/มา maa/ดู duu/หน่อย nɔ̀i!', en: 'Send me a photo!' },
    { m: 'ตัวนี้ tua níi/พี่ชาย phîi-chaai,/ตัวนั้น tua nán/น้องสาว nɔ́ɔng-sǎao.', en: 'This one is big brother, that one is little sister.', no: 'อันนี้ an níi', alt: ['ตัวนั้นน้องสาวตัวนี้พี่ชาย'] },
    { f: 'น่ารัก nâa-rák/มาก mâak!', en: 'So cute!' },
    { m: 'ขอบคุณนะ khɔ̀ɔp-khun ná!/น่ารัก nâa-rák/แต่ tɛ̀ɛ/ขี้เกียจ khîi-kìat/มาก mâak.', en: 'Thanks! Cute, but super lazy.', no: 'เร็ว reo' },
    { f: 'แล้ว lɛ́ɛo/มี mii/หมา mǎa/ไหม mái?', en: 'Do you have a dog too?' },
    { m: 'ชอบ chɔ̂ɔp/นะ ná,/แต่ tɛ̀ɛ/ไม่มี mâi mii/หมา mǎa.', en: 'I like them, but I don’t have a dog.', no: 'ไม่ได้ mâi dâai' }],
    send: { l: 'ผม phǒm/มี mii/แมว mɛɛo/สอง sɔ̌ɔng/ตัว tua,/น่ารัก nâa-rák/มาก mâak!', en: 'I have two cats. They’re so cute!' } },
  { id: 'delivery', group: 'Roshi Life', who: 'customer', title: 'Your food is here', lines: [
    { f: 'สวัสดีครับ sà-wàt-dii khráp,/อาหาร aa-hǎan/ใกล้ klâi/ถึง thʉ̌ng/หรือยัง rʉ̌ʉ yang?', en: 'Hi, is my food almost here?' },
    { m: 'ใกล้ klâi/ถึง thʉ̌ng/แล้ว lɛ́ɛo/ครับ khráp,/กำลัง kam-lang/ไป pai.', en: 'Almost there, on my way.', no: 'ไหม mái' },
    { f: 'ผม phǒm/อยู่ yùu/ตึก tʉ̀k/บี bii/ชั้น chán/สาม sǎam.', en: 'I’m in Building B, third floor.' },
    { m: 'ขอโทษครับ khɔ̌ɔ-thôot khráp,/ผม phǒm/หา hǎa/ตึก tʉ̀k/ไม่เจอ mâi jəə.', en: 'Sorry, I can’t find the building.', no: 'ไม่ได้ mâi dâai' },
    { f: 'เดี๋ยว dǐao/ผม phǒm/ลง long/ไป pai/รับ ráp/นะ ná.', en: 'I’ll come down to grab it.' },
    { m: 'ไม่ต้อง mâi tɔ̂ng/ครับ khráp,/เจอ jəə/แล้ว lɛ́ɛo!', en: 'No need, I found it!', no: 'หา hǎa', tip: 'หา = look for. เจอ = find.' },
    { f: 'วาง waang/ไว้ wái/ไหน nǎi/ครับ khráp?', en: 'Where did you leave it?' },
    { m: 'วาง waang/อาหาร aa-hǎan/ไว้ wái/หน้าประตู nâa prà-tuu/แล้ว lɛ́ɛo/ครับ khráp.', en: 'I left the food by the door.', no: 'กำลัง kam-lang' }],
    send: { l: 'วาง waang/อาหาร aa-hǎan/ไว้ wái/หน้าประตู nâa prà-tuu/แล้ว lɛ́ɛo/ครับ khráp.', en: 'I left the food by the door.' } },
  { id: 'tech', group: 'Roshi Life', who: 'xiaolin', title: 'What do you do?', lines: [
    { f: 'คุณ khun/ทำ tham/งาน ngaan/อะไร à-rai/ครับ khráp?', en: 'What work do you do?' },
    { m: 'ผม phǒm/กำลัง kam-lang/ทำ tham/โปรเจกต์ proo-jèk/เอไอ ee-ai.', en: 'I’m working on an AI project.', no: 'เป็น pen' },
    { f: 'เจ๋ง jěng/มาก mâak!/ยาก yâak/ไหม mái?', en: 'So cool! Is it hard?' },
    { m: 'ยาก yâak/นิดหน่อย nít-nɔ̀i,/แต่ tɛ̀ɛ/สนุก sà-nùk/มาก mâak.', en: 'A bit hard, but really fun.', no: 'เหนื่อย nʉ̀ai' },
    { f: 'ทำ tham/งาน ngaan/ที่บ้าน thîi bâan/ทุกวัน thúk wan/เหรอ rɔ̌ɔ?', en: 'Do you work from home every day?' },
    { m: 'ใช่ châi,/เขียนโค้ด khǐan khóot/ที่บ้าน thîi bâan/ทุกวัน thúk wan.', en: 'Yes, I write code at home every day.', no: 'เมื่อวาน mʉ̂a-waan' }],
    send: { l: 'ผม phǒm/เขียนโค้ด khǐan khóot/ที่บ้าน thîi bâan/ทุกวัน thúk wan.', en: 'I write code at home every day.' } },
  { id: 'mai-daai', group: 'Grammar Traps', who: 'friend', title: 'Not vs Can’t: ไม่ or ไม่ได้?', lines: [
    { f: 'ดื่ม dʉ̀ʉm/กาแฟ kaa-fɛɛ/ไหม mái?', en: 'Do you drink coffee?' },
    { m: 'ผม phǒm/ไม่ mâi/ดื่ม dʉ̀ʉm/กาแฟ kaa-fɛɛ,/ดื่ม dʉ̀ʉm/ชา chaa.', en: 'I don’t drink coffee, I drink tea.', no: 'ไม่ได้ mâi dâai', tip: 'ไม่ negates habits and preferences.' },
    { f: 'เมื่อวาน mʉ̂a-waan/ไป pai/ยิม yim/ไหม mái?', en: 'Did you go to the gym yesterday?' },
    { m: 'เมื่อวาน mʉ̂a-waan/ไม่ได้ mâi dâai/ไป pai,/ฝนตก fǒn tòk.', en: 'I didn’t go yesterday, it rained.', no: 'ไม่ mâi', tip: 'ไม่ได้ + verb = didn’t happen (past negation).' },
    { f: 'เย็นนี้ yen níi/ไป pai/ด้วยกัน dûai-kan/ได้ dâai/ไหม mái?', en: 'Can you come along this evening?' },
    { m: 'วันนี้ wan-níi/ไป pai/ไม่ได้ mâi dâai,/ต้อง tɔ̂ng/ทำงาน tham ngaan.', en: 'I can’t go today, I have to work.', no: 'ไม่ mâi', tip: 'Verb + ไม่ได้ = cannot do it.' },
    { f: 'ร้านนี้ ráan níi/แพง phɛɛng/ไหม mái?', en: 'Is this place expensive?' },
    { m: 'ไม่ mâi/แพง phɛɛng/เลย ləəi!', en: 'Not expensive at all!', no: 'ไม่ได้ mâi dâai', tip: 'ไม่ + adjective (never ไม่ได้ before adjectives).' }],
    send: { l: 'วันนี้ wan-níi/ไป pai/ไม่ได้ mâi dâai,/ต้อง tɔ̂ng/ทำงาน tham ngaan.', en: 'I can’t make it today, I have to work.' } },
  { id: 'classifiers', group: 'Grammar Traps', who: 'friend', title: 'Counting: ตัว, แก้ว or อัน?', lines: [
    { f: 'สั่ง sàng/กาแฟ kaa-fɛɛ/กี่ kìi/แก้ว kɛ̂ɛo?', en: 'How many coffees are you ordering?' },
    { m: 'เอา ao/กาแฟเย็น kaa-fɛɛ yen/สอง sɔ̌ɔng/แก้ว kɛ̂ɛo.', en: 'Two iced coffees.', no: 'อัน an', tip: 'แก้ว counts drinks in cups/glasses.' },
    { f: 'แล้ว lɛ́ɛo/ขนม khà-nǒm/อันไหน an nǎi/ดี dii?', en: 'And which snack?' },
    { m: 'ขอ khɔ̌ɔ/อันนี้ an níi/สอง sɔ̌ɔng/อัน an.', en: 'Two of this one, please.', no: 'ตัว tua', tip: 'อัน is the general classifier for small items.' },
    { f: 'เพื่อน phʉ̂an/คุณ khun/มี mii/แมว mɛɛo/กี่ kìi/ตัว tua?', en: 'How many cats does your friend have?' },
    { m: 'เขา kháo/มี mii/แมว mɛɛo/สาม sǎam/ตัว tua.', en: 'They have three cats.', no: 'แก้ว kɛ̂ɛo', tip: 'ตัว counts animals and clothes.' },
    { f: 'เอา ao/ถุง thǔng/เล็ก lék/หรือ rʉ̌ʉ/ใหญ่ yài?', en: 'Small or large bag?' },
    { m: 'ขอ khɔ̌ɔ/อัน an/ใหญ่ yài/หน่อย nɔ̀i/นะ ná.', en: 'The bigger one, please.', no: 'ตัว tua', tip: 'Classifier + adjective = “the [adj] one”.' }],
    send: { l: 'ขอ khɔ̌ɔ/อันนี้ an níi/หนึ่ง nʉ̀ng/อัน an/ครับ khráp.', en: 'One of these, please.' } },
  { id: 'laeo-kamlang', group: 'Grammar Traps', who: 'xiaolin', title: 'Now vs Already: กำลัง or แล้ว?', lines: [
    { f: 'ทำ tham/อะไร à-rai/อยู่ yùu?', en: 'What are you up to?' },
    { m: 'ผม phǒm/กำลัง kam-lang/กินข้าว kin khâao.', en: 'I’m eating right now.', no: 'แล้ว lɛ́ɛo', tip: 'กำลัง comes before the verb for right now.' },
    { f: 'กิน kin/เสร็จ sèt/หรือยัง rʉ̌ʉ yang?', en: 'Finished eating yet?' },
    { m: 'กิน kin/เสร็จ sèt/แล้ว lɛ́ɛo!', en: 'Finished already!', no: 'กำลัง kam-lang', tip: 'แล้ว goes at the end for completed / already.' },
    { f: 'ออก ɔ̀ɔk/มา maa/หรือยัง rʉ̌ʉ yang?', en: 'Have you left yet?' },
    { m: 'กำลัง kam-lang/ไป pai,/ใกล้ klâi/ถึง thʉ̌ng/แล้ว lɛ́ɛo!', en: 'On my way, almost there!', no: 'ไม่ได้ mâi dâai' },
    { f: 'ข้างนอก khâang-nɔ̂ɔk/ฝน fǒn/ตก tòk/ไหม mái?', en: 'Is it raining outside?' },
    { m: 'ฝนตก fǒn tòk/แล้ว lɛ́ɛo!', en: 'It started raining!', no: 'กำลัง kam-lang', tip: 'แล้ว also marks a new state: “now / started to”.' }],
    send: { l: 'กำลัง kam-lang/ไป pai,/ใกล้ klâi/ถึง thʉ̌ng/แล้ว lɛ́ɛo!', en: 'On my way, almost there!' } },
  { id: 'rue-plao', group: 'Grammar Traps', who: 'xiaolin', title: 'Questions: ไหม or หรือเปล่า?', lines: [
    { f: 'ร้านนี้ ráan níi/อร่อย à-rɔ̀i/ไหม mái?', en: 'Is this place tasty?' },
    { m: 'อร่อย à-rɔ̀i/มาก mâak!/คุณ khun/ชอบ chɔ̂ɔp/ไหม mái?', en: 'Super tasty! Do you like it?', no: 'หรือยัง rʉ̌ʉ yang', tip: 'ไหม asks a neutral yes/no question.' },
    { f: 'ชอบมาก chɔ̂ɔp mâak!/เมื่อวาน mʉ̂a-waan/คุณ khun/นอนดึก nɔɔn dʉ̀k/เหรอ rɔ̌ɔ?', en: 'Love it! Did you stay up late last night?' },
    { m: 'ใช่ châi,/วันนี้นอนพอ wan-níi nɔɔn phɔɔ/หรือเปล่า rʉ̌ʉ plàao?', en: 'Yes—did you get enough sleep today?', no: 'หรือยัง rʉ̌ʉ yang', tip: 'หรือเปล่า checks “...or not?” (often about facts).' },
    { f: 'นอนพอ nɔɔn phɔɔ/แล้ว lɛ́ɛo./แล้ว lɛ́ɛo/คุณ khun/เหนื่อย nʉ̀ai/หรือเปล่า rʉ̌ʉ plàao?', en: 'Enough sleep! Are you tired or not?' },
    { m: 'ไม่ mâi/เหนื่อย nʉ̀ai/ครับ khráp./คุณ khun/กินข้าว kin khâao/หรือยัง rʉ̌ʉ yang?', en: 'Not tired. Have you eaten yet?', no: 'ไหม mái', tip: 'หรือยัง asks “yet?” (expecting it to happen).' },
    { f: 'ยังเลย yang ləəi./ไป pai/กิน kin/กัน kan/เถอะ thə̀!', en: 'Not yet. Let’s go eat!' },
    { m: 'ไป pai/เลย ləəi!/คุณ khun/พร้อม phrɔ́ɔm/หรือเปล่า rʉ̌ʉ plàao?', en: 'Let’s go! Ready or not?', no: 'กำลัง kam-lang' }],
    send: { l: 'วันนี้ wan-níi/เหนื่อย nʉ̀ai/หรือเปล่า rʉ̌ʉ plàao?', en: 'Are you tired today?' } }
];
const ASK = 'Hey! I’m learning Thai. Can I text you a line in Thai now and then? Please correct me when I get it wrong.';
const STUCK = [
  { l: 'ขอโทษนะ khɔ̌ɔ-thôot ná,/ผม phǒm/อ่าน àan/ไม่เข้าใจ mâi khâo-jai.', en: 'Sorry, I didn’t understand your text.' },
  { l: 'ขอโทษนะ khɔ̌ɔ-thôot ná,/ผม phǒm/ฟัง fang/ไม่เข้าใจ mâi khâo-jai.', en: 'Sorry, I didn’t understand what you said.' },
  { l: 'พูด phûut/อีกที ìik thii/ได้ dâai/ไหม mái?', en: 'Could you say it again?' },
  { l: 'พูด phûut/ช้าๆ cháa-cháa/หน่อย nɔ̀i/ได้ dâai/ไหม mái?', en: 'Could you speak a bit slower?' },
  { l: 'คำนี้ kham níi/แปลว่า plɛɛ wâa/อะไร à-rai?', en: 'What does this word mean?' },
  { l: 'ผม phǒm/พูด phûut/ถูก thùuk/ไหม mái?', en: 'Did I say that right?' },
  { l: 'รอ rɔɔ/แป๊บหนึ่ง pɛ́p nʉ̀ng/นะ ná.', en: 'One moment, please.' }
];
const MEANS = Object.fromEntries('สวัสดีครับ=hello (polite)|สบายดี=doing well|ไหม=(yes/no question)|หรือยัง=yet?|ผม=I, me (male/neutral)|ก็=also, then|ขอบคุณครับ=thank you|เป็น=to be (noun)|ยุ่ง=busy|นิดหน่อย=a little bit|ครับ=(polite ending)|มาก=very, a lot|กำลัง=doing right now|เรียน=study|ภาษาไทย=Thai language|พูด=speak, say|ได้=can|ดีจัง=awesome!|คุย=chat|กับ=with|คุณ=you|ถ้า=if|พูดผิด=say it wrong|ช่วย=help, please|บอก=tell|หน่อย=a bit (softener)|นะ=(friendly particle)|ขอโทษนะ=sorry|ฟัง=listen, hear|ไม่เข้าใจ=don’t understand|ไม่ได้=didn’t; can’t|อีกที=again, one more time|แล้ว=already, now|ช้าๆ=slowly|เร็ว=fast|คำนี้=this word|แปลว่า=means|อะไร=what|ที่ไหน=where|เข้าใจแล้ว=understand now|ขอบคุณนะ=thanks!|ได้เลย=sure, no problem|เดี๋ยว=in a moment|สแกน=scan|ให้=for (you)|ใช่=yes, right|นั่น=that|แมว=cat|ของผม=my, mine|แต่=but|พิมพ์=type|ช้า=slow|กิน=eat|ล่ะ=and …?|ชอบ=like|ผัดไทย=pad thai|ก๋วยเตี๋ยว=noodles|ไป=go|ด้วยกัน=together|ไม่=not|เผ็ด=spicy|ขอ=may I have|ชานม=milk tea|สอง=two|แก้ว=(cup classifier)|ตัว=(animal classifier)|เอา=want, take|เย็น=iced, cold|หวาน=sweet|น้อย=less, little|ไม่เอา=don’t want|กาแฟ=coffee|น้ำ=water|หนึ่ง=one|ขวด=(bottle classifier)|ถูก=cheap; correct|และ=and|อร่อย=tasty|โอนเงิน=transfer money|แพง=expensive|พรุ่งนี้=tomorrow|ว่าง=free|บ่าย=afternoon|เมื่อวาน=yesterday|กี่โมง=what time|ดี=good, works|บ่ายสามโมง=3 PM|คุยกัน=chat together|วันนี้=today|เหนื่อย=tired|งาน=work|เยอะ=a lot|ขอบคุณ=thank you|ที่=that, for|สอน=teach|ฝันดีนะ=good night|อยู่=be at, live|ฮาวาย=Hawaii|อากาศ=weather|คิดถึง=miss|กรุงเทพ=Bangkok|ยัง=still, yet|ไม่รู้=don’t know|เลย=at all, really|มี=have|อัน=(thing classifier)|ตัวนี้=this (animal)|พี่ชาย=older brother|ตัวนั้น=that (animal)|น้องสาว=younger sister|อันนี้=this one|น่ารัก=cute|ขี้เกียจ=lazy|หมา=dog|ไม่มี=don’t have|ใกล้=close, almost|ถึง=arrive|ขอโทษครับ=sorry (polite)|หา=look for|ตึก=building|ไม่เจอ=can’t find|ไม่ต้อง=no need|เจอ=found|วาง=put, place|อาหาร=food|ไว้=leave (in place)|หน้าประตู=at the door|ทำ=do, make|โปรเจกต์=project|เอไอ=AI|ยาก=hard|สนุก=fun|เขียนโค้ด=write code|ที่บ้าน=at home|ทุกวัน=every day|ดื่ม=drink|ชา=tea|ฝนตก=it rained / rains|ต้อง=must, have to|ทำงาน=work|กาแฟเย็น=iced coffee|เขา=he, she, they|สาม=three|ใหญ่=big|กินข้าว=eat a meal|เสร็จ=finished|วันนี้นอนพอ=slept enough today|หรือเปล่า=…or not?|พร้อม=ready|อ่าน=read|รอ=wait|แป๊บหนึ่ง=a second'.split('|').map(x => x.split('=')));
const words = l => l.split('/').map(w => { const i = w.includes('|') ? w.indexOf('|') : w.indexOf(' '); return { hz: w.slice(0, i), py: w.slice(i + 1) }; });
const bare = s => s.replace(/[，。！？“”«»;,.\!?]/g, '');
const text = l => words(l).reduce((s, w, i, a) => !i ? w.hz : s + (/[,.!?]$/.test(a[i - 1].py) ? ' ' : '') + w.hz, '');
const rom = l => words(l).map(w => w.py).join(' ').replace(/(^|[.!?] )(“?)([a-zà-öø-ÿ])/gi, (_, a, q, c) => a + q + c.toUpperCase());
const goodToKnow = '<p>To type Thai on iPhone, add a keyboard in Settings, General, Keyboard: Thai. You can also copy phrases straight from here into LINE.</p><p>Polite endings in Thai depend on speaker: men usually add <b>ครับ (khráp)</b> and women add <b>ค่ะ (khâ)</b> in statements or <b>คะ (khá)</b> in questions.</p>';
const PACK = {
  lang: 'th-TH', langName: 'Thai', scriptLang: 'th-TH', romLang: 'th-Latn',
  manifest: 'audio/manifest-th.json', pasteHint: 'LINE, Instagram, or Messages',
  voiceMatch: vs => vs.find(v => /th[-_]TH/i.test(v.lang)) || vs.find(v => /^th\b/i.test(v.lang)) || null,
  GROUPS, NAMES, CHATS, STUCK, ASK, MEANS, words, bare, text, rom, goodToKnow
};
if (typeof module !== 'undefined') module.exports = PACK;
return PACK;
})();
