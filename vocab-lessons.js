// Vocabulary lessons (vocabulary.html). Each lesson: words to learn + exercises.
// Exercise types: gap (fill in), match (choose a meaning), pick (tick the right ones), dialogue (fill in a dialogue), speak (talk about it).
// Answers: list every accepted answer, separated by "|". To add a lesson, copy one and change the text.
window.VOCAB_LESSONS = [
{id:"phrasal-verbs", unit:"Unit 3", title:"Phrasal verbs", ref:"Grammar reference: page 123 – Phrasal verbs",
 examples:3,   // only the first 3 words are shown at the start; the whole list opens with a button before the last exercise
 intro:"A <b>phrasal verb</b> is a verb plus a preposition or adverb (or both). Its meaning is different from the meaning of its separate parts: <b>look after</b> (= be responsible for), <b>hang on</b> (= wait) and <b>run out of</b> (= use all of) are all phrasal verbs.",
 words:[
  ["look after","be responsible for; take care of","trông nom, chăm sóc"],
  ["hang on","wait","chờ một chút"],
  ["run out of","use all of something","hết, cạn"],
  ["join in","take part in an activity with other people","tham gia (cùng mọi người)"],
  ["take up","start doing a hobby","bắt đầu (một sở thích)"],
  ["sign up","register to do something","đăng ký"],
  ["put your name down","arrange to do an organised activity","ghi tên (tham gia)"],
  ["set off","start a journey","khởi hành"],
  ["give up","stop doing something before you have completed it","bỏ cuộc, từ bỏ"],
  ["go on","continue","tiếp tục"],
  ["look forward to","feel happy about something that is going to happen","mong chờ"],
  ["go off","stop liking","hết thích"],
  ["find out","get information about something","tìm ra, phát hiện"]
 ],
 exercises:[
  {type:"gap", title:"1. Complete the sentences with the three phrasal verbs above (look after, hang on, run out of).",
   items:[["Can you","hang on","a moment? I'm nearly ready."],["If you","run out of","money, I'll lend you some."],["Could you","look after","my phone while I go for a swim?"]]},
  {type:"match", title:"2. Read the article. Match the underlined phrasal verbs to meanings 1–10.",
   text:"<h4>CHOOSE YOUR HOBBY</h4><p>Which kind of hobby would be good for you? If you find group activities exciting and you'd like to <u>join in</u>, why not <u>put your name down</u> for something like white-water rafting or rock climbing? Or, if you love animals, you could <u>take up</u> horse riding. It can be a bit expensive, though, so before you <u>sign up</u> for 20 or 30 lessons, you need to be sure you won't <u>give up</u> a couple of weeks later! Cycling may be cheaper, and of course you can <u>set off</u> along the road whenever you like and <u>go on</u> riding all day if you want. Or how about a creative hobby such as painting, photography or playing a musical instrument? That's something you can <u>look forward to</u> doing whenever you have a spare moment, and once you <u>find out</u> which you like best you'll probably never <u>go off</u> it.</p>",
   options:["join in","put your name down","take up","sign up","give up","set off","go on","look forward to","find out","go off"],
   items:[["take part in an activity with other people","join in"],["start doing a hobby","take up"],["register to do something","sign up"],["arrange to do an organised activity","put your name down"],["start a journey","set off"],["stop doing something before you have completed it","give up"],["continue","go on"],["feel happy about something that is going to happen","look forward to"],["stop liking","go off"],["get information about something","find out"]]},
  {type:"pick", title:"3. Which two phrasal verbs have three words? Which phrasal verb is separated by other words?",
   groups:[{q:"Tick the TWO phrasal verbs with three words.", options:["run out of","look forward to","join in","set off","find out"], answer:["run out of","look forward to"]},
           {q:"Which phrasal verb is separated by other words?", options:["take up","put (your name) down","go off","sign up"], answer:["put (your name) down"]}]},
  {type:"dialogue", title:"4. Complete the dialogue with the correct form of phrasal verbs from Exercise 2.",
   lines:[["Chris","Hi, Ava. Are you and Megan going away on holiday soon?"],
          ["Ava","Yes, on Saturday. We want to {set off} very early in the morning."],
          ["Chris","Are you going to the coast?"],
          ["Ava","No, we {went off} beach holidays a long time ago. There are always too many people. We've decided to {take up} skiing instead. We're off to the Alps."],
          ["Chris","Do you know how to ski?"],
          ["Ava","Er, not really. That's why I'm going to {put} my name {+down} for lessons."],
          ["Chris","I tried skiing once but I found it really difficult. After three days I {gave up} and went home!"],
          ["Ava","Well, the lessons {go on} until the afternoon, every day, so I hope I can improve quickly. I'm really {looking forward to} trying, anyway!"],
          ["Chris","Yes, I'm sure you'll have a great time."]],
   listen:true, audio:"audio/vocab/unit3-track16.mp3", audioTitle:"5. Listen and check. (Track 16)"},
  {type:"speak", title:"6. Tell your partner about an activity, sport or subject you found difficult at first.",
   prompts:["When did you take it up?","Did you ever feel like giving up?","Do you look forward to playing/doing it now?","Do you want to go on doing it?"]}
 ]}
];
