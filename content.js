// A line is words split by "/", each "characters pinyin". f = your friend's message, m = your reply.
// no = a wrong tile, alt = other correct word orders (characters only).
const CHATS = [
  { id: 'hello', title: 'Say hello', lines: [
    { f: '你好！ nǐ hǎo!/好久不见！ hǎojiǔ bú jiàn!', en: 'Hi! Long time no see!' },
    { m: '好久不见！ hǎojiǔ bú jiàn!/你 nǐ/好 hǎo/吗？ ma?', en: 'Long time no see! How are you?', no: '呢 ne' },
    { f: '我 wǒ/很 hěn/好， hǎo,/你 nǐ/呢？ ne?', en: 'I’m good, and you?' },
    { m: '我 wǒ/也 yě/很 hěn/好， hǎo,/谢谢！ xièxie!', en: 'I’m good too, thanks!', no: '是 shì', alt: ['谢谢我也很好'] },
    { f: '你 nǐ/最近 zuìjìn/忙 máng/吗？ ma?', en: 'Have you been busy lately?' },
    { m: '我 wǒ/有点儿 yǒudiǎnr/忙。 máng.', en: 'I’m a bit busy.', no: '一点儿 yìdiǎnr' }],
    send: { l: '你好！ nǐ hǎo!/好久不见！ hǎojiǔ bú jiàn!/你 nǐ/最近 zuìjìn/忙 máng/吗？ ma?', en: 'Hi! Long time no see! Have you been busy lately?' } },
  { id: 'learning', title: 'I’m learning Chinese', lines: [
    { f: '你 nǐ/在 zài/做 zuò/什么？ shénme?', en: 'What are you doing?' },
    { m: '我 wǒ/在 zài/学 xué/中文。 Zhōngwén.', en: 'I’m studying Chinese.', no: '是 shì' },
    { f: '真的 zhēnde/吗？ ma?/你的 nǐde/中文 Zhōngwén/很 hěn/好！ hǎo!', en: 'Really? Your Chinese is good!' },
    { m: '谢谢！ xièxie!/我 wǒ/会 huì/说 shuō/一点儿 yìdiǎnr/中文。 Zhōngwén.', en: 'Thanks! I can speak a little Chinese.', no: '有点儿 yǒudiǎnr', alt: ['我会说一点儿中文谢谢'] },
    { f: '我 wǒ/可以 kěyǐ/帮 bāng/你。 nǐ.', en: 'I can help you.' },
    { m: '太好了！ tài hǎo le!/我 wǒ/可以 kěyǐ/用 yòng/中文 Zhōngwén/跟 gēn/你 nǐ/聊天儿 liáotiānr/吗？ ma?', en: 'Great! Can I chat with you in Chinese?', alt: ['太好了我可以跟你用中文聊天儿吗'] },
    { f: '当然 dāngrán/可以！ kěyǐ!', en: 'Of course you can!' },
    { m: '如果 rúguǒ/我 wǒ/说错了， shuōcuò le,/请 qǐng/告诉 gàosu/我。 wǒ.', en: 'If I say something wrong, please tell me.', no: '吗 ma', alt: ['请告诉我如果我说错了'] }],
    send: { l: '我 wǒ/在 zài/学 xué/中文。 Zhōngwén./我 wǒ/可以 kěyǐ/用 yòng/中文 Zhōngwén/跟 gēn/你 nǐ/聊天儿 liáotiānr/吗？ ma?', en: 'I’m studying Chinese. Can I chat with you in Chinese?' } },
  { id: 'stuck', title: 'Help, I’m lost', lines: [
    { f: '周末 zhōumò/我们 wǒmen/去 qù/看 kàn/电影 diànyǐng/吧！ ba!', en: 'Let’s go see a movie this weekend!' },
    { m: '不好意思， bù hǎoyìsi,/我 wǒ/没 méi/听懂。 tīngdǒng.', en: 'Sorry, I didn’t understand.', no: '不 bù', alt: ['我没听懂不好意思'] },
    { f: '没关系！ méi guānxi!', en: 'No problem!' },
    { m: '请 qǐng/再 zài/说 shuō/一遍。 yí biàn.', en: 'Please say it again.', no: '也 yě' },
    { f: '周末 zhōumò/去 qù/看 kàn/电影， diànyǐng,/好 hǎo/吗？ ma?', en: 'Go see a movie this weekend, OK?' },
    { m: '请 qǐng/说 shuō/慢 màn/一点儿。 yìdiǎnr.', en: 'Please speak a little slower.', no: '快 kuài', alt: ['请慢一点儿说'] },
    { f: '周末， zhōumò,/看 kàn/电影。 diànyǐng.', en: 'Weekend, see a movie.' },
    { m: '“周末” “zhōumò”/是 shì/什么 shénme/意思？ yìsi?', en: 'What does “zhōumò” mean?', no: '哪儿 nǎr' },
    { f: '就是 jiùshì/星期六 xīngqīliù/和 hé/星期天。 xīngqītiān.', en: 'It’s Saturday and Sunday.' },
    { m: '我 wǒ/懂了， dǒng le,/谢谢你！ xièxie nǐ!', en: 'I get it now, thank you!', no: '吗 ma', alt: ['谢谢你我懂了'] }],
    send: { l: '“Weekend” “Weekend”/用 yòng/中文 Zhōngwén/怎么 zěnme/说？ shuō?', en: 'How do you say “weekend” in Chinese? (Swap in any English word.)' } },
  { id: 'food', title: 'Have you eaten?', lines: [
    { f: '你 nǐ/吃饭 chīfàn/了 le/吗？ ma?', en: 'Have you eaten?', tip: 'Friends often ask this as a warm hello.' },
    { m: '我 wǒ/吃了， chī le,/你 nǐ/呢？ ne?', en: 'I’ve eaten, and you?', no: '吗 ma' },
    { f: '还 hái/没有。 méiyǒu./你 nǐ/喜欢 xǐhuan/吃 chī/什么？ shénme?', en: 'Not yet. What do you like to eat?' },
    { m: '我 wǒ/喜欢 xǐhuan/吃 chī/面条 miàntiáo/和 hé/饺子。 jiǎozi.', en: 'I like to eat noodles and dumplings.', no: '是 shì', alt: ['我喜欢吃饺子和面条'] },
    { f: '我 wǒ/知道 zhīdào/一家 yì jiā/很 hěn/好 hǎo/的 de/饭馆。 fànguǎn.', en: 'I know a really good restaurant.' },
    { m: '我们 wǒmen/一起 yìqǐ/去 qù/吧！ ba!', en: 'Let’s go together!', no: '吗 ma' },
    { f: '好啊！ hǎo a!/你 nǐ/能 néng/吃 chī/辣的 là de/吗？ ma?', en: 'Sure! Can you eat spicy food?' },
    { m: '能， néng,/但是 dànshì/不要 bú yào/太 tài/辣。 là.', en: 'Yes, but not too spicy.', no: '很 hěn' }],
    send: { l: '你 nǐ/吃饭 chīfàn/了 le/吗？ ma?', en: 'Have you eaten? (A friendly hello)' } },
  { id: 'plans', title: 'Plan a call', lines: [
    { f: '你 nǐ/明天 míngtiān/有空 yǒu kòng/吗？ ma?', en: 'Are you free tomorrow?' },
    { m: '我 wǒ/明天 míngtiān/下午 xiàwǔ/有空。 yǒu kòng.', en: 'I’m free tomorrow afternoon.', no: '是 shì', alt: ['明天下午我有空'] },
    { f: '太好了！ tài hǎo le!/我们 wǒmen/打 dǎ/电话 diànhuà/吧。 ba.', en: 'Great! Let’s have a call.' },
    { m: '好， hǎo,/我们 wǒmen/几点 jǐ diǎn/打 dǎ/电话？ diànhuà?', en: 'OK, what time shall we call?', no: '什么 shénme' },
    { f: '三点， sān diǎn,/可以 kěyǐ/吗？ ma?', en: 'Three o’clock, OK?' },
    { m: '三点 sān diǎn/可以， kěyǐ,/明天 míngtiān/聊！ liáo!', en: 'Three works. Talk tomorrow!', no: '昨天 zuótiān' }],
    send: { l: '你 nǐ/周末 zhōumò/有空 yǒu kòng/吗？ ma?/我们 wǒmen/打 dǎ/电话 diànhuà/吧！ ba!', en: 'Are you free this weekend? Let’s have a call!' } },
  { id: 'hawaii', title: 'News from Hawaii', lines: [
    { f: '我 wǒ/刚 gāng/下班。 xiàbān.', en: 'I just got off work.' },
    { m: '夏威夷 Xiàwēiyí/现在 xiànzài/几点？ jǐ diǎn?', en: 'What time is it in Hawaii now?', no: '什么 shénme', alt: ['现在夏威夷几点'] },
    { f: '下午 xiàwǔ/五点。 wǔ diǎn./你那儿 nǐ nàr/呢？ ne?', en: 'Five in the afternoon. And where you are?' },
    { m: '我这儿 wǒ zhèr/现在 xiànzài/是 shì/晚上。 wǎnshang.', en: 'It’s night here now.', no: '在 zài', alt: ['现在我这儿是晚上'] },
    { f: '今天 jīntiān/天气 tiānqì/很 hěn/好， hǎo,/我 wǒ/想 xiǎng/去 qù/海边。 hǎibiān.', en: 'The weather is nice today. I want to go to the beach.' },
    { m: '真好！ zhēn hǎo!/我 wǒ/很 hěn/想 xiǎng/夏威夷。 Xiàwēiyí.', en: 'How nice! I really miss Hawaii.', no: '去 qù' },
    { f: '你 nǐ/什么时候 shénme shíhou/回来？ huílái?', en: 'When are you coming back?' },
    { m: '我 wǒ/还 hái/不 bù/知道。 zhīdào.', en: 'I don’t know yet.', no: '没 méi' }],
    send: { l: '夏威夷 Xiàwēiyí/今天 jīntiān/天气 tiānqì/怎么样？ zěnmeyàng?', en: 'How’s the weather in Hawaii today?' } },
  { id: 'day', title: 'How was your day?', lines: [
    { f: '你 nǐ/今天 jīntiān/怎么样？ zěnmeyàng?', en: 'How are you today?' },
    { m: '我 wǒ/今天 jīntiān/有点儿 yǒudiǎnr/累。 lèi.', en: 'I’m a bit tired today.', no: '一点儿 yìdiǎnr', alt: ['今天我有点儿累'] },
    { f: '怎么了？ zěnme le?/工作 gōngzuò/很 hěn/忙 máng/吗？ ma?', en: 'What’s up? Is work busy?' },
    { m: '对， duì,/今天 jīntiān/工作 gōngzuò/很 hěn/多。 duō.', en: 'Yes, there’s a lot of work today.', no: '是 shì', alt: ['对工作今天很多'] },
    { f: '辛苦了！ xīnkǔ le!/早点儿 zǎodiǎnr/休息。 xiūxi.', en: 'You’ve worked hard! Rest early.' },
    { m: '谢谢你！ xièxie nǐ!/你 nǐ/今天 jīntiān/做了 zuò le/什么？ shénme?', en: 'Thank you! What did you do today?', no: '吗 ma', alt: ['谢谢你今天你做了什么'] },
    { f: '我 wǒ/去了 qù le/海边， hǎibiān,/给 gěi/你 nǐ/看 kàn/照片！ zhàopiàn!', en: 'I went to the beach. Here are some photos!' },
    { m: '海边 hǎibiān/真 zhēn/漂亮！ piàoliang!', en: 'The beach is really beautiful!', no: '是 shì' }],
    send: { l: '你 nǐ/今天 jīntiān/怎么样？ zěnmeyàng?', en: 'How are you today?' } },
  { id: 'bye', title: 'Say goodnight', lines: [
    { f: '很 hěn/晚 wǎn/了， le,/我 wǒ/要 yào/睡觉 shuìjiào/了。 le.', en: 'It’s late. I’m going to sleep.' },
    { m: '好的， hǎo de,/早点儿 zǎodiǎnr/休息。 xiūxi.', en: 'OK, get some rest.', no: '工作 gōngzuò' },
    { f: '今天 jīntiān/聊得 liáo de/很 hěn/开心！ kāixīn!', en: 'I enjoyed our chat today!' },
    { m: '我 wǒ/也 yě/很 hěn/开心。 kāixīn.', en: 'I’m happy too.', no: '是 shì' },
    { f: '我们 wǒmen/下次 xià cì/再 zài/聊。 liáo.', en: 'Let’s chat again next time.' },
    { m: '谢谢你 xièxie nǐ/帮 bāng/我 wǒ/学 xué/中文。 Zhōngwén.', en: 'Thank you for helping me learn Chinese.', no: '是 shì' },
    { f: '不客气！ bú kèqi!/晚安！ wǎn’ān!', en: 'You’re welcome! Good night!' },
    { m: '晚安， wǎn’ān,/明天 míngtiān/聊！ liáo!', en: 'Good night, talk tomorrow!', no: '昨天 zuótiān' }],
    send: { l: '谢谢你 xièxie nǐ/帮 bāng/我 wǒ/学 xué/中文。 Zhōngwén./晚安！ wǎn’ān!', en: 'Thank you for helping me learn Chinese. Good night!' } }
];
const ASK = 'Hey! I’m learning Mandarin. Can I text you a line in Chinese now and then? Please correct me when I get it wrong.';
const STUCK = [
  { l: '不好意思， bù hǎoyìsi,/我 wǒ/没 méi/看懂。 kàndǒng.', en: 'Sorry, I didn’t understand your text.' },
  { l: '不好意思， bù hǎoyìsi,/我 wǒ/没 méi/听懂。 tīngdǒng.', en: 'Sorry, I didn’t understand what you said.' },
  { l: '请 qǐng/再 zài/说 shuō/一遍。 yí biàn.', en: 'Please say it again.' },
  { l: '请 qǐng/说 shuō/慢 màn/一点儿。 yìdiǎnr.', en: 'Please speak a little slower.' },
  { l: '这个 zhège/是 shì/什么 shénme/意思？ yìsi?', en: 'What does this mean?' },
  { l: '我 wǒ/说得 shuō de/对 duì/吗？ ma?', en: 'Did I say that right?' },
  { l: '请 qǐng/等 děng/一下。 yíxià.', en: 'One moment, please.' }
];
// What each tile means, shown after a wrong try.
const MEANS = Object.fromEntries('好久不见=long time no see|你=you|好=good|吗=(yes/no question)|呢=and …?|我=I, me|也=also|很=very|谢谢=thanks|是=am, is, are|有点儿=a bit (too)|忙=busy|一点儿=a little|在=at; doing now|学=study|中文=Chinese|会=can (learned)|说=say, speak|太好了=great!|可以=can, may|用=use, in|跟=with|聊天儿=chat|如果=if|说错了=said it wrong|请=please|告诉=tell|不好意思=sorry|没=didn’t|听懂=understand (hearing)|不=not|再=again|一遍=one time|慢=slow|快=fast|周末=weekend|什么=what|意思=meaning|哪儿=where|懂了=understand now|谢谢你=thank you|吃了=ate|喜欢=like|吃=eat|面条=noodles|和=and|饺子=dumplings|我们=we|一起=together|去=go|吧=let’s …|能=can|但是=but|不要=don’t want|太=too|辣=spicy|明天=tomorrow|下午=afternoon|有空=free|几点=what time|打=make (a call)|电话=phone call|三点=three o’clock|聊=chat|昨天=yesterday|夏威夷=Hawaii|现在=now|我这儿=here, where I am|晚上=night|真好=how nice|想=miss; want to|还=still, yet|知道=know|今天=today|累=tired|对=yes, right|工作=work|多=a lot|做了=did|海边=beach|真=really|漂亮=beautiful|好的=OK|早点儿=earlier|休息=rest|开心=happy|帮=help|晚安=good night'.split('|').map(x => x.split('=')));
const words = l => l.split('/').map(w => { const i = w.indexOf(' '); return { hz: w.slice(0, i), py: w.slice(i + 1) }; });
const bare = s => s.replace(/[，。！？“”,.!?]/g, '');
const hanzi = l => words(l).map(w => w.hz).join('');
const pinyin = l => words(l).map(w => w.py).join(' ').replace(/(^|[.!?] )(“?)(\p{Ll})/gu, (_, a, q, c) => a + q + c.toUpperCase());
if (typeof module !== 'undefined') module.exports = { MEANS, CHATS, STUCK, ASK, words, bare, hanzi, pinyin };
