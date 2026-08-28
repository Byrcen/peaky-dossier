/* v4 Task 10: 账房席人声层。
   FAMILY_REMARKS —— cost 盘与命运签结算后,家里人隔着桌子说的那一句(押错/押中各一)。
   CLERK_LETTERS  —— 五种结局各一封信,压在案卷最后一页;正文里的 {bestBet}/{worstBet}
                     由 ledger 层填成玩家自己那两笔(渲染在后续任务里做)。 */

var FAMILY_REMARKS=[
 {marketId:"m-c1-shield",
  wrongZh:"查理叔把烟斗磕在栏杆上:'丹尼替他挡了那一枪。你连他的名字都没写进这本账。'",
  wrongEn:"Charlie knocks his pipe out on the rail: 'Danny stepped in front of that bullet. You never even put his name in the book.'",
  rightZh:"查理叔没抬头,只说了一句:'丹尼那一行留着,别划掉。'",
  rightEn:"Charlie doesn't look up. 'Leave Danny's line where it is. Don't cross it out.'"},

 {marketId:"m-c2-big",
  wrongZh:"Polly 把账本摔在你桌上:'你连这个家谁在流血都看不见。'",
  wrongEn:"Polly slams the ledger on your desk: 'You can't even see who in this family is bleeding.'",
  rightZh:"Polly 没说话,往你抽屉里放了一支新钢笔。",
  rightEn:"Polly says nothing — but leaves a new pen in your drawer."},

 {marketId:"m-c3-bullet",
  wrongZh:"艾达把请柬翻过来,推给你:'那天晚上站在他身边的是谁,你押的是另一个名字。'",
  wrongEn:"Ada turns the invitation over and pushes it across. 'You put your money on the wrong name for who was standing beside him that night.'",
  rightZh:"艾达看了你一眼:'原来你也听见那一声了。别学我哥怎么用它——记下来就够了。'",
  rightEn:"Ada looks at you. 'So you heard it too. Don't do what my brother does with it — just write it down.'"},

 {marketId:"m-c4-first",
  wrongZh:"艾斯梅把杯子推开:'先倒在门廊上的是我丈夫。你连他排第几个都记错了。'",
  wrongEn:"Esme pushes the cup away: 'The first one down on that step was my husband. You couldn't even get his number right.'",
  rightZh:"艾斯梅盯着那一行字看了很久:'至少在这本账上,约翰排在第一个。'",
  rightEn:"Esme stares at the line for a long time. 'At least in this book, John comes first.'"},

 {marketId:"m-c5-cost",
  wrongZh:"亚瑟一拳砸在桌沿:'田里躺着两个我认得的人!你把他们记到别人名下去了。'",
  wrongEn:"Arthur's fist comes down on the edge of the desk: 'Two men I knew were lying in that field! And you booked them under somebody else's name.'",
  rightZh:"亚瑟把那一行看完,摘了帽子:'……行。这两个名字,别让人擦掉。'",
  rightEn:"Arthur reads the line to the end and takes off his cap. '...Aye. Don't let anyone rub those two names out.'"},

 {marketId:"m-c6-curse",
  wrongZh:"莉齐的声音很轻:'那是我的女儿。你押的是她哥哥。'",
  wrongEn:"Lizzie's voice is very quiet. 'That was my daughter. You put your money on her brother.'",
  rightZh:"莉齐把那一页合上,手一直按在上面:'你早就知道了。……这个家的人,都是这样知道的。'",
  rightEn:"Lizzie closes the page and keeps her hand flat on it. 'You knew. ...Everyone in this family knows things that way.'"},

 {marketId:"m-c7-burn",
  wrongZh:"卷毛挠着马脖子:'他烧的又不是那些纸呀。……你猜错啦,别难过。'",
  wrongEn:"Curly scratches the horse's neck. 'Weren't the papers he burned, that. ...You got it wrong. Never mind, eh.'",
  rightZh:"卷毛咧开嘴笑:'我就说嘛!马知道的。马什么都知道。'",
  rightEn:"Curly grins wide. 'I said so, didn't I! The horse knew. The horse always knows.'"},

 {marketId:"w-bullet",
  wrongZh:"亚瑟把签子从你手里抽走:'帕姨的账不是给你押着玩的。押错了,更不是。'",
  wrongEn:"Arthur pulls the slip out of your hand. 'Pol's account isn't yours to bet on. Least of all to bet wrong.'",
  rightZh:"亚瑟看看签子,又看看你:'你押中了帕姨。……这事出了这间屋子就别再说。'",
  rightEn:"Arthur looks at the slip, then at you. 'You called it right about Pol. ...Don't say that outside this room.'"},

 {marketId:"w-sapphire",
  wrongZh:"艾斯梅把签子丢回给你:'石头的事,不是你们这种人拿铅笔算得出来的。'",
  wrongEn:"Esme tosses the slip back at you. 'Stones aren't something your sort works out with a pencil.'",
  rightZh:"艾斯梅盯着你的手看了一会儿:'原来你也看见了。那就别再看第二次。'",
  rightEn:"Esme looks at your hands for a moment. 'So you saw it too. Then don't look a second time.'"}
];

var CLERK_LETTERS={
 "family":{
  titleZh:"桌子那头的位子",titleEn:"A seat at the table",
  bodyZh:"写给那个坐在角落里记账的人:\n\n这些年你替这家人记下的每一笔,我都翻过。你押中的那一笔——{bestBet}——我看着你写下去,手没有抖;你押砸的那一笔——{worstBet}——我也没让人划掉,它得留在那儿,提醒你这活儿是拿命换的。\n\n这个家从来不缺敢开枪的人,缺的是敢把事情写下来的人。所以从今天起,你不必再站在门边等我们说完话。桌子那头有个位子,是你的。\n\n帕姨",
  bodyEn:"To the one who sits in the corner and keeps the book:\n\nI have read back every entry you made for this family. The one you called right — {bestBet} — I watched you write it, and your hand did not shake. The one you got wrong — {worstBet} — I would not let anyone strike out; it stays there, to remind you what this work is paid for.\n\nThis family has never been short of men willing to fire a gun. What it lacks is someone willing to write things down. So from today you needn't wait by the door until we've finished talking. There is a seat at the far end of the table, and it is yours.\n\nPolly"},

 "america":{
  titleZh:"一张单程船票",titleEn:"A one-way ticket",
  bodyZh:"账房:\n\n钱已经清了。你这几年在我家本子上进出的数目,我从头算过一遍,比我给亚瑟的那本干净。{bestBet} 那一笔,你赢的是我的钱,我认;{worstBet} 那一笔,你输的是你自己的,我也记着。\n\n我付过很多人的钱。真正值得付的只有两种人:替我挡过枪的,和算账算得比我还准的。你是后一种,所以我不留你。\n\n这里没有别的东西给你了。信封里是船票,利物浦开往纽约,单程。到了那边别再替谁记账——替你自己记。\n\n不必回信。\n\nT.S.",
  bodyEn:"Clerk:\n\nThe account is closed. I have gone back over every figure that passed through my books in your hand, and it is cleaner than the one Arthur keeps. {bestBet} — that money you won was mine, and I'll own it. {worstBet} — that money you lost was your own, and I've noted that too.\n\nI have paid a great many men. Only two kinds are ever worth paying: the ones who stood in front of a bullet for me, and the ones who counted better than I did. You are the second kind, which is why I am not keeping you.\n\nThere is nothing else here for you. In the envelope is a ticket, Liverpool to New York, one way. When you get there, don't keep books for anybody else. Keep them for yourself.\n\nNo reply required.\n\nT.S."},

 "garrison":{
  titleZh:"还在加里森",titleEn:"Still at the Garrison",
  bodyZh:"喂,账房:\n\n托米走了,大宅空着,酒馆还开着。我今天数了数,吧台后头还是那三本账,还是你的字。\n\n你押得最漂亮的一笔是 {bestBet},最难看的一笔是 {worstBet}。你们那套赔率我看不懂,可有一样我看得懂:你没发财,也没欠债,你还坐在这儿。\n\n帕姨的杯子还在架子上,谁也没敢收;她那个位子照旧空着。你要是坐过去,我不拦你——但你要是不坐,我也懂。\n\n在我们这个家里,这已经算是个不错的结局了。明天照常开门。\n\n亚瑟",
  bodyEn:"Oi, clerk:\n\nTommy's gone, the big house is empty, the pub's still open. I counted today: same three ledgers behind the bar, still your handwriting.\n\nThe finest bet you made was {bestBet}. The ugliest was {worstBet}. I don't understand your odds and your columns, but I understand this much — you didn't get rich, you didn't end up owing, and you're still sat there.\n\nPol's cup is still on the shelf. Nobody's had the nerve to move it, and her chair's still empty. If you want to sit there, I'll not stop you — and if you don't, I understand that an' all.\n\nIn this family, that counts as a decent ending. We open again tomorrow.\n\nArthur"},

 "red-ink":{
  titleZh:"红墨水",titleEn:"Red ink",
  bodyZh:"孩子:\n\n我在这条河边替他们收过很多人的账,你这一本是最难看的。{bestBet} 你确实赢过一次,我记得;可 {worstBet} 一笔就把它抹平了,后头还欠着。\n\n听我一句:谢尔比家不打欠他们钱的人。他们只是让你一直坐着,一直记,一直还。年头一长,你就会以为这就是你的位子了。\n\n把笔放下,趁天没亮走。船厂那边缺人,不问出身。\n\n查理",
  bodyEn:"Lad:\n\nI've collected on a lot of men down this cut, and your book is the worst of them. {bestBet} — aye, you won that one, I remember. But {worstBet} wiped it flat, and there's still a figure under it.\n\nTake this from me: the Shelbys don't beat men who owe them. They just keep you sitting there, keeping the book, paying it down. Give it enough years and you'll start believing that chair is yours.\n\nPut the pen down and go before it gets light. The boatyard's short of hands, and they don't ask where you came from.\n\nCharlie"},

 "gypsy-eye":{
  titleZh:"吉普赛之眼",titleEn:"The gypsy eye",
  bodyZh:"(这封信压在案卷最后一页,墨水已经旧了。)\n\n我趁还活着把它留在这儿,因为我知道你会翻到最后一页——你们这种人都会翻到最后一页。\n\n你押中了 {bestBet},也押中了那些没有人愿意押的。你写下的每一条命,都在它该死的那一天死了。{worstBet} 那一笔你看走了眼——可那一笔,不关人命。\n\n孩子,这不是运气。茶渣里有的东西,你的账本里也有。别把这只眼睛卖给任何人。\n\n帕姨",
  bodyEn:"(This letter was pressed into the last page of the dossier. The ink is old.)\n\nI'm leaving it here while I'm still above ground, because I know you'll turn to the last page. Your sort always turns to the last page.\n\nYou called {bestBet}, and you called the ones nobody else would touch. Every life you wrote down died on the day it was meant to. {worstBet} you misread — but that one wasn't about a life.\n\nChild, this isn't luck. What sits in the leaves sits in your ledger too. Don't sell that eye to anybody.\n\nPolly"}
};
