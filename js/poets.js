/* 诗人测验站 · 诗人库
 * 八维（每维 0-10）：入世、出世、雄浑、幽微、情热、理冷、守律、破格
 * 三层：classical（古典）modern（现当代）foreign（外国）
 */

window.DIMENSIONS = [
  { key: 'rushi',   name: '入世', pair: '入世 / 出世',
    term: '王国维《人间词话》：「入乎其内，故能写之；出乎其外，故能观之。」',
    brief: '往里扎，把事扛在肩上' },
  { key: 'chushi',  name: '出世', pair: '入世 / 出世',
    term: '王国维《人间词话》：「出乎其外，故能观之。」跳出局外才看得清。',
    brief: '往外撤，退到局外看' },
  { key: 'xionghun',name: '雄浑', pair: '雄浑 / 幽微',
    term: '司空图《二十四诗品·雄浑》：「返虚入浑，积健为雄。」',
    brief: '大开大合，气象压人' },
  { key: 'youwei',  name: '幽微', pair: '雄浑 / 幽微',
    term: '司空图《二十四诗品·含蓄》：「不着一字，尽得风流。」',
    brief: '细处藏刀，话说一半' },
  { key: 'qingre',  name: '情热', pair: '情热 / 理冷',
    term: '严羽《沧浪诗话》：「诗者，吟咏情性也。」',
    brief: '烧起来，藏不住' },
  { key: 'lileng',  name: '理冷', pair: '情热 / 理冷',
    term: '宋诗「以议论为诗」，主理一路，把情绪放进思辨里。',
    brief: '站远看，先想再说' },
  { key: 'shoulv',  name: '守律', pair: '守律 / 破格',
    term: '从沈约「四声八病」到近体诗格律，规矩里抠出极致。',
    brief: '规矩里抠，一字不苟' },
  { key: 'poge',    name: '破格', pair: '守律 / 破格',
    term: '胡适《谈新诗》：「诗体的大解放。」砸了旧格律重写。',
    brief: '掀了重写，管他什么体' }
];

window.POETS = [
  /* ==================== 古典十二 ==================== */
  {
    id: 'quyuan', name: '屈原', layer: 'classical', era: '战国 · 楚',
    birth: -340,
    en: 'Qu Yuan',
    vec: { rushi: 6.7, chushi: 1.3, xionghun: 4.6, youwei: 4.9, qingre: 7.3, lileng: 1.3, shoulv: 3.1, poge: 5.5 },
    persona: '你心里有一杆秤，秤的是「该不该」，不是「划不划算」。别人劝你算了，你算不了——不是不会算，是不肯。你宁可把自己烧干净，也不肯把话咽回去。',
    tags: ['执拗', '刚烈', '孤勇'],
    advice: '你把干净看得比活着重。这很贵，也很疼。偶尔允许自己脏一点、活得久一点，不算背叛。',
    verse: '路漫漫其修远兮，吾将上下而求索',
    verseSrc: '《离骚》'
  },
  {
    id: 'caocao', name: '曹操', layer: 'classical', era: '东汉末 · 魏',
    birth: 155,
    en: 'Cao Cao',
    vec: { rushi: 8.8, chushi: 0.7, xionghun: 7.3, youwei: 1.3, qingre: 2.2, lileng: 6.1, shoulv: 3.4, poge: 5.8 },
    persona: '你是先动手再解释的那种人。别人还在纠结要不要开始，你已经把第一版做完了。你不怕被说狠，你只怕事情烂在手里没人扛。',
    tags: ['果决', '敢担', '雄浑'],
    advice: '你最大的风险是把人当棋子用久了，忘了棋子也会疼。偶尔停下来问一句，比多赢一局值。',
    verse: '老骥伏枥，志在千里',
    verseSrc: '《步出夏门行·龟虽寿》'
  },
  {
    id: 'taoyuanming', name: '陶渊明', layer: 'classical', era: '东晋',
    birth: 365,
    en: 'Tao Yuanming',
    vec: { rushi: 1, chushi: 9, xionghun: 1.6, youwei: 4.6, qingre: 1.9, lileng: 4.9, shoulv: 2.2, poge: 2.8 },
    persona: '你不喜欢被安排。别人挤破头要的东西，你看着觉得吵。你有自己的一套日子，过得慢，但每一步都是自己选的。',
    tags: ['淡泊', '自足', '疏淡'],
    advice: '你的退不是逃，是选。但别退成习惯——有些门你其实想进，只是懒得敲。',
    verse: '采菊东篱下，悠然见南山',
    verseSrc: '《饮酒·其五》'
  },
  {
    id: 'wangwei', name: '王维', layer: 'classical', era: '盛唐',
    birth: 701,
    en: 'Wang Wei',
    vec: { rushi: 2.5, chushi: 7.9, xionghun: 2.5, youwei: 7.6, qingre: 0.7, lileng: 7.3, shoulv: 6.4, poge: 1 },
    persona: '你话不多，但你看得很细。别人在讲发生了什么，你在看光是怎么落下来的。你不太表态，可你的沉默本身就是一个态度。',
    tags: ['沉静', '细腻', '含蓄'],
    advice: '你把什么都放进风景里，不放进话里。久了会有人以为你没意见。该说的，还是说一句。',
    verse: '行到水穷处，坐看云起时',
    verseSrc: '《终南别业》'
  },
  {
    id: 'libai', name: '李白', layer: 'classical', era: '盛唐',
    birth: 701,
    en: 'Li Bai',
    vec: { rushi: 3.1, chushi: 5.5, xionghun: 8.8, youwei: 0.7, qingre: 7.6, lileng: 0.7, shoulv: 1, poge: 9 },
    persona: '你活得像随时准备出发。规矩在你眼里是别人的事，钱花完了再说，路走错了也是风景。你身上有种不管不顾的亮。',
    tags: ['旷达', '飘逸', '赤诚'],
    advice: '你不缺起飞的能力，缺的是落地的地方。留一两个能接住你的人，比多去几个远方重要。',
    verse: '天生我材必有用，千金散尽还复来',
    verseSrc: '《将进酒》'
  },
  {
    id: 'dufu', name: '杜甫', layer: 'classical', era: '盛唐',
    birth: 712,
    en: 'Du Fu',
    vec: { rushi: 9, chushi: 1, xionghun: 6.4, youwei: 2.2, qingre: 5.2, lileng: 3.4, shoulv: 9.4, poge: 0.7 },
    persona: '你看得见别人看不见的苦，而且你放不下。你自己过得不好，还在替陌生人操心。你写字像在还债，一笔一笔都不敢轻。',
    tags: ['悲悯', '沉郁', '厚重'],
    advice: '你替天下人难过，却很少有人替你难过。这不是你应该得的。允许自己先顾一次自己。',
    verse: '安得广厦千万间，大庇天下寒士俱欢颜',
    verseSrc: '《茅屋为秋风所破歌》'
  },
  {
    id: 'baijuyi', name: '白居易', layer: 'classical', era: '中唐',
    birth: 772,
    en: 'Bai Juyi',
    vec: { rushi: 7.3, chushi: 2.2, xionghun: 4, youwei: 2.5, qingre: 2.8, lileng: 5.2, shoulv: 6.7, poge: 1.9 },
    persona: '你写东西是为了让人看懂，不是为了让人佩服。你知道话讲得太漂亮就没人记得住，所以你把话说得很白，白到扎人。',
    tags: ['平易', '质朴', '温和'],
    advice: '你太懂怎么让人舒服了，有时候会把自己那句真话磨圆。留一句不磨的。',
    verse: '同是天涯沦落人，相逢何必曾相识',
    verseSrc: '《琵琶行》'
  },
  {
    id: 'lishangyin', name: '李商隐', layer: 'classical', era: '晚唐',
    birth: 813,
    en: 'Li Shangyin',
    vec: { rushi: 3.4, chushi: 4.6, xionghun: 1.9, youwei: 7.9, qingre: 5.5, lileng: 2.5, shoulv: 8.1, poge: 1.3 },
    persona: '你说话总留半句。不是不会说，是觉得说全了就没味道了。你心里的事比说出来的多得多，别人以为你冷淡，其实你比谁都热。',
    tags: ['婉曲', '深婉', '幽微'],
    advice: '你把心事包了太多层，包到最后连自己都拆不开。试着对一个人说完整句。',
    verse: '此情可待成追忆，只是当时已惘然',
    verseSrc: '《锦瑟》'
  },
  {
    id: 'liyu', name: '李煜', layer: 'classical', era: '南唐',
    birth: 937,
    en: 'Li Yu',
    vec: { rushi: 1.6, chushi: 4.9, xionghun: 2.8, youwei: 5.8, qingre: 7.9, lileng: 1.6, shoulv: 5.5, poge: 3.1 },
    persona: '你太真了，真到不会保护自己。你高兴的时候全世界都知道，难过的时候也藏不住。别人说你不会做人，你只是懒得演。',
    tags: ['率真', '坦率', '柔软'],
    advice: '你的真很珍贵，但不是所有人都接得住。学着在不对的人面前关一下门。',
    verse: '问君能有几多愁，恰似一江春水向东流',
    verseSrc: '《虞美人》'
  },
  {
    id: 'liqingzhao', name: '李清照', layer: 'classical', era: '宋',
    birth: 1084,
    en: 'Li Qingzhao',
    vec: { rushi: 4.6, chushi: 3.4, xionghun: 3.1, youwei: 6.1, qingre: 5.8, lileng: 3.7, shoulv: 8.5, poge: 2.2 },
    persona: '你嘴上不饶人，心里比谁都软。你争的不是输赢，是「凭什么」。你记事记得特别牢，好的坏的都留着。',
    tags: ['刚柔', '绵密', '倔强'],
    advice: '你把很多事记得太清楚了。有些账其实可以不记，放自己一马。',
    verse: '寻寻觅觅，冷冷清清，凄凄惨惨戚戚',
    verseSrc: '《声声慢》'
  },
  {
    id: 'xinqiji', name: '辛弃疾', layer: 'classical', era: '南宋',
    birth: 1140,
    en: 'Xin Qiji',
    vec: { rushi: 9.4, chushi: 1.6, xionghun: 9, youwei: 1.6, qingre: 3.7, lileng: 4, shoulv: 5.8, poge: 3.4 },
    persona: '你一身本事没处使。你能打、能扛、能忍，可你等的那件事一直没来。你嘴上说着算了，半夜还是会想起。',
    tags: ['英锐', '郁勃', '豪健'],
    advice: '你把太多力气花在等一个机会上。机会不来，也可以自己造一个。',
    verse: '醉里挑灯看剑，梦回吹角连营',
    verseSrc: '《破阵子》'
  },
  {
    id: 'sushi', name: '苏轼', layer: 'classical', era: '北宋',
    birth: 1037,
    en: 'Su Shi',
    vec: { rushi: 5.8, chushi: 6.7, xionghun: 5.5, youwei: 2.8, qingre: 4, lileng: 6.4, shoulv: 4.3, poge: 4.3 },
    persona: '你是那种被生活按在地上还能笑出来的人。你什么都尝过一点，什么都能聊两句，难的时候自己给自己找台阶下，还找得挺漂亮。',
    tags: ['豁达', '诙谐', '通达'],
    advice: '你的豁达有时候是硬撑出来的。别把「我没事」说得太顺口，说出来的时候其实最需要有人在。',
    verse: '一蓑烟雨任平生',
    verseSrc: '《定风波》'
  },

  /* ==================== 现当代六 ==================== */
  {
    id: 'xuzhimo', name: '徐志摩', layer: 'modern', era: '1897—1931',
    birth: 1897,
    en: 'Xu Zhimo',
    vec: { rushi: 4.9, chushi: 3.7, xionghun: 2.2, youwei: 5.2, qingre: 8.1, lileng: 1, shoulv: 3.7, poge: 6.1 },
    persona: '你信感觉。第一眼对了就是对了，理由可以后补。你不太会算长远，但你会把眼前这一刻过得很好看。',
    tags: ['感性', '浪漫', '洒脱'],
    advice: '你追的很多东西都是「那一瞬间」。记得偶尔抬头看看，那一瞬间之后还有很长的路。',
    verse: '轻轻的我走了，正如我轻轻的来',
    verseSrc: '《再别康桥》'
  },
  {
    id: 'bianzhilin', name: '卞之琳', layer: 'modern', era: '1910—2000',
    birth: 1910,
    en: 'Bian Zhilin',
    vec: { rushi: 2.8, chushi: 7, xionghun: 0.7, youwei: 8.1, qingre: 1, lileng: 8.8, shoulv: 7, poge: 2.5 },
    persona: '你习惯站在旁边看。你不太参与，但你什么都看在眼里，还能一句话把局面说透。你的冷不是没感情，是把感情折叠好了。',
    tags: ['冷静', '深邃', '精炼'],
    advice: '你总在风景之外看风景。偶尔进去站一会儿，被淋湿一次也没关系。',
    verse: '你站在桥上看风景，看风景的人在楼上看你',
    verseSrc: '《断章》'
  },
  {
    id: 'haizi', name: '海子', layer: 'modern', era: '1964—1989',
    birth: 1964,
    en: 'Hai Zi',
    vec: { rushi: 3.7, chushi: 5.8, xionghun: 7.6, youwei: 3.1, qingre: 8.5, lileng: 1.9, shoulv: 1.3, poge: 7.3 },
    persona: '你心里装着一个太大的世界，大到现实装不下。你想要的不是好一点的生活，是一个干净得能住人的世界。',
    tags: ['宏阔', '纯粹', '决绝'],
    advice: '你爱的人间值得你留下来多看几眼。把命放进诗里就够了，别放更多。',
    verse: '面朝大海，春暖花开',
    verseSrc: '《面朝大海，春暖花开》'
  },
  {
    id: 'gucheng', name: '顾城', layer: 'modern', era: '1956—1993',
    birth: 1956,
    en: 'Gu Cheng',
    vec: { rushi: 1.3, chushi: 8.1, xionghun: 1, youwei: 8.5, qingre: 4.3, lileng: 4.3, shoulv: 1.6, poge: 7.6 },
    persona: '你看世界的方式跟别人不一样。别人看到的是事，你看到的是颜色和影子。你不太会跟这个世界打交道，但你会给它画一张很好看的图。',
    tags: ['内倾', '敏锐', '奇诡'],
    advice: '你眼睛里的世界很美，但那不是全部。偶尔也看看别人眼里的那个。',
    verse: '黑夜给了我黑色的眼睛，我却用它寻找光明',
    verseSrc: '《一代人》'
  },
  {
    id: 'beidao', name: '北岛', layer: 'modern', era: '1949—',
    birth: 1949,
    en: 'Bei Dao',
    vec: { rushi: 6.1, chushi: 5.2, xionghun: 5.8, youwei: 5.5, qingre: 2.5, lileng: 7.9, shoulv: 4, poge: 7.9 },
    persona: '你不信漂亮话。别人说得越顺，你越要问一句「凭什么」。你说话短，因为你觉得多余的字都是撒谎。',
    tags: ['冷峻', '简峭', '坚硬'],
    advice: '你怀疑一切，包括自己。这份清醒很贵，但别让它变成不许任何人靠近的墙。',
    verse: '卑鄙是卑鄙者的通行证，高尚是高尚者的墓志铭',
    verseSrc: '《回答》'
  },
  {
    id: 'yuguangzhong', name: '余光中', layer: 'modern', era: '1928—2017',
    birth: 1928,
    en: 'Yu Guangzhong',
    vec: { rushi: 6.4, chushi: 4, xionghun: 4.9, youwei: 6.4, qingre: 6.1, lileng: 5.5, shoulv: 8.8, poge: 1.6 },
    persona: '你把想念写成手艺。别人想家是难受，你想家是把它做成一件很精致的东西。你讲究，讲究到每个字都要放对位置。',
    tags: ['精雅', '怀旧', '工巧'],
    advice: '你把思念打磨得太好了，好到像已经放下了。该打的电话，还是打一个。',
    verse: '乡愁是一湾浅浅的海峡',
    verseSrc: '《乡愁》'
  },

  /* ==================== 外国十二 ==================== */
  {
    id: 'shakespeare', name: '莎士比亚', layer: 'foreign', era: '1564—1616',
    birth: 1564,
    en: 'William Shakespeare',
    vec: { rushi: 7.6, chushi: 1.9, xionghun: 7.9, youwei: 3.4, qingre: 6.4, lileng: 6.7, shoulv: 7.3, poge: 4.6 },
    persona: '你看人看得太透了。你知道每个人心里那点算计，也知道那点算计底下还有一点可怜。你什么都懂，所以你不太生气。',
    tags: ['洞察', '善叙', '从容'],
    advice: '你把所有人都写活了，却很少写自己。偶尔也当一次主角。',
    verse: 'To be, or not to be, that is the question.',
    verseCn: '生存还是毁灭，这是个问题。',
    verseSrc: '《哈姆雷特》'
  },
  {
    id: 'byron', name: '拜伦', layer: 'foreign', era: '1788—1824',
    birth: 1788,
    en: 'Lord Byron',
    vec: { rushi: 7.9, chushi: 2.5, xionghun: 8.1, youwei: 1.9, qingre: 8.8, lileng: 2.2, shoulv: 1.9, poge: 8.1 },
    persona: '你身上有股不服气。别人越说不行，你越要试。你活得用力，爱得也用力，伤了也不肯承认疼。',
    tags: ['桀骜', '炽烈', '强硬'],
    advice: '你的叛逆撑起了你的好看，也耗掉了你太多。有些仗不值得打，认输不丢人。',
    verse: 'She walks in beauty, like the night.',
    verseCn: '她走在美的光彩中，像夜晚。',
    verseSrc: '《她走在美的光彩中》'
  },
  {
    id: 'shelley', name: '雪莱', layer: 'foreign', era: '1792—1822',
    birth: 1792,
    en: 'Percy Bysshe Shelley',
    vec: { rushi: 5.2, chushi: 6.1, xionghun: 6.7, youwei: 3.7, qingre: 9, lileng: 2.8, shoulv: 2.5, poge: 8.5 },
    persona: '你相信世界可以更好，而且你是真的信，不是说说。你身上有种天真的烈性，别人笑你太理想，你不觉得那是缺点。',
    tags: ['理想', '激昂', '天真'],
    advice: '你的相信很珍贵，但世界改得比你想的慢。给自己留点耐心，别把力气一次烧完。',
    verse: 'If Winter comes, can Spring be far behind?',
    verseCn: '冬天来了，春天还会远吗？',
    verseSrc: '《西风颂》'
  },
  {
    id: 'baudelaire', name: '波德莱尔', layer: 'foreign', era: '1821—1867',
    birth: 1821,
    en: 'Charles Baudelaire',
    vec: { rushi: 4, chushi: 7.3, xionghun: 3.4, youwei: 8.8, qingre: 4.6, lileng: 7.6, shoulv: 7.6, poge: 4.9 },
    persona: '你在脏的地方看见美，在美的地方看见腐烂。你不躲着难受，你凑近了看。别人觉得你阴暗，你只是不肯假装干净。',
    tags: ['锐利', '坦露', '矛盾'],
    advice: '你把世界看得很透，透到有点冷。记得偶尔也允许自己单纯高兴一次。',
    verse: 'Au fond de l\'Inconnu pour trouver du nouveau!',
    verseCn: '到未知的深处去寻找新奇！',
    verseSrc: '《远行》'
  },
  {
    id: 'whitman', name: '惠特曼', layer: 'foreign', era: '1819—1892',
    birth: 1819,
    en: 'Walt Whitman',
    vec: { rushi: 8.1, chushi: 4.3, xionghun: 9.4, youwei: 1, qingre: 6.7, lileng: 4.6, shoulv: 0.7, poge: 9.4 },
    persona: '你什么都想装进来。好的坏的、体面的难看的，你都觉得是自己的。你不挑，你觉得挑就是小气。',
    tags: ['包罗', '宽博', '恢弘'],
    advice: '你说自己包罗万象，但总得有一样是你真正在乎的。找到那一样。',
    verse: 'I am large, I contain multitudes.',
    verseCn: '我辽阔博大，我包罗万象。',
    verseSrc: '《自我之歌》'
  },
  {
    id: 'dickinson', name: '狄金森', layer: 'foreign', era: '1830—1886',
    birth: 1830,
    en: 'Emily Dickinson',
    vec: { rushi: 0.7, chushi: 9.4, xionghun: 1.3, youwei: 9, qingre: 3.1, lileng: 8.1, shoulv: 6.1, poge: 6.4 },
    persona: '你不出门，但你什么都想过。你的世界只有一间屋子那么大，可你在里面走了很远。你不需要很多人懂你，一个就够，零个也行。',
    tags: ['内敛', '幽深', '独立'],
    advice: '你把门关得太久了，久到忘了怎么开。这世上还是有人愿意敲门的。',
    verse: 'Hope is the thing with feathers.',
    verseCn: '希望是长着羽毛的东西。',
    verseSrc: '《希望是长着羽毛的东西》'
  },
  {
    id: 'rilke', name: '里尔克', layer: 'foreign', era: '1875—1926',
    birth: 1875,
    en: 'Rainer Maria Rilke',
    vec: { rushi: 1.9, chushi: 8.5, xionghun: 3.7, youwei: 9.4, qingre: 3.4, lileng: 8.5, shoulv: 4.6, poge: 5.2 },
    persona: '你跟孤独处得很好，好到有点舍不得。你觉得很多事说出来就变味了，所以宁可自己消化。你在安静里待得住，还能待出东西来。',
    tags: ['孤绝', '内省', '沉默'],
    advice: '你把孤独过成了手艺。但孤独不该是唯一的房间，偶尔开窗，让风吹进来。',
    verse: 'Du mußt dein Leben ändern.',
    verseCn: '你必须改变你的生活。',
    verseSrc: '《阿波罗躯干》'
  },
  {
    id: 'eliot', name: '艾略特', layer: 'foreign', era: '1888—1965',
    birth: 1888,
    en: 'T. S. Eliot',
    vec: { rushi: 4.3, chushi: 7.6, xionghun: 6.1, youwei: 6.7, qingre: 1.3, lileng: 9, shoulv: 7.9, poge: 6.7 },
    persona: '你看这个时代看得很冷。你不觉得热闹是好事，你觉得那都是空的回声。你写东西像在拼碎片，因为你觉得完整的东西已经不在了。',
    tags: ['冷眼', '虚无', '破碎'],
    advice: '你把世界拆开看得太清楚了。有时候不拆，就那么用着，也能过。',
    verse: 'April is the cruellest month.',
    verseCn: '四月是最残忍的月份。',
    verseSrc: '《荒原》'
  },
  {
    id: 'borges', name: '博尔赫斯', layer: 'foreign', era: '1899—1986',
    birth: 1899,
    en: 'Jorge Luis Borges',
    vec: { rushi: 2.2, chushi: 8.8, xionghun: 4.3, youwei: 7, qingre: 1.6, lileng: 9.4, shoulv: 4.9, poge: 7 },
    persona: '你活在脑子里。真实的世界对你来说只是素材，你更愿意在里面再造一个。你着迷于迷宫、镜子、无限，因为那些东西没有尽头。',
    tags: ['思辨', '玄思', '繁复'],
    advice: '你造的世界比这个好看，但这个世界里有人等你。别一直在迷宫里。',
    verse: 'El universo (que otros llaman la Biblioteca)…',
    verseCn: '宇宙（别人管它叫图书馆）……',
    verseSrc: '《巴别图书馆》'
  },
  {
    id: 'neruda', name: '聂鲁达', layer: 'foreign', era: '1904—1973',
    birth: 1904,
    en: 'Pablo Neruda',
    vec: { rushi: 8.5, chushi: 2.8, xionghun: 8.5, youwei: 4, qingre: 9.4, lileng: 3.1, shoulv: 2.8, poge: 8.8 },
    persona: '你爱得很响。你不觉得爱要藏着，你觉得爱就要说出来，说得越具体越好。你对人也这样，对国家也这样，什么都往里投。',
    tags: ['热烈', '具象', '丰沛'],
    advice: '你给出去的东西太多了，多到自己剩不下什么。留一点给自己。',
    verse: 'Puedo escribir los versos más tristes esta noche.',
    verseCn: '今夜我可以写下最哀伤的诗句。',
    verseSrc: '《今夜我可以写》'
  },
  {
    id: 'pushkin', name: '普希金', layer: 'foreign', era: '1799—1837',
    birth: 1799,
    en: 'Alexander Pushkin',
    vec: { rushi: 7, chushi: 3.1, xionghun: 7, youwei: 4.3, qingre: 7, lileng: 5.8, shoulv: 9, poge: 3.7 },
    persona: '你什么都来得快：爱得快，气得快，写得更快。你不喜欢绕，你觉得话就该直着说。你身上有种明亮的急。',
    tags: ['迅疾', '率直', '明朗'],
    advice: '你的急让你活得痛快，也让你输过几次不该输的。有些事值得等一等。',
    verse: 'Я вас любил: любовь еще, быть может…',
    verseCn: '我曾经爱过你：爱情，也许……',
    verseSrc: '《我曾经爱过你》'
  },
  {
    id: 'tagore', name: '泰戈尔', layer: 'foreign', era: '1861—1941',
    birth: 1861,
    en: 'Rabindranath Tagore',
    vec: { rushi: 5.5, chushi: 6.4, xionghun: 5.2, youwei: 7.3, qingre: 4.9, lileng: 7, shoulv: 5.2, poge: 4 },
    persona: '你看什么都带着温柔。不是没见过坏，是见过了还愿意好好说话。你相信小事里有神，一片叶子、一句道别，都值得认真。',
    tags: ['温润', '细微', '慈和'],
    advice: '你对所有人都温柔，温柔到自己那份委屈没地方放。也允许自己生一次气。',
    verse: 'Let life be beautiful like summer flowers and death like autumn leaves.',
    verseCn: '生如夏花之绚烂，死如秋叶之静美。',
    verseSrc: '《飞鸟集》'
  }
];
