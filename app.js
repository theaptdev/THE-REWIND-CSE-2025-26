/* ============================================================
   THE BACKDOOR ARCHIVE
   CSC × Economics, OAU — 10 Nov 2025 → 4 Dec 2026
   Every number below is counted from the group's own export.
   ============================================================ */

const D = {
  total: 16766,
  people: 107,
  activeDays: 356,
  spanDays: 390,
  media: 3837,
  links: 434,
  deleted: 243,
  edited: 214,
  happyBdays: 397,
  where: 225,
  online: 50,
  anon: 53,
  atall: 443,
  bareAll: 181,
  mentionsCR: 279,
  replyMedian: 1,
  fastReply: 71,
  exchanges: 954,
  monthly: [1975, 1406, 1411, 904, 471, 741, 533, 1491, 2014, 1243, 532, 1360, 2002, 683],
  months: ["NOV", "DEC", "JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"],
  hourly: [242, 57, 33, 14, 12, 24, 91, 322, 689, 1230, 1141, 998, 981, 933, 892, 867, 730, 1000, 931, 1108, 1154, 1294, 1408, 615],
  weekday: [["MON", 2943], ["TUE", 2353], ["WED", 2320], ["THU", 3991], ["FRI", 1765], ["SAT", 1757], ["SUN", 1637]],
  peopleTop: [
    ["Ayoola", 3268],
    ["Deola Demon", 1219],
    ["Benjamin", 1043],
    ["Peter", 849],
    ["Daniel V.", 638],
    ["Peter phantom", 576],
    ["Adebola", 522],
    ["Babadeyinwa", 513]
  ],
  emoji: [["😂", 1094], ["🔥", 623], ["😭", 396], ["🌚", 165], ["🎉", 148], ["❤", 147], ["🙏", 145], ["😹", 114]],
  words: [["dey", 644], ["sha", 394], ["omo", 387], ["una", 312], ["abeg", 300], ["abi", 188], ["wetin", 129], ["wey", 114], ["shey", 80], ["ehn", 37], ["chai", 23], ["na so", 11]],
  shortMsgs: [["@all", 181], ["Yes", 74], ["Okay", 48], ["Yh", 45], ["No", 42], ["Thank you", 39], ["Sharp", 27], ["?", 19]]
};

/* 390 daily message counts, starting Monday 10 Nov 2025 */
const DAILY = ("60,272,300,320,94,48,31,143,113,74,63,152,29,41,154,33,11,12,3,19,3,92,59,16,6,6,15,5,11,7,100,313,92,0,15,43,31,10,88,14,24,30,87,11,0,76,162,75,0,2,14,2,9,5,26,3,32,12,39,13,38,13,2,50,32,12,57,9,19,47,50,36,54,4,7,381,268,61,22,21,39,17,33,126,22,39,28,11,7,0,1,18,7,11,28,19,239,0,27,38,66,64,11,25,36,13,2,5,28,28,5,7,11,14,1,38,11,44,34,15,3,1,0,0,4,25,27,40,20,45,12,0,49,0,4,1,9,11,29,0,16,0,9,44,37,1,2,2,2,12,16,7,4,8,67,4,10,21,10,0,17,57,20,38,53,9,37,85,52,114,3,0,11,0,20,2,2,2,2,35,17,11,13,14,3,8,12,6,78,4,31,15,16,13,30,43,53,10,20,2,19,5,36,37,16,47,14,19,1,17,69,11,41,19,35,10,9,53,33,17,41,21,7,16,39,51,98,622,29,9,23,46,41,34,2,27,10,134,109,92,16,38,30,34,4,44,21,101,77,64,9,2,28,96,127,238,68,0,33,85,28,24,127,312,6,70,97,45,107,13,16,120,31,31,145,47,15,13,4,9,125,39,73,10,34,79,3,2,2,28,17,15,1,20,26,36,13,6,7,2,0,0,1,8,0,56,0,12,29,4,7,32,8,0,74,13,8,10,1,96,71,3,0,28,7,61,2,0,4,0,0,0,1001,3,3,0,95,4,11,3,3,41,0,0,0,41,53,2,3,1,1,0,1,3,0,24,6,0,1,15,25,0,2,118,21,4,7,2,7,150,5,416,65,25,18,15,41,20,134,180,357,100,7,2,0,259,416,174,68,25").split(",").map(Number);

/* ---------------- tiny helpers ---------------- */
const num = n => n.toLocaleString("en-US");
const pad = n => String(n).padStart(2, "0");

function heatmap() {
  const start = new Date(2025, 10, 10);
  const months = [];
  const byKey = {};
  DAILY.forEach((v, i) => {
    const d = new Date(start);
    d.setDate(d.getDate() + i);
    const key = d.getFullYear() + "-" + d.getMonth();
    if (!byKey[key]) { byKey[key] = []; months.push(key); }
    byKey[key][d.getDate() - 1] = v;
  });
  const names = ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"];

  const rows = months.map(key => {
    const [y, m] = key.split("-").map(Number);
    const len = new Date(y, m + 1, 0).getDate();
    let cells = "";
    for (let d = 0; d < len; d++) {
      const v = byKey[key][d];
      if (v === undefined) { cells += `<i class="void"></i>`; continue; }
      let c = "";
      if (v >= 600) c = "l6";
      else if (v >= 250) c = "l5";
      else if (v >= 100) c = "l4";
      else if (v >= 40) c = "l3";
      else if (v >= 10) c = "l2";
      else if (v > 0) c = "l1";
      cells += `<i class="${c}" title="${d + 1} ${names[m]} ${y} — ${v} messages"></i>`;
    }
    return `<div class="cal__row"><span class="cal__mon">${names[m]}</span><div class="cal__days">${cells}</div></div>`;
  }).join("");

  return `<div class="cal">${rows}</div>
    <div class="heat__key">quiet
      <i class="l1"></i><i class="l2"></i><i class="l3"></i><i class="l4"></i><i class="l5"></i><i class="l6"></i>
      loud</div>`;
}

function months() {
  const max = Math.max(...D.monthly);
  return `<div class="months__wrap"><div class="months">${D.monthly.map((v, i) => {
    const h = Math.max(3, (v / max) * 100);
    const peak = v === max ? " is-peak" : "";
    return `<div class="mon${peak}"><i style="height:${h}%"></i><span>${D.months[i]}</span></div>`;
  }).join("")}</div></div>`;
}

function clock() {
  const max = Math.max(...D.hourly);
  const peak = D.hourly.indexOf(max);
  const hands = D.hourly.map((v, h) => {
    const height = 3.5 + 18 * Math.sqrt(v / max);
    return `<i class="hand${h === peak ? " is-peak" : ""}" style="--i:${h};--h:${height.toFixed(1)}"></i>`;
  }).join("");
  const wvals = D.weekday.map(w => w[1]);
  const wmax = Math.max(...wvals), wmin = Math.min(...wvals);
  const week = D.weekday.map(([n, v]) => {
    const h = 2.6 + 5.4 * (v - wmin) / (wmax - wmin);
    return `<div class="${n === "THU" ? "on" : ""}"><i style="--wh:${h.toFixed(2)}"></i>${n[0]}</div>`;
  }).join("");
  return `<div class="clockwrap">
      <div class="clock">${hands}
        <div class="hub"><b>${pad(peak)}:00</b><span>${num(max)} messages</span></div>
      </div>
      <div class="weekday">${week}</div>
    </div>`;
}

function rows(list) {
  const max = list[0][1];
  return `<div class="rows">${list.map(([n, v]) => `
    <div class="row"><b>${n}</b>
      <span class="track"><i style="width:${(v / max) * 100}%"></i></span>
      <em>${num(v)}</em></div>`).join("")}</div>`;
}

function dots(off) {
  let out = "";
  for (let i = 0; i < D.people; i++) out += `<i class="${i < off ? "off" : ""}"></i>`;
  return `<div class="dots">${out}</div>`;
}

function strikeLines(n) {
  let out = "";
  for (let i = 0; i < n; i++) {
    out += `<span class="wallline" style="width:${58 + ((i * 37) % 40)}%"></span>`;
  }
  return `<div class="paperstack">${out}</div>`;
}

/* ---------------- the deck ---------------- */
const SLIDES = [
  {
    id: "cover", tone: "dark", accent: "lime", raw: true,
    note: "CSC × ECONOMICS · OAU · it plays itself, or swipe at your own pace"
  },
  {
    id: "ledger", tone: "paper", accent: "coral",
    k: "THE WHOLE YEAR", eyebrow: "13 months, counted",
    title: "16,766<br>messages",
    sub: "That's 43 messages a day, every day, for a whole year.",
    visual: `<div class="stats">
      <div class="stat"><b>${D.people}</b><span>people in here</span></div>
      <div class="stat"><b>${D.activeDays}</b><span>days somebody<br>said something</span></div>
      <div class="stat"><b>${num(D.media)}</b><span>files sent</span></div>
      <div class="stat"><b>${D.spanDays}</b><span>days altogether</span></div>
    </div>`,
    note: `only 34 of the ${D.spanDays} days went completely quiet.`
  },
  {
    id: "names", tone: "dark", accent: "sky",
    k: "THE NAME", eyebrow: "This group has had four names",
    title: "It started<br>as “Deola”",
    sub: "Ayoola created it at 12:57pm. Four hours later it had a proper name. Three weeks after that, it became the Backdoor.",
    visual: `<div class="names">
      <div class="name"><b>Deola</b><i>10 Nov 2025 · 12:57pm</i></div>
      <div class="name"><b>CSC Economics 24/25<br>(Discussion group)</b><i>same day · 5:16pm</i></div>
      <div class="name"><b>CSC Economics 24/25<br>(Backdoor group)</b><i>14 Nov 2025</i></div>
      <div class="name"><b>CSC Economics 25/26<br>(Backdoor group)</b><i>16 Sep 2026</i></div>
    </div>`,
    note: `the last rename was to make room for the new 100 level.`
  },
  {
    id: "wall", tone: "dark", accent: "lime",
    k: "THE WALL", eyebrow: "One square = one day",
    title: "Every day,<br>one square",
    sub: "The brighter the square, the noisier the day. The blank ones are the group sleeping.",
    visual: heatmap(),
    note: `<b>8 October</b> is the bright white square. That was the giveaway.`
  },
  {
    id: "rhythm", tone: "paper", accent: "gold",
    k: "THE RHYTHM", eyebrow: "Messages per month",
    title: "November is<br>always loud",
    sub: "Look at March and September — the two months nobody had the energy to type.",
    visual: months(),
    note: `quietest: March, <b>471</b> messages. loudest: July, <b>2,014</b>.`
  },
  {
    id: "clock", tone: "dark", accent: "coral",
    k: "THE CLOCK", eyebrow: "When the group is awake",
    title: "Thursday is<br>our day",
    sub: "The bars run from midnight round to 11pm. Almost everybody shows up after 9.",
    visual: clock(),
    note: `3,991 messages on Thursdays. exactly <b>12</b> at 4am, all year.`
  },
  {
    id: "giveaway", tone: "paper", accent: "rose",
    k: "THE GIVEAWAYS", eyebrow: "Three in one year",
    title: "Somebody was<br>always giving<br>something away",
    small: true,
    sub: "A perfume in February. A birthday giveaway in August. Account numbers in October. The group never turned one down.",
    visual: `<div class="names">
      <div class="name"><b>18 February</b><i>a perfume, dropped mid-conversation</i></div>
      <div class="name"><b>19 August</b><i>“Is he aware he's doing the giveaway? 😂”</i></div>
      <div class="name"><b>8 October</b><i>account numbers · 1,001 messages</i></div>
    </div>`,
    note: `“How many times una dey do this giveaway abeg 😭” — 8 October, 9:59pm`
  },
  {
    id: "harvest", tone: "paper", accent: "gold",
    k: "8 OCT 2026", eyebrow: "The day the group broke",
    title: "The Great<br>Opay Harvest",
    sub: "One thousand and one messages in a single day, because somebody mentioned money and everybody had an account number.",
    visual: `<div class="chonk">8 OCT</div>
      <div class="stats" style="margin-top:1.2em">
        <div class="stat"><b>872</b><span>messages after 9pm</span></div>
        <div class="stat"><b>21</b><span>people typing</span></div>
      </div>`,
    note: `that's three quarters of October, in one night. the next loudest day managed <b>622</b>.`
  },
  {
    id: "precise", tone: "paper", accent: "lilac",
    k: "THE PRECISION", eyebrow: "How that giveaway ended",
    title: "9:36:59",
    sub: "Somebody sat with one eye on the clock and typed the time to the second.",
    visual: `<div class="digitbox">9<em>:</em>36<em>:</em>59</div>
      <p class="small" style="text-align:center;margin-top:1.6em">Posted at 9:36pm. The rule changed over at 9:37.<br>One rule, one clock, one answer that ended the argument.</p>
      <p class="small" style="text-align:center;margin-top:1.2em">Nobody has been that exact before or since.</p>`,
    note: `the most precise message in ${num(D.total)}.`
  },
  {
    id: "dump", tone: "paper", accent: "sky",
    k: "THE PHOTOCOPIER", eyebrow: "19 Nov 2025 · 5:23pm",
    title: "36 messages<br>in one minute",
    sub: "One person uploaded a week of notes, one page at a time, before anybody could ask for them.",
    visual: `<div class="ticks">${Array.from({ length: 36 }, () => `<i></i>`).join("")}</div>
      <p class="small" style="text-align:center;margin:.2em 0 1.6em">One square, one message, one minute.</p>
      <div class="stats">
        <div class="stat"><b>${num(D.media)}</b><span>files sent</span></div>
        <div class="stat"><b>${num(D.links)}</b><span>links shared</span></div>
      </div>`,
    note: `also <b>${D.deleted}</b> deleted and <b>${D.edited}</b> edited messages. nobody's perfect.`
  },
  {
    id: "jasmine", tone: "paper", accent: "lime",
    k: "THE MATERIALS", eyebrow: "When a course got hard",
    title: "Jasmine has<br>the files",
    sub: "314 messages, 59 files, and a reputation. When somebody needed resources, they asked for her by name.",
    visual: `<div class="quote">“Do you have any resources as useful and ‘make sense’ as this? Cause it cooked.”<cite>Samuel M. · 20 August</cite></div>
      <div class="quote">“Oya who get materials @Jasmine. Hwfar”<cite>Daniel V. · 21 August</cite></div>`,
    note: `top file senders: Ayoola 659, Deola 467, Benjamin 367, Oreoluwa 197. no group chat survives without them.`
  },
  {
    id: "allwars", tone: "dark", accent: "lime",
    k: "THE @ALL WARS", eyebrow: "Five characters, whole group",
    title: "“@all”",
    sub: "181 messages were nothing but that. Some people loved it. Some people updated WhatsApp twice trying to escape it.",
    visual: `<div class="quote">“This thing is still not working 😭 After updating twice.”<cite>Peter · 14 February</cite></div>
      <p class="small" style="margin-top:2em">The answer came from someone else: “It only works if u are an admin.” Nothing was resolved.</p>`,
    note: `${D.atall} “@all” tags in total. the admins are not sorry.`
  },
  {
    id: "talkers", tone: "paper", accent: "lime",
    k: "THE TALKERS", eyebrow: "Who actually does the talking",
    title: "Ten people,<br>half the group",
    sub: "These eight alone sent more than half of everything. The rest of us were… present.",
    visual: rows(D.peopleTop),
    note: `the top 10 sent <b>57%</b> of every message in this group.`
  },
  {
    id: "cr", tone: "forest", accent: "gold", say: true,
    k: "THE PRINCIPAL", eyebrow: "Most mentioned human",
    title: "Ayoola carried<br>this group.",
    sub: "Class rep. Road manager. Principal. He sent 3,268 messages — 19.5% of everything — and got tagged 279 times, usually followed by a question he'd already answered.",
    visual: `<div class="stats">
      <div class="stat"><b>3,268</b><span>messages sent</span></div>
      <div class="stat"><b>168</b><span>times he said<br>thank you</span></div>
    </div>`,
    note: `Somebody once called him the “Nonchalant CR”. He never denied it.`
  },
  {
    id: "quiet", tone: "dark", accent: "gold",
    k: "THE QUIET ONES", eyebrow: "107 people joined. Not all of them spoke.",
    title: "Most of this<br>group just<br>watched",
    small: true,
    sub: "Every dot is a person. The hollow ones sent 50 messages or fewer.",
    visual: `${dots(59)}
      <p class="small" style="text-align:center">Five people sent exactly one message and then went back to their lives.</p>`,
    note: `counted, never named. <b>35 people</b> sent 20 or fewer.`
  },
  {
    id: "emoji", tone: "paper", accent: "coral",
    k: "THE FACES", eyebrow: "The group's favourite emojis",
    title: "😂 is not<br>a reaction",
    sub: "Here it's punctuation. 1,094 of them, roughly one for every joke.",
    visual: `<div class="shelf">${D.emoji.map(([e, c]) => `<div class="emo"><b>${e}</b><span>${num(c)}</span></div>`).join("")}</div>`,
    note: `🔥 came second with 623. the group thinks almost everything is fire.`
  },
  {
    id: "words", tone: "dark", accent: "lime",
    k: "THE DICTIONARY", eyebrow: "Words that only make sense here",
    title: "Dey. Sha.<br>Omo.",
    sub: "Fourteen months of talking produced its own dialect. No textbook required.",
    visual: `<div class="pills">${D.words.map(([w, c]) => `<span class="pill">${w}<b>${num(c)}</b></span>`).join("")}</div>
      <p class="small" style="margin-top:2.4em">“Dey” wins. It appears in more sentences than the word “the” would like.</p>`,
    note: `“abeg” showed up <b>300</b> times, almost always right before a favour.`
  },
  {
    id: "short", tone: "paper", accent: "sky",
    k: "THE SHORT ANSWERS", eyebrow: "What we actually type",
    title: "“Yes.”<br>“Okay.”<br>“Sharp.”",
    small: true,
    sub: "A whole conversation, in one word, at 9am.",
    visual: `<div class="chat">${D.shortMsgs.map(([t, c]) => `<div class="chat__row"><span class="chat__b">${t}</span><em>${num(c)}</em></div>`).join("")}</div>`,
    note: `181 of these were nothing but “@all”. the entire group, summoned with five characters.`
  },
  {
    id: "where", tone: "paper", accent: "sky",
    k: "THE NAVIGATION", eyebrow: "The eternal question",
    title: "Where<br>exactly?",
    sub: "225 messages contain the word “where”. Ajose. FBLT. Agric. Telepresence. HSLT.",
    visual: `<div class="big" style="text-align:center;margin:0.2em 0 0.4em">${D.where}<small style="font-size:0.16em;letter-spacing:.2em;display:block;margin-top:.9em;font-family:var(--mono);font-weight:400;opacity:.6">MESSAGES ASKING “WHERE”</small></div>
      <p class="small" style="text-align:center">The lecture hall was always one more turn away.<br>Somebody always answered anyway.</p>`,
    note: `the timetable said one thing. the group always knew another.`
  },
  {
    id: "online", tone: "dark", accent: "sky",
    k: "THE UNCERTAINTY", eyebrow: "The second eternal question",
    title: "Is it<br>online?",
    sub: "50 messages ask that exact thing. The answer was almost always no.",
    visual: `<div class="bignum">${D.online}<small>MESSAGES ASKING IF CLASS IS ONLINE</small></div>
      <p class="small" style="text-align:center;margin-top:2.2em">1 December, 6:55am: “Is csc 201 online”<br>7:11am: “don't believe so.”</p>`,
    note: `the uncertainty is basically part of the syllabus.`
  },
  {
    id: "timetable", tone: "paper", accent: "gold",
    k: "THE TIMETABLE", eyebrow: "33 messages of pure confusion",
    title: "Which<br>timetable?",
    sub: "The department had one. The class board had another. Somebody's phone had a third.",
    visual: `<div class="quote">“Different timetable sha.”<cite>Tosin</cite></div>
      <div class="quote">“This isn't the timetable the math department released.”<cite>Stella</cite></div>
      <div class="quote">“Please download class board, your timetable is there.”<cite>Ayoola</cite></div>`,
    note: `the class board got a new code in November. everybody survived, nobody was on time.`
  },
  {
    id: "helpdesk", tone: "paper", accent: "sky",
    k: "THE HELP DESK", eyebrow: "Who asks, who answers",
    title: "The help desk<br>never closes",
    sub: "The same person asked the most questions and answered the most. Draw your own conclusions.",
    visual: `<div class="cols">
        <div>
          <h4>Asked the most</h4>
          <div class="rank"><b>1</b><span>Ayoola</span><em>247</em></div>
          <div class="rank"><b>2</b><span>Peter</span><em>133</em></div>
          <div class="rank"><b>3</b><span>Manuel</span><em>68</em></div>
          <div class="rank"><b>4</b><span>Deola</span><em>66</em></div>
        </div>
        <div>
          <h4>Answered the most</h4>
          <div class="rank"><b>1</b><span>Ayoola</span><em>166</em></div>
          <div class="rank"><b>2</b><span>Deola</span><em>70</em></div>
          <div class="rank"><b>3</b><span>Adedoyin</span><em>52</em></div>
          <div class="rank"><b>4</b><span>Daniel V.</span><em>52</em></div>
        </div>
      </div>
      <p class="small" style="margin-top:2em;text-align:center">An “answer” here means the first reply to a question within 15 minutes.</p>`,
    note: `1,221 questions were asked in total. 1,021 of them got an answer.`
  },
  {
    id: "cliques", tone: "paper", accent: "lilac",
    k: "THE FACTIONS", eyebrow: "Divided by courses, united by gist",
    title: "Which clique<br>were you in?",
    small: true,
    sub: "Every department has sub-cultures. Ours had four, and you belonged to at least two.",
    visual: `<div class="clique">
        <div class="cliquebar"><span class="clique__num">1</span>The birthday wish association</div>
        <div class="clique__who">Deola 24 · Ayoola 22 · Adedoyin 19</div>
      </div>
      <div class="clique">
        <div class="cliquebar"><span class="clique__num">2</span>The question department</div>
        <div class="clique__who">Ayoola 247 · Peter 133 · Manuel 68</div>
      </div>
      <div class="clique">
        <div class="cliquebar"><span class="clique__num">3</span>The 4am committee</div>
        <div class="clique__who">Daniel V. 48 · Benjamin 46 · Ayoola 38</div>
      </div>
      <div class="clique">
        <div class="cliquebar"><span class="clique__num">4</span>The file cabinet</div>
        <div class="clique__who">Ayoola 659 · Deola 467 · Benjamin 367</div>
      </div>`,
    note: `“basically a coalition of professional talkers.”`
  },
  {
    id: "election", tone: "dark", accent: "gold",
    k: "THE ELECTION", eyebrow: "24 January 2026",
    title: "The admin<br>campaign",
    sub: "Somebody needed to be made admin. Campaigning started immediately, in capital letters, with slogans.",
    visual: `<div class="quote">“Make una vote for ur boy Zeema / I'm one of u guys”<cite>Azeem · 12:33pm</cite></div>
      <div class="stamps" style="margin-top:2.6em">
        <span class="stamp">Vote LuxMundi 🔥</span>
        <span class="stamp">Admin challenge contd</span>
      </div>`,
    note: `33 reactions later, the anonymous night happened whether anybody voted or not.`
  },
  {
    id: "hangout", tone: "paper", accent: "rose",
    k: "THE HANGOUT", eyebrow: "25 June 2026",
    title: "The free<br>ticket",
    sub: "Somebody paid for two hangout tickets and offered the spare to any guy willing to come along. The group had thoughts.",
    visual: `<div class="quote">“Na man dey do man seh!”<cite>Ayoola · 8:17am</cite></div>
      <p class="small" style="margin-top:2.2em">By 11:31pm the same man was counting tickets in Yoruba: “Wa sanwo ticket meji oje naira ona egberun mewa.”</p>`,
    note: `622 messages that day. the second loudest day in the archive.`
  },
  {
    id: "exams", tone: "dark", accent: "gold",
    k: "THE TEST SEASON", eyebrow: "When the group gets serious",
    title: "Exam season<br>has a month",
    sub: "August, by a distance. Everything else was background noise about tests.",
    visual: `<div class="stats">
      <div class="stat"><b>139</b><span>messages about tests</span></div>
      <div class="stat"><b>126</b><span>about assignments</span></div>
      <div class="stat"><b>82</b><span>about exams</span></div>
      <div class="stat"><b>26</b><span>exam mentions<br>in August alone</span></div>
    </div>`,
    note: `GST 112 was suspended and rescheduled. the group heard it here first.`
  },
  {
    id: "notice", tone: "dark", accent: "sky",
    k: "THE NOTICE", eyebrow: "28 August 2026 · 2,666 characters",
    title: "Everybody<br>writes it<br>again",
    small: true,
    sub: "The GST 112 exam was suspended. The department's notice explained that even the people who had already written it would sit it again.",
    visual: `<div class="quote">“The Department understands that this aspect of the decision may be particularly painful for students who had already written their exams.”<cite>Department of History</cite></div>
      <p class="small" style="margin-top:2.2em">The day before, Oreoluwa had posted 500 revision questions in ten Google Forms. The group studied. Then the exam was cancelled anyway.</p>`,
    note: `somebody pasted all 2,666 characters. the group read every one of them.`
  },
  {
    id: "birthdays", tone: "dark", accent: "rose",
    k: "THE BIRTHDAYS", eyebrow: "397 birthday wishes",
    title: "Nobody<br>escaped",
    sub: "Every birthday got a wave. Some got six different names before lunch.",
    visual: `<div class="stamps">
        <span class="stamp">Happy birthday bro</span>
        <span class="stamp">Long life &amp; prosperity</span>
        <span class="stamp">Many happy returns</span>
      </div>
      <p class="small" style="margin-top:2.8em;text-align:center">Pick one. Send it. Repeat 397 times.<br>22 August, 7:23am: “Enjoy your special day, grand Principal.”</p>`,
    note: `${D.happyBdays} “happy birthday” messages in one year. nobody was forgotten.`
  },
  {
    id: "titles", tone: "paper", accent: "gold",
    k: "THE TITLES", eyebrow: "What we call Ayoola",
    title: "Six names,<br>one person",
    sub: "None of these are his real name. All of them stuck.",
    visual: `<div class="stamps" style="margin-top:1.2em">
        <span class="stamp">Principal</span>
        <span class="stamp">Road manager</span>
        <span class="stamp">Nonchalant CR</span>
        <span class="stamp">Best CR</span>
        <span class="stamp">Biggest</span>
        <span class="stamp">CSC. Economics. 001</span>
      </div>
      <p class="small" style="margin-top:2.6em;text-align:center">He answers to all six. He has to.</p>`,
    note: `the titles arrived on 22 August, his birthday, between 7am and noon.`
  },
  {
    id: "cantona", tone: "paper", accent: "gold",
    k: "THE NICKNAME", eyebrow: "Three mentions, no explanation",
    title: "Cantona",
    sub: "Somebody picked a nickname in July. By November it was being used as a whole sentence.",
    visual: `<div class="quote">“Mine is supposed to be Cantona”<cite>Abdulrahman · 28 July</cite></div>
      <div class="quote">“Cantona, you just can't 😂😂😂”<cite>Samuel M. · 16 November</cite></div>
      <div class="quote">“Sharp. Cantona ni seh.”<cite>Benjamin · 25 November</cite></div>`,
    note: `nobody has explained where it came from. nobody has stopped using it either.`
  },
  {
    id: "lore", tone: "paper", accent: "lilac",
    k: "THE LORE", eyebrow: "Words the group invented",
    title: "Shana →<br>Shanite",
    sub: "Somebody misspelt a name. The group turned it into a personality, then a whole belief system.",
    visual: `<div class="quote">“Always affirm you are a shana and you become a shanite.”<cite>8 August 2026 · 12:15am</cite></div>
      <div class="stamps" style="margin-top:2.4em">
        <span class="stamp">Brigadier Sapa General</span>
        <span class="stamp">Paste Aza</span>
      </div>`,
    note: `“brigadier sapa general” is the rank you get when the account balance is empty.`
  },
  {
    id: "anon", tone: "dark", accent: "sky",
    k: "THE RITUAL", eyebrow: "Anonymous night",
    title: "Four nights<br>of chaos,<br>on schedule",
    small: true,
    sub: "8pm, be there. The only event this group ever planned properly.",
    visual: `<div class="names">
      <div class="name"><b>24 January 2026</b><i>381 messages</i></div>
      <div class="name"><b>14 February 2026</b><i>239 messages</i></div>
      <div class="name"><b>1 March 2026</b><i>moved groups</i></div>
      <div class="name"><b>2 September 2026</b><i>“we're finally back”</i></div>
    </div>`,
    note: `one of them had to be relocated because outsiders found the link.`
  },
  {
    id: "streak", tone: "paper", accent: "coral",
    k: "THE STREAK", eyebrow: "3 May → 24 July 2026",
    title: "83 days<br>without<br>a gap",
    small: true,
    sub: "Not one silent day for almost three months. Not even the boring ones.",
    visual: `<div class="strip">${Array.from({ length: 83 }, () => `<i></i>`).join("")}</div>
      <p class="small" style="text-align:center;margin:.4em 0 1.8em">Every square is a day somebody spoke.</p>
      <div class="stats">
        <div class="stat"><b>83</b><span>days in a row</span></div>
        <div class="stat"><b>4</b><span>days, longest silence</span></div>
      </div>`,
    note: `that silence was 4–8 October. then came <b>1,001</b> messages in one night.`
  },
  {
    id: "speed", tone: "dark", accent: "lime",
    k: "THE REFLEX", eyebrow: "Question → answer",
    title: "One minute<br>flat",
    sub: "Ask something here and somebody replies before you can put your phone down.",
    visual: `<div class="speed">
        <div class="speed__num">1<em>min</em></div>
        <div class="speedbar"><i style="width:${D.fastReply}%"></i></div>
        <p class="speed__cap"><b>${D.fastReply}%</b> of ${num(D.exchanges)} questions were answered<br>in under a minute.</p>
        <p class="speed__cap" style="margin-top:1.6em"><b>84%</b> were answered within five.</p>
      </div>`,
    note: `half of all questions get an answer within a minute. this group does not leave you hanging.`
  },
  {
    id: "texts", tone: "paper", accent: "lilac",
    k: "THE WALL OF TEXT", eyebrow: "The longest message of the year",
    title: "8,717<br>characters",
    sub: "Fifty multiple-choice questions on computer “firsts”, pasted whole. No summary, no apology.",
    visual: `${strikeLines(9)}
      <div class="stats" style="margin-top:2em">
        <div class="stat"><b>8,717</b><span>characters in<br>one message</span></div>
        <div class="stat"><b>85</b><span>average characters<br>per message</span></div>
      </div>`,
    note: `longest average: <b>Amidat</b>, 85 characters a message across 293 messages.`
  },
  {
    id: "media", tone: "dark", accent: "sky",
    k: "THE DRAWER", eyebrow: "What else got sent",
    title: "Files, links<br>and flyers",
    sub: "Group invites, Google Forms, scholarship posters, TikToks at 1am.",
    visual: `<div class="stats">
      <div class="stat"><b>${num(D.media)}</b><span>files</span></div>
      <div class="stat"><b>${num(D.links)}</b><span>links</span></div>
      <div class="stat"><b>67</b><span>group invites</span></div>
      <div class="stat"><b>49</b><span>Google Forms</span></div>
    </div>`,
    note: `plus 28 X links, 16 TikToks, 15 YouTube links and 13 Telegram invites.`
  },
  {
    id: "greetings", tone: "paper", accent: "sky",
    k: "THE MANNERS", eyebrow: "Politeness, measured",
    title: "84 good<br>mornings",
    sub: "60 good evenings, 35 good afternoons, and exactly one good night.",
    visual: `<div class="rows">
        <div class="row"><b>Good morning</b><span class="track"><i style="width:100%"></i></span><em>84</em></div>
        <div class="row"><b>Good evening</b><span class="track"><i style="width:71%"></i></span><em>60</em></div>
        <div class="row"><b>Good afternoon</b><span class="track"><i style="width:42%"></i></span><em>35</em></div>
        <div class="row"><b>Good night</b><span class="track"><i style="width:2%"></i></span><em>1</em></div>
      </div>
      <p class="small" style="margin-top:2em">The group says hello far more than it says goodbye. Make of that what you like.</p>`,
    note: `somebody here treats this chat like a family group. we respect it.`
  },
  {
    id: "deleted", tone: "paper", accent: "coral",
    k: "THE REGRETS", eyebrow: "Gone, but screenshotted",
    title: "243 deleted,<br>214 edited",
    small: true,
    sub: "Somebody typed something, panicked, and removed it. Somebody else edited the same message five times.",
    visual: `<div class="strikelist">
        <div class="strike"><b>Abdulrahman</b><span>18 deletions</span></div>
        <div class="strike"><b>Ayoola</b><span>17 deletions</span></div>
        <div class="strike"><b>Ayoola</b><span>49 edits</span></div>
        <div class="strike"><b>Adebola</b><span>17 edits</span></div>
      </div>
      ${strikeLines(6)}`,
    note: `the class rep edited almost fifty of his own messages. we still have the receipts.`
  },
  {
    id: "nightowl", tone: "dark", accent: "rose",
    k: "THE 4AM CLUB", eyebrow: "After midnight",
    title: "Somebody is<br>always awake",
    sub: "358 messages landed between midnight and 5am. Twelve of them at 4.",
    visual: `<div class="nightlist">
        <div><b>Daniel V.</b><span>48</span></div>
        <div><b>Benjamin</b><span>46</span></div>
        <div><b>Ayoola</b><span>38</span></div>
        <div><b>Azeem Fatai</b><span>27</span></div>
        <div><b>Babadeyinwa</b><span>24</span></div>
      </div>`,
    note: `Oreoluwa sent six of them alone on 17 March, around 4am.`
  },
  {
    id: "portal", tone: "dark", accent: "sky",
    k: "THE PORTAL", eyebrow: "Every single semester",
    title: "The portal<br>is down",
    sub: "Course registration, school fees, results. If it had worked, this group would have had nothing to say.",
    visual: `<div class="stats">
      <div class="stat"><b>96</b><span>portal messages</span></div>
      <div class="stat"><b>123</b><span>about registration</span></div>
      <div class="stat"><b>18</b><span>about course forms</span></div>
      <div class="stat"><b>7</b><span>about school fees</span></div>
    </div>`,
    note: `July was the worst month: <b>19</b> separate mentions of the portal.`
  },
  {
    id: "bookends", tone: "dark", accent: "gold",
    k: "THE BOOKENDS", eyebrow: "First message, last message",
    title: "How it<br>started",
    sub: "Day one was a course list. The last message was a photo with no caption.",
    visual: `<div class="bookend">
        <p class="bubq"><b>10 Nov 2025 · 5:26pm</b>The course list for CSC with Economics, pasted in full. Then: “This group is just for us right?”</p>
        <p class="bubq"><b>4 Dec 2026 · 6:51pm</b>A photo. No words. Somebody still had something to show the group.</p>
      </div>`,
    note: `${D.spanDays} days between them, and <b>${num(D.total)}</b> messages in between.`
  },
  {
    id: "finale", tone: "dark", accent: "lime", finale: true,
    k: "THE LAST CARD", eyebrow: "390 days later",
    title: "Still<br>here",
    note: `built from the group's own export · 10 Nov 2025 → 4 Dec 2026`
  }
];

/* ---------------- build ---------------- */
const deck = document.getElementById("deck");
const rail = document.getElementById("rail");
const bar = document.getElementById("bar");
let index = 0;

function coverMarkup() {
  return `<div class="cover">
      <div>
        <p class="eb">10 NOV 2025 — 04 DEC 2026</p>
        <h1 class="cover__t">The<br>Backdoor<br><span class="hl">Archive</span></h1>
        <p class="cover__s">Welcome to the Backdoor Chronicles — one year of this group chat, counted and handed back to you.</p>
      </div>
      <div class="cover__stats">
        <div><b>${num(D.total)}</b><span>messages</span></div>
        <div><b>${D.people}</b><span>people</span></div>
        <div><b>${D.spanDays}</b><span>days</span></div>
      </div>
    </div>`;
}

function finaleMarkup(s) {
  return `<div class="finale">
      <p class="eb">${s.eyebrow}</p>
      <h2 class="ttl" style="font-size:calc(var(--u)*11)">Still<br>here</h2>
      <div>
        <p class="finale__line" style="margin:0 0 .5em">And so were you.</p>
        <div class="you" id="you">somebody</div>
      </div>
      <div class="finale__foot">
        <div><b>${num(D.total)}</b><span>messages</span></div>
        <div><b>${D.people}</b><span>people</span></div>
        <div><b>${D.activeDays}</b><span>noisy days</span></div>
      </div>
    </div>`;
}

function cardMarkup(s, i, n) {
  const inner = s.raw ? coverMarkup()
    : s.finale ? finaleMarkup(s)
    : `<div class="head">
        ${s.eyebrow ? `<p class="eb">${s.eyebrow}</p>` : ""}
        <h2 class="ttl ${s.small ? "ttl--s" : ""} ${s.say ? "ttl--say" : ""}">${s.title}</h2>
        ${s.sub ? `<p class="sub">${s.sub}</p>` : ""}
      </div>
      <div class="body">${s.visual || ""}</div>`;

  return `<article class="card ${s.tone} ${s.accent}" data-id="${s.id}" data-i="${i}" aria-hidden="${i === 0 ? "false" : "true"}">
      <div class="card__top"><span>${s.k || ""}</span><span class="no">${pad(i + 1)}<em>/${n}</em></span></div>
      ${inner}
      <footer class="note"><span style="color:var(--accent-text)">✳ </span>${s.note}</footer>
    </article>`;
}

function render() {
  const n = SLIDES.length;
  deck.innerHTML = SLIDES.map((s, i) => cardMarkup(s, i, n)).join("");
  rail.innerHTML = SLIDES.map((s, i) =>
    `<button aria-label="Card ${i + 1}: ${s.id}" data-go="${i}"></button>`).join("");
  document.getElementById("tot").textContent = pad(n);
  measure();
  go(0);
}

function measure() {
  document.querySelectorAll(".card").forEach(c => {
    c.style.setProperty("--u", (c.clientWidth / 100) + "px");
  });
}

function go(i, fromAuto) {
  const cards = [...deck.children];
  index = Math.max(0, Math.min(cards.length - 1, i));
  cards.forEach((c, k) => {
    c.classList.toggle("is-on", k === index);
    c.setAttribute("aria-hidden", k === index ? "false" : "true");
  });
  [...rail.children].forEach((b, k) => {
    b.classList.toggle("is-on", k === index);
    b.classList.toggle("is-done", k < index);
  });
  document.getElementById("cur").textContent = pad(index + 1);
  document.getElementById("prev").disabled = index === 0;
  document.getElementById("next").disabled = index === cards.length - 1;
  document.getElementById("nickrow").hidden = !SLIDES[index].finale;
  document.getElementById("hint").style.visibility = index === cards.length - 1 ? "hidden" : "visible";
  if (history.replaceState) history.replaceState(null, "", "#" + SLIDES[index].id);
  elapsed = 0;
  last = 0;
  if (bar) bar.style.width = "0%";
}

/* ---------------- navigation ---------------- */
document.getElementById("prev").addEventListener("click", () => go(index - 1));
document.getElementById("next").addEventListener("click", () => go(index + 1));
rail.addEventListener("click", e => {
  const b = e.target.closest("[data-go]");
  if (b) go(+b.dataset.go);
});
document.addEventListener("keydown", e => {
  if (e.target.tagName === "INPUT") return;
  if (e.key === "ArrowRight" || e.key === " ") { e.preventDefault(); go(index + 1); }
  if (e.key === "ArrowLeft") { e.preventDefault(); go(index - 1); }
  if (e.key.toLowerCase() === "p") togglePlay();
});

let tx = 0, ty = 0;
deck.addEventListener("pointerdown", e => { tx = e.clientX; ty = e.clientY; holdPause(true); });
deck.addEventListener("pointerup", e => {
  holdPause(false);
  const dx = e.clientX - tx, dy = e.clientY - ty;
  if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy)) go(index + (dx < 0 ? 1 : -1));
});
deck.addEventListener("pointercancel", () => holdPause(false));

/* ---------------- autoplay ---------------- */
const DURATION = 7600;
let elapsed = 0, last = 0, holding = false, playing = true, raf = null;

const playBtn = document.getElementById("play");

function togglePlay() {
  playing = !playing;
  playBtn.textContent = playing ? "❚❚" : "▶";
  playBtn.setAttribute("aria-label", playing ? "Pause the slideshow" : "Play the slideshow");
  document.body.classList.toggle("is-paused", !playing);
  if (playing) { last = 0; elapsed = 0; }
}
playBtn.addEventListener("click", togglePlay);

function holdPause(on) {
  holding = on;
  document.body.classList.toggle("is-holding", on);
  if (!on) last = 0;
}

function frame(t) {
  if (!last) last = t;
  const dt = t - last;
  last = t;
  const paused = !playing || holding || document.hidden;
  if (!paused) {
    elapsed += dt;
    if (elapsed >= DURATION) {
      elapsed = 0;
      go(index + 1 >= SLIDES.length ? 0 : index + 1, true);
    }
  }
  if (bar) bar.style.width = Math.min(100, (elapsed / DURATION) * 100) + "%";
  raf = requestAnimationFrame(frame);
}
raf = requestAnimationFrame(frame);

document.addEventListener("visibilitychange", () => { last = 0; });

/* ---------------- nickname ---------------- */
const nick = document.getElementById("nick");
const savedName = () => (localStorage.getItem("backdoor-name") || "").trim();

function paintName() {
  const v = savedName();
  document.querySelectorAll("#you").forEach(el => {
    el.textContent = v || "somebody";
  });
}

nick.addEventListener("input", () => {
  localStorage.setItem("backdoor-name", nick.value.trim());
  paintName();
});

/* ---------------- picture making ---------------- */
const toastEl = document.getElementById("toast");
let toastTimer;
function toast(msg) {
  toastEl.textContent = msg;
  toastEl.classList.add("on");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove("on"), 3200);
}

function currentSlide() { return SLIDES[index]; }
function fileName(s) { return `backdoor-${pad(index + 1)}-${s.id}.png`; }

function shareText(s) {
  const plain = (s.title || "").replace(/<br>/g, " ").replace(/<[^>]+>/g, "");
  return `The Backdoor Archive — ${plain.trim() || s.id}`;
}

async function makePng(card) {
  if (!window.htmlToImage) throw new Error("offline");
  document.body.classList.add("exporting");
  const bg = getComputedStyle(card).backgroundColor;
  await new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)));
  try {
    const width = card.offsetWidth;
    return await window.htmlToImage.toPng(card, {
      width,
      height: width * 1.25,
      pixelRatio: 1080 / width,
      backgroundColor: bg,
      cacheBust: true,
      style: { borderRadius: "0", boxShadow: "none", opacity: "1", transform: "none" }
    });
  } finally {
    document.body.classList.remove("exporting");
  }
}

function download(dataUrl, name) {
  const a = document.createElement("a");
  a.href = dataUrl;
  a.download = name;
  document.body.appendChild(a);
  a.click();
  a.remove();
}

const saveBtn = document.getElementById("save");
const shareBtn = document.getElementById("share");

saveBtn.addEventListener("click", async () => {
  const card = deck.querySelector(".card.is-on");
  const s = currentSlide();
  saveBtn.disabled = true;
  saveBtn.textContent = "Making it…";
  try {
    download(await makePng(card), fileName(s));
    toast("Saved — check your downloads");
  } catch (err) {
    toast(err.message === "offline"
      ? "Couldn't load the picture maker. Check your connection."
      : "That didn't work. Try again?");
  } finally {
    saveBtn.disabled = false;
    saveBtn.textContent = "Save this card";
  }
});

shareBtn.addEventListener("click", async () => {
  const card = deck.querySelector(".card.is-on");
  const s = currentSlide();
  shareBtn.disabled = true;
  try {
    const url = await makePng(card);
    const blob = await (await fetch(url)).blob();
    const file = new File([blob], fileName(s), { type: "image/png" });
    const text = shareText(s);
    if (navigator.canShare && navigator.canShare({ files: [file] })) {
      await navigator.share({ files: [file], text });
    } else {
      download(url, fileName(s));
      window.open("https://wa.me/?text=" + encodeURIComponent(text + " (picture saved — attach it here)"), "_blank");
      toast("Picture saved. Attach it in WhatsApp.");
    }
  } catch (err) {
    if (err && err.name !== "AbortError") toast("Sharing didn't work. Try Save instead.");
  } finally {
    shareBtn.disabled = false;
  }
});

/* ---------------- share the whole archive ---------------- */
const storyBtn = document.getElementById("storyShare");
if (storyBtn) {
  storyBtn.addEventListener("click", async () => {
    const text = `The Backdoor Archive — ${D.spanDays} days of CSC × Economics, counted. ${location.href.split("#")[0]}`;
    if (navigator.share) {
      try { await navigator.share({ text, url: location.href.split("#")[0] }); return; } catch (e) { /* fall through */ }
    }
    window.open("https://wa.me/?text=" + encodeURIComponent(text), "_blank");
  });
}

/* ---------------- start ---------------- */
let rt;
window.addEventListener("resize", () => {
  clearTimeout(rt);
  rt = setTimeout(measure, 120);
});

nick.value = savedName();
render();
paintName();

const fromHash = location.hash.slice(1);
if (fromHash) {
  const at = SLIDES.findIndex(s => s.id === fromHash);
  if (at > -1) go(at);
}
