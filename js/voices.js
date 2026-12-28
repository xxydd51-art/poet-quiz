/* 诗人亲口说的话 · 30 位
 *
 * 每条两句：
 *   see  —— 「TA 眼里的你」：TA 看你，像看另一个自己
 *   say  —— 「TA 若见了你，会说」：TA 开口对你说话
 *
 * 外国层多两个原文字段 seeOrig / sayOrig：母语原文在上、中文在下，同字号。
 * 中文层没有原文字段。
 *
 * 去 AI 味六条：不排比三连 / 具体到能看见的东西 / 承认自己也做不到 /
 * 长短句要乱 / 不用虚词 / 留半句不说
 */
window.POET_VOICES = {

  /* ==================== 古典十二 ==================== */

  quyuan: {
    see: '你心里有一杆秤，先称是非，再称得失。旁人劝你把话咽下去，你偏偏咽不下；那口气，像汨罗江边的石头，压在胸口多年。',
    say: '写《离骚》时，我以为把心里的话写尽，便能洗净一身尘埃。后来才知，纸上写得再清，世道也未必肯听。可那支笔，我不曾后悔握过。\n若你也走到无处可退的境地，且记住：守住心里的清白，代价终须自己承担，莫轻易拿旁人的命运来偿。'
  },

  caocao: {
    see: '你不爱在席间空谈。旁人还在问时机，你已把马鞍系好，先走了一程。',
    say: '我曾领兵征战，也写下「白骨露于野」。刀锋与诗句都出自我手，不能因诗写得悲悯，便替刀下的人抹去苦楚。\n成事有时免不了沾血。可事成之后，别急着庆功；回头看看路边的白骨，才知道自己究竟赢了什么。'
  },

  taoyuanming: {
    see: '官印挂在腰间，你却总惦记门前那几亩田。旁人争着往高处走，你只听见城里车马声越来越吵。',
    say: '我辞彭泽令时，家中并不富足，孩子还等着米下锅。旁人说我清高；我只是不愿再为五斗米向乡里小人折腰。\n若你也想归去，先看看门外有没有田可耕、灶里有没有米。归隐不是把门一关便成，日子还得亲手过。'
  },

  wangwei: {
    see: '你不急着接话。别人说山中有事，你却先看竹影移过石阶，看一缕斜光停在茶盏边。',
    say: '后来我常居辋川，坐看云起，听鸟落在空枝。山色能让心静下来，却也有旧事被静静压在山背后，未曾消散。\n你若也爱山水，便去看吧。只是归来时，若有人还等着听你说话，莫把沉默当作回答。'
  },

  libai: {
    see: '你像把行囊常年放在门边，酒喝到兴头便想出城。银钱可以明日再算，眼前的月色却不肯等人。',
    say: '我曾高唱「天生我材必有用」，也曾在晚年因永王之事获罪，流徙夜郎。酒醒之后，才知世路不总肯顺着诗人的心意走。\n你眼里还有一团火，我认得。且莫一夜烧尽，长风还在前头，酒也不必今日饮完。'
  },

  dufu: {
    see: '你路过破屋，会忍不住停下；听见远处有人哭，饭碗也端不稳。自己的衣衫还湿着，心却先替别人遮雨。',
    say: '我一生仕途坎坷，幼子也曾在贫困中夭折。写下「安得广厦千万间」时，风正从自家破屋的缝里灌进来。\n你替寒士忧心，我不劝你收起这份心。只是夜深了，也把门掩好、饭吃完；若自己先倒下，谁来接着写那句未完的话？'
  },

  baijuyi: {
    see: '你写字不爱绕弯，像把诗念给街巷里的人听。辞藻堆得太高，你反倒担心底下的人看不见。',
    say: '我写诗后常先念给不识字的老妇听；她若听不明白，我便回去改稿。诗要落在人耳里，才算真正走出纸面。\n可我也曾把话修得太顺，顺到锋芒都藏进了韵脚。你不妨留一句直话，哪怕听的人皱眉，也别忙着替它打圆场。'
  },

  lishangyin: {
    see: '你把话藏在袖中，临到分别才想起该说什么。旁人看你冷淡，只有你知道，那些没出口的句子夜里还在翻身。',
    say: '许多要紧的话，我终究没能当面说出。写下「此情可待成追忆」时，旧日已远，灯下的记忆却还不肯散。\n若你心里也有一句迟迟未寄出的信，趁人还在，便写吧。莫等纸上落满旧年，才想起当时那盏灯还亮着。'
  },

  liyu: {
    see: '你喜时不藏笑，悲时也遮不住眼底的潮。真心像一盏没罩灯罩的烛火，亮得好看，也容易被风吹着。',
    say: '在宫中时，我把愁写进花间月下；国破之后，同一支笔落下的却是故国与阶下。纸还是纸，写字的人已无处可回。\n你的真心难得，莫轻易摊在每个人面前。有人只看见软处，便伸手来捏；留几分给自己，也算惜身。'
  },

  liqingzhao: {
    see: '你嘴上不肯让，心里却记着旧人旧物。争到最后，未必为输赢，只是不甘好端端的东西凭什么被夺走。',
    say: '与明诚赌书泼茶的日子，茶香还在，笑声也在。后来他病逝，金石书画散落，我带着残存的书卷一路南行，行李越来越轻，心却没轻过。\n有些旧账，翻到纸页发脆也算不出个公道。放下并非认输，只是别让余生都替往事守账。'
  },

  xinqiji: {
    see: '你胸中有兵马，手边却只剩一张旧地图。能冲锋，也能忍耐；偏偏朝廷的诏令迟迟不来，壮志被闲日磨得发钝。',
    say: '我年轻时曾率人突入金营，擒回叛徒。此后许多年，收复故土的愿望未成，许多日子只得在案头写词、在灯下看剑。\n「醉里挑灯看剑」写的也有夜深难眠。若你等的机会迟迟不来，先把眼前能做的事做成；别让一腔热血只剩酒盏里的倒影。'
  },

  sushi: {
    see: '席间争声渐高，你不抢着评理，只默默提壶续茶。杯子空了，总得有人看见；你常常就是那个看见的人。',
    say: '我被贬过许多地方，也学会拿苦日子说笑。可笑声散了，夜深仍要自己添柴热粥；豁达不是不疼，只是不肯让疼把日子全占了。'
  },

  /* ==================== 现当代六 ==================== */

  xuzhimo: {
    see: '你常凭第一眼认定一件事，像雾里忽然亮起一盏灯；旁人要你列出理由，你只说那一刻心动是真的。',
    say: '我三十四岁那年，乘飞机途中遇难。关于那场飞行，后来有许多说法；我只愿留下诗人追逐远方的身影，不把事故写成浪漫的注脚。\n我总想追住转瞬即逝的光。可你别把一生押给某个瞬间；云散之后，仍有长路、清晨和未读完的信。'
  },

  bianzhilin: {
    see: '你总在桥边停步，看人来人往，连水面上的倒影都看得明白。只是看久了，脚下那块石头也像成了岸。',
    say: '《断章》只有四行。桥上的人看风景，楼上的人看桥上的人；谁是风景，谁又在被看，我不急着替你说破。\n你站在岸上看得清楚。偶尔也走进雨里吧，衣角湿了，才知道那场雨落在身上是什么滋味。'
  },

  haizi: {
    see: '你总觉得眼前的饭、钟声和工作都只是临时安排，真正的生活还在某个远处等你。连春天经过窗台，也像与你无关。',
    say: '我也曾把远方看得比眼前更真，写诗时仿佛只要抵达理想，万物便有归处。可别把所有筹码都押在诗里；纸能承住梦，承不住一个人的生命。'
  },

  gucheng: {
    see: '别人看见一堵墙，你看见墙上晃动的树影；别人说天色暗了，你却记得那一抹蓝还没退尽。',
    say: '我写下「黑夜给了我黑色的眼睛」，曾以为看见光与暗，便能辨清世界。后来才知道，眼睛看见的并非全部。\n你眼中的世界有自己的颜色。也别忘了走到别人窗前看看——他们看见的未必美，却同样是真实的一部分。'
  },

  beidao: {
    see: '漂亮话落到你耳边，总要先过一道审。越是滴水不漏，你越想追问：这话是谁说的，又替谁遮住了什么？',
    say: '我写过那些锋利的句子，以为把黑暗揭开，便算向它讨回一分。后来才懂，长久地怀疑一切，也会让人站在寒风里无处取暖。\n清醒是好东西，别把它砌成高墙。墙外不全是谎言，也有人笨拙地递来一盏灯。'
  },

  yuguangzhong: {
    see: '你不只把乡愁放在心里，还替它找了邮票、船票和一扇窄窄的窗。思念到了你手里，竟有了形状。',
    say: '写《乡愁》时，我离开故土已多年。诗里的邮票、船票与海峡，不是摆在桌上的意象，是一生都没能轻轻放下的距离。\n诗句能把思念修得平整，却不能替人敲门。若你想念谁，别只把名字写在纸上；能联系时，就去问一声近况。'
  },

  /* ==================== 外国十二 ==================== */

  shakespeare: {
    seeOrig: 'You know how people work. You can hear the lie inside a compliment.',
    see: '你能从一句赞美里听出停顿，也能看见笑容后那点算计。可别因此把每张面孔都当成舞台上的假面。',
    sayOrig: 'I wrote for a crowd that threw nuts at the stage. I know what people are.\nAnd still — I gave them mercy in the last act. Not because they deserved it. Because I could not bear the other ending.',
    say: '我曾为喧闹的观众写戏，也见过他们把果壳扔上舞台。人群可以粗鲁，也会在某一幕突然安静下来。\n可到了终场，我仍让人物得到宽恕。不是因为人人都值得，而是我不愿让故事只剩报复与黑暗。'
  },

  byron: {
    seeOrig: 'You carry a grudge like a keepsake. It keeps you warm. It also keeps you awake.',
    see: '你把旧怨折好，放在贴身口袋里。寒夜里它能暖你一会儿，到了清晨，却硌得你连衣服都穿不舒服。',
    sayOrig: 'I woke up one morning and found myself famous. It did not make me kinder.\nSome fights are not worth taking. Losing is not shameful — I only learned that at the end.',
    say: '我曾一觉醒来，发现名声已经传遍许多地方。名声带来掌声，却没有替我改掉脾气，也没让我的心变得更宽。\n不是每场争斗都值得赴约。退一步未必是怯懦；我走过许多弯路，才肯承认这句话。'
  },

  shelley: {
    seeOrig: 'You believe the world can be better, and you actually mean it. That is rarer than you think.',
    see: '你仍相信世界能变好，不是挂在嘴边的漂亮话，而是愿意为它多做一点。这样的信念，在灰尘里也很少见。',
    sayOrig: 'I was expelled from Oxford at nineteen, for a pamphlet nobody read.\nYour faith is precious. But the world moves slower than you want. Do not burn all your fuel at once — I drowned at twenty-nine, with the poem unfinished.',
    say: '十九岁时，我因发表一篇挑战宗教权威的小册子，被牛津大学开除。那时我以为文字能立刻撬动世界，后来才知道石头比想象中沉。\n你的信念珍贵，但世界不会因你一夜不眠便改头换面。慢慢走，别把自己烧成灰；我在二十九岁溺亡，留下的诗与愿望都未能收尾。'
  },

  baudelaire: {
    /* 法语 */
    seeOrig: 'Tu vois la pourriture dans les belles choses, et la beauté dans la pourriture. Tu ne détournes pas les yeux.',
    see: '你看见玫瑰边缘的黑斑，也看见垃圾堆旁一朵开得倔强的花。美与腐败挨得很近，你从不急着转身。',
    sayOrig: 'J\'ai mangé mon héritage en deux ans, et ma mère ne me l\'a jamais pardonné.\nVoir tout si clairement finit par refroidir. Laisse-toi être simplement heureux une fois — sans analyse, sans notes.',
    say: '我挥霍了父亲留下的遗产，债务与争执也随之而来；母亲始终难以原谅我。巴黎的灯再亮，也照不回那段失去的信任。\n洞察太深，连欢愉都像被拆开检视。偶尔请坐进咖啡馆，喝完一杯，不必替苦味写注释。'
  },

  whitman: {
    seeOrig: 'You want to take everything in. The good, the ugly — you call it all yours.',
    see: '你想把街上的人声、泥土的气味和陌生人的悲伤一并收进胸膛。世界太大，你却总觉得自己能替它留一席位置。',
    sayOrig: 'I nursed wounded soldiers for years in the hospitals at Washington. I held men who would die that night.\nYou say you contain multitudes. But something has to matter to you above the rest — otherwise that is not breadth, it is scatter.',
    say: '我曾在华盛顿的军医院照料伤兵，握过许多临终的手。那些病床让我知道，所谓广阔，不是把一切都揽进怀里，而是知道哪只手此刻需要你。\n你说自己胸中有万物。可总要有一件事让你愿意留下来，认真照料；否则心再宽，也只是风从许多地方穿过。'
  },

  dickinson: {
    /* 英语 */
    seeOrig: 'You write things down and then hide them. I did that too, for thirty years.',
    see: '你写完一页纸，折好，塞进抽屉深处。仿佛只要不让人看见，心事就不会惊动谁——我也曾这样做了。',
    sayOrig: 'I wrote nearly two thousand poems and published fewer than a dozen. I did not mind.\nBut the door stayed shut too long, until I forgot how it opened. People did knock. I never answered.',
    say: '我写下许多诗，生前只发表了极少数。稿纸在抽屉里安静地躺着，我并不急着让每一行都走到人群中去。\n只是门关得久了，连门把手都变得陌生。有人轻轻敲过，我没有回应；后来才明白，沉默也会把机会挡在外面。'
  },

  rilke: {
    /* 德语 */
    seeOrig: 'Du hältst die Tür geschlossen und sagst dir, das sei Frieden.',
    see: '你把门关得严严实实，还告诉自己：这样便是安宁。可屋里久不透气，连寂静也会变重。',
    sayOrig: 'Du mußt dein Leben ändern. Ich befehle dir nichts — ich wiederhole nur, was der Stein mir gesagt hat.',
    say: '你必须改变你的生活。我不命令你，只把那尊古老躯干的目光带来的话，轻轻放在你面前：别再假装自己没有听见。'
  },

  eliot: {
    seeOrig: 'Noise never strikes you as a good sign. To you it sounds like an empty echo.',
    see: '人群越喧闹，你越像站在空房间里。掌声落下，墙壁把声音送回来，却没有一句真正抵达你。',
    sayOrig: 'I wrote "April is the cruellest month" in a sanatorium, recovering from a breakdown.\nYou take the world apart too cleanly. Sometimes you can leave it assembled and still get through a life.',
    say: '我在精神疗养期间写下《荒原》的一部分，身心都已疲惫不堪。那句关于四月的话，并非站在高处评判春天，而是从混乱里伸出的手。\n你总想把生活拆开，找出每个零件为何失灵。可有些日子不必修好所有东西；窗户开着，饭还热着，也就先过下去。'
  },

  borges: {
    /* 西班牙语（阿根廷） */
    seeOrig: 'Vives dentro de tu cabeza. El mundo real es para ti materia prima, y lo reescribes sin parar.',
    see: '你常在脑中搭起一座图书馆，现实不过是递来的书页，读过便重新编目。连街角的雨，也会被你改写成另一条迷宫。',
    sayOrig: 'Me quedé ciego poco a poco, a lo largo de décadas, mientras dirigía una biblioteca nacional. Dios me dio los libros y la noche al mismo tiempo.\nEl mundo que construyes es más hermoso que éste. Pero en éste hay alguien que te espera. No te quedes en el laberinto.',
    say: '我的视力逐渐衰退，后来仍在国家图书馆任职。书页渐渐无法辨认，书与黑暗却一同留在了我的生活里。\n你造出的世界精巧得像一座迷宫。可现实里也有一扇门、一张椅子，或一个等你回信的人；别让他们一直站在故事之外。'
  },

  neruda: {
    /* 西班牙语（智利） */
    seeOrig: 'Amas en voz alta. Para ti el amor se dice, se escribe, se gasta entero.',
    see: '你爱一个人，恨不得把心里的窗全推开。情话要说，拥抱要给，连沉默都不愿留着过夜。',
    sayOrig: 'Escribí veinte poemas de amor y una canción desesperada a los diecinueve años. Desde entonces los he estado explicando.\nDas demasiado, hasta que no te queda nada. Guárdate algo — yo nunca aprendí cómo.',
    say: '十九岁时，我写下《二十首情诗和一首绝望的歌》。后来人们不断追问那些诗，我才发现，年轻时的热烈会被一生反复阅读。\n你总把爱倾得太满，杯底留不下一滴。也替自己留一点吧；我写了许多情诗，却始终没学会怎样不把自己耗尽。'
  },

  pushkin: {
    /* 俄语 */
    seeOrig: 'Ты всё делаешь быстро. Любишь быстро, сердишься быстро, пишешь ещё быстрее.',
    see: '你做事像风掠过窗台：喜欢来得急，怒意也来得急，笔尖更不肯慢下来。',
    sayOrig: 'Я умер в тридцать семь лет на дуэли, защищая честь жены. Пуля в живот, два дня боли.\nТвоя торопливость даёт тебе яркую жизнь, и она уже стоила тебе нескольких драк, которые ты не должен был проигрывать. Некоторые вещи стоят того, чтобы подождать.',
    say: '我三十七岁时在决斗中受伤，数日后离世。那场争端牵涉妻子的名誉，也牵涉我的骄傲；一颗子弹把许多本可继续写下的诗截断了。\n你的急劲让日子明亮，也可能把你推到不该去的地方。先把剑放回鞘里，有些话等一夜再说，未必就晚了。'
  },

  tagore: {
    /* 孟加拉语 */
    seeOrig: 'তুমি সবকিছুর দিকে কোমল দৃষ্টিতে তাকাও। খারাপ জিনিস তুমি দেখো নি বলে নয় — দেখেছ বলেই।',
    see: '你看向世间时，目光仍旧柔和。不是没见过恶意，而是见过之后，仍不愿把眼睛变得和它一样。',
    sayOrig: 'আমি আমার স্ত্রী, আমার দুই সন্তান, আমার বাবা, আমার ভাই — সবাইকে হারিয়েছি। আমি গান লিখতে থামিনি।\nতুমি সবার প্রতি কোমল, এতটাই যে তোমার নিজের অভিমানের আর জায়গা থাকে না। নিজেকে একবার রাগ করার অনুমতি দাও — আমি শেষ পর্যন্ত শিখতে পারিনি, তাই আমাকে অনুসরণ করো না।',
    say: '我失去了妻子、孩子与亲人，悲伤一次次来到门前。我仍写诗、作歌，不是因为心中无痛，而是笔还能够替我发声。\n你待人太宽厚，连自己的委屈都常常往后挪。也请有一次替自己说句重话；我未必做得到，却不愿你把沉默当成美德。'
  }

};
