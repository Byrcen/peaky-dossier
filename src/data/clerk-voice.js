/* v4 Task 10: 账房席人声层。
   FAMILY_REMARKS —— cost 盘与命运签结算后,家里人隔着桌子说的那一句(押错/押中各一)。
   CLERK_LETTERS  —— 五种结局各一封信,压在案卷最后一页;正文里的 {bestBet}/{worstBet}
                     由 ledger 层填成玩家自己那两笔(渲染在后续任务里做)。 */

var FAMILY_REMARKS=[
 {marketId:"m-c1-shield",
  wrongZh:"查理叔把烟斗在栏杆上磕了磕:'丹尼在这院子里牵了三年马。你认得他的马,认不得他。'",
  wrongEn:"Charlie knocks his pipe out on the rail. 'Danny led horses in this yard for three years. You know his horse. You never knew him.'",
  rightZh:"查理叔没抬头,手里还在盘那截缆绳:'丹尼那一行留着。别划掉。'",
  rightEn:"Charlie doesn't look up; he goes on coiling the rope. 'Leave Danny's line. Don't cross it out.'"},

 {marketId:"m-c2-big",
  wrongZh:"Polly 把账本摔在你桌上:'你连这个家谁在流血都看不见。'",
  wrongEn:"Polly slams the ledger on your desk: 'You can't even see who in this family is bleeding.'",
  rightZh:"Polly 没说话,往你抽屉里放了一支新钢笔。",
  rightEn:"Polly says nothing — but leaves a new pen in your drawer."},

 {marketId:"m-c3-bullet",
  wrongZh:"艾达把那张座位表推过来,指甲点在一个名字上:'她一整晚就坐在这儿。你倒是往别处看的。'",
  wrongEn:"Ada slides the seating plan across and sets a fingernail on one name. 'She sat right there all evening. You were looking somewhere else.'",
  rightZh:"艾达看了你一眼:'你也听见那一声了。我哥拿它换了四年枪响——你写下来,写完就合上。'",
  rightEn:"Ada glances at you. 'So you heard it too. My brother turned that cry into four years of gunfire. You — write it down, then close the book.'"},

 {marketId:"m-c4-first",
  wrongZh:"艾斯梅把杯子推开:'那天早上他还蹲着给最小的那个系鞋带。你们的本子上,他连头一行都排不上。'",
  wrongEn:"Esme pushes the cup away. 'That morning he was down on one knee tying the little one's shoelace. In your book he doesn't even make the top line.'",
  rightZh:"艾斯梅盯着那一行看了很久,才把手指挪开:'约翰。头一个。这一回你们没把他往后排。'",
  rightEn:"Esme stares at the line a long while before she moves her finger off it. 'John. First. For once you didn't put him further down.'"},

 {marketId:"m-c5-cost",
  wrongZh:"亚瑟一拳砸在桌沿上:'那天早上我把阿贝拉马从草里翻过来,他身上还是热的。你在这儿写的是谁的名字?'",
  wrongEn:"Arthur's fist comes down on the edge of the desk. 'That morning I turned Aberama over in the wet grass and he was still warm. Whose name have you got written down there?'",
  rightZh:"亚瑟把那一行从头看到尾,摘下帽子搁在桌上:'……两个名字。写重一点,别让人擦掉。'",
  rightEn:"Arthur reads the line right through, takes off his cap and lays it on the desk. '...Two names. Press harder. Don't let anyone rub them out.'"},

 {marketId:"m-c6-curse",
  wrongZh:"莉齐没有抬眼,声音很轻:'她的鞋还摆在楼梯口,谁都不敢收走。这本账上,她连名字都没有。'",
  wrongEn:"Lizzie doesn't look up. Her voice is very quiet. 'Her shoes are still by the stairs. Nobody dares move them. And her name isn't even in this book.'",
  rightZh:"莉齐把那一页合上,手按在上面没挪开:'你早就知道了。……这个家里,谁都是先知道,再眼睁睁看着。'",
  rightEn:"Lizzie closes the page and keeps her hand flat on it. 'You knew. ...In this house everyone knows first, and then just watches it happen.'"},

 {marketId:"m-c7-burn",
  wrongZh:"卷毛一边给马刷毛一边说:'纸有什么好烧的呀。托米烧的那个,跟了他好多年——马都不肯往那边走。'",
  wrongEn:"Curly keeps brushing the horse. 'What's the good of burning paper, eh? What Tommy burned had been following him for years. Horse wouldn't go near it.'",
  rightZh:"卷毛咧开嘴笑了:'我就说嘛!那天马站着一动不动,耳朵一直朝着火那边。马都知道的。'",
  rightEn:"Curly grins wide. 'I said so, didn't I! The horse stood dead still that day, ears turned to the fire the whole time. Horses know.'"},

 {marketId:"w-bullet",
  wrongZh:"亚瑟把签子从你手里抽走,捏成一团:'帕姨身上的事,轮不到你在纸上算。'",
  wrongEn:"Arthur takes the slip out of your hand and crushes it. 'What was done to Pol doesn't get worked out on paper. Not by you.'",
  rightZh:"亚瑟盯着签子看了一会儿,又抬眼看你:'……收起来。这张纸要是让帕姨看见,你今晚就别回家了。'",
  rightEn:"Arthur stares at the slip a moment, then looks up at you. '...Put it away. If Pol ever sees that piece of paper, you'll not be going home tonight.'"},

 {marketId:"w-sapphire",
  wrongZh:"卷毛把手往裤子上擦了又擦,退开半步:'那种石头,我看都不敢看。你倒还敢把它写在纸上。'",
  wrongEn:"Curly wipes his hands on his trousers, over and over, and takes half a step back. 'I'd not even look at a stone like that. And you go writing it down on paper.'",
  rightZh:"卷毛压低了嗓子:'你看见它了,是不是。……那你今晚别一个人待着。马棚里有灯,你上来。'",
  rightEn:"Curly drops his voice. 'You saw it, didn't you. ...Then don't be on your own tonight. There's a lamp in the stable. You come up.'"}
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
