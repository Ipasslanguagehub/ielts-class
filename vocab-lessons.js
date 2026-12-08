// Lessons (vocabulary.html). Each lesson: words to learn + exercises.
// Exercise types: gap (fill in), match (choose a meaning), pick (tick the right ones), dialogue (fill in a dialogue),
// mcq (listening, choose A/B/C: answer is 0 for A, 1 for B, 2 for C; add audio:"audio/…mp3" when the recording is ready), speak (talk about it).
// Answers: list every accepted answer, separated by "|". To add a lesson, copy one and change the text.
window.VOCAB_LESSONS = [
{id:"phrasal-verbs", unit:"Lesson 22", title:"Phrasal verbs and Listening", ref:"Grammar reference: page 123 – Phrasal verbs",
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
  {"type": "mcq", "title": "Listening – Activity 1. For each question, choose the correct answer. Then listen again and check.", "intro": "You will hear a radio interview about a young photographer called Ryan Parrilla.", "audio": "audio/vocab/lesson22-ryan-sb-track13.mp3", "questions": [{"q": "Why did Ryan put his photos on Instagram?", "options": ["A firm he worked for said it would make him famous.", "It meant he could communicate with people in many countries.", "Most new photographers use Instagram at first."], "answer": 1}, {"q": "Ryan most likes to take photos of", "options": ["people and places in New York.", "wildlife on the coast.", "famous people he sees in the city."], "answer": 0}, {"q": "Ryan believes that he has taken his best photos", "options": ["when unexpected things happened.", "after making careful preparations.", "very early in the morning."], "answer": 0}, {"q": "Ryan first took photos with", "options": ["his father's camera.", "his own camera.", "his sister's phone."], "answer": 0}, {"q": "When Ryan was twelve he used to", "options": ["play lots of computer games.", "read about top photographers.", "have lessons at home with a teacher."], "answer": 1}, {"q": "What does Ryan think young photographers should do?", "options": ["Wait until they are older to try to become successful at photography.", "Find out what type of photography is in fashion.", "Do the kind of photography that they particularly enjoy."], "answer": 2}], "script": [["Narrator", "You will hear a radio interview about a young photographer called Ryan Parrilla. For each question, choose the correct answer."], ["Presenter", "Today I'm talking to journalist Amy Ortega about the teenage photographer Ryan Parrilla, who turned his hobby into a successful career. Why, Amy, did Ryan post his early pictures on Instagram?"], ["Amy", "He knew other photographers usually try to have theirs published in magazines, but he hoped that with Instagram he could receive comments from across the world, getting to know people online and perhaps also in real life by travelling overseas. The result is, he has become well-known internationally, attracting the attention of companies such as Nike, who have since given him work. Ryan has around 100,000 people following him on Instagram, with thousands of 'likes' and comments for every photo."], ["Presenter", "What does he most like to photograph?"], ["Amy", "He recently took an amazing photo of birds following a ferry he was on while in Mexico, but Ryan grew up in New York and what he really loves is getting pictures of his city, its sights and those who live there. He considers photography an art form because it lets him catch life and ordinary people through his own eyes."], ["Presenter", "Which does he feel are his best photos?"], ["Amy", "He's taken great photos from the roof of his 54-storey Manhattan building, just as the city's waking up. But the ones he's most proud of are those he hadn't intended to take until he suddenly saw something surprising, like a skateboarder flying through the air, and he knew it was the right moment for a picture."], ["Presenter", "What kind of camera did he begin with?"], ["Amy", "He's been taking photos since he was nine, and nowadays he chooses from the latest models, but most of his early photos were taken with the camera on his sister's phone. Before that, though, he began with an old one belonging to his dad which he'd found lying around in the house. By the age of twelve, photography was changing his life."], ["Presenter", "What happened when he was twelve?"], ["Amy", "He started taking photos around New York. At home, his dad noticed Ryan seemed to be on his computer and he thought Ryan was playing video games, but actually he was busy teaching himself about photography and looking up information about it."], ["Presenter", "What advice does Ryan have for other young photographers?"], ["Amy", "He warns against choosing a particular type of photography just because it's cool and instead advises them to do whatever brings them pleasure. He also believes that thinking you can't achieve what you want while you're young is a mistake. And Ryan's amazing career shows just how true that is."]]},
  {"type": "mcq", "title": "Listening – Activity 2. Listening Part 4", "adviceTitle": "Exam advice", "advice": ["You will hear the answers to the questions in the same order as the questions. If you don't hear the information for one question, move on to the next. You will have the opportunity to listen for a second time.", "It's important to choose an answer, even if you aren't sure."], "intro": "For each question, choose the correct answer. You will hear a radio interview with a young magician called Megan.", "audio": "audio/vocab/lesson22-megan-wb-track04.mp3", "questions": [{"q": "Megan decided to become a magician", "options": ["when she saw a magician perform.", "because her friends encouraged her.", "after she joined a magician's club."], "answer": 0}, {"q": "At the magic club, Megan", "options": ["didn't get to perform many new tricks.", "wasn't a typical member of the group.", "didn't come first in a competition."], "answer": 1}, {"q": "What does Megan say about her work in an office?", "options": ["She had to study hard to get her job.", "She doesn't mind not earning much money.", "She doesn't have time to do much magic."], "answer": 2}, {"q": "What does Megan say about the magic she performs?", "options": ["She talks very fast while she does her tricks.", "She uses a lot of movements.", "She doesn't use any sounds."], "answer": 1}, {"q": "What did Megan's mother think about her magic?", "options": ["She enjoyed watching her daughter practise magic tricks.", "She wanted her to improve as a magician.", "She thought magic wasn't a proper job."], "answer": 1}, {"q": "How does Megan feel about her life now?", "options": ["pleased because she can do all the things she wants to", "worried because she needs to make a decision", "confident that she will be more successful in the future"], "answer": 0}], "script": [["Narrator", "You will hear a radio interview with a young magician called Megan."], ["Presenter", "Today we're going to talk to a young woman with a very exciting hobby. During the day she works in an office but in her spare time she's a very talented magician. Tell me Megan, how did you become interested in magic?"], ["Megan", "Well, my interest in magic began when I was only five years old, when I got a magic game as a present. After seeing a magician at a birthday party when I was eight, I knew that this was what I wanted to do. My friends used to call me Magic Megs and I became a member of a magician's club to learn more."], ["Presenter", "What did you learn in the club?"], ["Megan", "Of course I learnt lots of new tricks but also I realised that girls didn't do magic because everyone in the class was a boy! I was amazed! I used to practise for hours every day and I was really proud when I came second in the Young Magician of the Year competition when I was sixteen. No girl had ever won this competition at the time."], ["Presenter", "So, do you work as a magician now?"], ["Megan", "Not often, it's not easy to earn enough money working as a magician and I do have other interests apart from my work and performing. I studied animal conservation at university and I work during the day in an office helping with environmental projects. I can't do many shows because it takes me ages to prepare and practise for each one."], ["Presenter", "What kind of magic do you do?"], ["Megan", "Well, I like to combine magic with another of my hobbies, dancing. I've loved this since I was a child as well. Some magicians talk a lot when they are doing magic but I prefer to do my act with music and I like wearing fantastic costumes and make-up."], ["Presenter", "And what does your family think about your magic?"], ["Megan", "My parents have always supported me, although my mother often used to get bored of seeing the same tricks again and again. That's probably the reason why she decided to put my name down for a magic club to learn something new. But neither of them have ever said I was doing the wrong thing."], ["Presenter", "So, are you happy with your life now?"], ["Megan", "Well … I'll worry about the future when it comes. I won't ever give up magic, but I love my job too. There's something magical about nature, perhaps more than any trick I could do. In both cases I feel I am doing something good, making people happy when they see me perform and helping protect the world we live in when I am at work."]]},
  {type:"speak", notesKey:"4", title:"6. Tell your partner about an activity, sport or subject you found difficult at first.",
   prompts:["When did you take it up?","Did you ever feel like giving up?","Do you look forward to playing/doing it now?","Do you want to go on doing it?"],
   record:180,   // the most students can record, in seconds (3 minutes)
   sample:{title:"Sample answer (Band 6)", text:"I'd like to talk about swimming. I took it up when I was about ten, because my parents wanted me to be safe in the water. At first it was really difficult for me. I was scared of deep water and I couldn't breathe properly, so after a few lessons I felt like giving up. But my teacher was very patient, and she told me to practise a little every day. After a few months I could swim across the pool without stopping, and I felt very proud of myself. Now I really look forward to going to the pool at the weekend, because it helps me relax after a busy week at school. I think I will keep swimming for a long time, and maybe I will join a swimming club next year.", phrasal:["took it up","giving up","look forward to"]}}
 ]},
{
 "id": "favourite-subjects",
 "unit": "Lesson 21",
 "title": "Favourite subjects: Literature",
 "intro": "Words and phrases to talk about <b>your favourite subject</b> – here, <b>Literature</b>. Listen to each word 🔊, read the example, then do the exercises and record your answer.",
 "words": [
  [
   "Literature",
   "the study of stories, poems and other written works",
   "môn Văn, văn học",
   "/ˈlɪtrətʃə(r)/",
   "Literature is my favourite subject at school."
  ],
  [
   "favourite subject",
   "the school subject you like most",
   "môn học yêu thích",
   "/ˈfeɪvərɪt ˈsʌbdʒɪkt/",
   "English has always been my favourite subject."
  ],
  [
   "definitely",
   "certainly; without any doubt",
   "chắc chắn",
   "/ˈdefɪnətli/",
   "Literature is definitely my favourite subject."
  ],
  [
   "look forward to something",
   "feel excited about something that is going to happen",
   "mong chờ điều gì",
   "/lʊk ˈfɔːwəd tə ˈsʌmθɪŋ/",
   "I always look forward to my Literature lessons."
  ],
  [
   "different kinds of writing",
   "different types of written texts",
   "nhiều thể loại văn bản khác nhau",
   "/ˈdɪfrənt kaɪndz əv ˈraɪtɪŋ/",
   "We read different kinds of writing in class."
  ],
  [
   "short story",
   "a short piece of writing about imaginary events",
   "truyện ngắn",
   "/ˌʃɔːt ˈstɔːri/",
   "We read an interesting short story yesterday."
  ],
  [
   "poem",
   "a piece of writing that expresses ideas or feelings in a special style",
   "bài thơ",
   "/ˈpəʊɪm/",
   "Our teacher asked us to read a poem about friendship."
  ],
  [
   "novel",
   "a long written story",
   "tiểu thuyết",
   "/ˈnɒvl/",
   "I'm reading a novel about a young girl's adventures."
  ],
  [
   "character",
   "a person in a story, book or film",
   "nhân vật",
   "/ˈkærəktə(r)/",
   "My favourite character is a brave young boy."
  ],
  [
   "act in a certain way",
   "behave in a particular way",
   "hành động theo một cách nhất định",
   "/ækt ɪn ə ˈsɜːtn weɪ/",
   "We discuss why characters act in a certain way."
  ],
  [
   "send a message to readers",
   "communicate an important idea to readers",
   "gửi thông điệp đến người đọc",
   "/send ə ˈmesɪdʒ tə ˈriːdəz/",
   "The writer wants to send a positive message to readers."
  ],
  [
   "at first",
   "at the beginning",
   "lúc đầu",
   "/ət ˈfɜːst/",
   "At first, I found Literature quite difficult."
  ],
  [
   "sympathetic",
   "showing understanding of other people's feelings or problems",
   "biết cảm thông",
   "/ˌsɪmpəˈθetɪk/",
   "Reading stories helps me become more sympathetic."
  ],
  [
   "behave",
   "act in a particular way",
   "cư xử",
   "/bɪˈheɪv/",
   "I try to understand why people behave differently."
  ],
  [
   "improve one's writing",
   "become better at writing",
   "cải thiện kỹ năng viết",
   "/ɪmˈpruːv wʌnz ˈraɪtɪŋ/",
   "Reading books helps me improve my writing."
  ],
  [
   "write essays",
   "write short texts about a particular topic",
   "viết bài luận",
   "/raɪt ˈeseɪz/",
   "We often have to write essays about the stories we read."
  ],
  [
   "understand other people's feelings",
   "recognise how other people feel",
   "thấu hiểu cảm xúc của người khác",
   "/ˌʌndəˈstænd ˈʌðə ˈpiːplz ˈfiːlɪŋz/",
   "Literature helps me understand other people's feelings."
  ],
  [
   "express your ideas",
   "communicate what you think",
   "bày tỏ ý tưởng của bạn",
   "/ɪkˈspres jɔːr aɪˈdɪəz/",
   "Writing essays teaches you how to express your ideas clearly."
  ],
  [
   "express yourself",
   "communicate your thoughts and feelings",
   "thể hiện bản thân",
   "/ɪkˈspres jɔːˈself/",
   "Writing is a wonderful way to express yourself."
  ],
  [
   "expand your vocabulary",
   "learn more words and expressions",
   "mở rộng vốn từ vựng",
   "/ɪkˈspænd jɔː vəˈkæbjələri/",
   "Reading novels is a great way to expand your vocabulary."
  ]
 ],
 "exercises": [
  {
   "type": "gap",
   "title": "1. Complete the sentences with words from the list.",
   "items": [
    [
     "Literature is",
     "definitely",
     "my favourite subject."
    ],
    [
     "I always",
     "look forward to",
     "my Literature lessons."
    ],
    [
     "We read an interesting",
     "short story",
     "yesterday."
    ],
    [
     "Our teacher asked us to read a",
     "poem",
     "about friendship."
    ],
    [
     "My favourite",
     "character",
     "is a brave young boy."
    ],
    [
     "The writer wants to send a positive",
     "message",
     "to readers."
    ],
    [
     "",
     "At first|at first",
     ", I found Literature quite difficult."
    ],
    [
     "Reading stories helps me become more",
     "sympathetic",
     "."
    ],
    [
     "Reading books helps me",
     "improve my writing",
     "."
    ],
    [
     "Reading novels is a great way to",
     "expand your vocabulary",
     "."
    ]
   ]
  },
  {
   "type": "match",
   "title": "2. Match each meaning to the right word or phrase.",
   "text": "<p>Choose the word or phrase for each meaning. Use each one once.</p>",
   "options": [
    "novel",
    "character",
    "behave",
    "sympathetic",
    "at first",
    "definitely",
    "express yourself",
    "write essays"
   ],
   "items": [
    [
     "A long written story",
     "novel"
    ],
    [
     "A person in a story, book or film",
     "character"
    ],
    [
     "Act in a particular way",
     "behave"
    ],
    [
     "Showing understanding of other people's feelings or problems",
     "sympathetic"
    ],
    [
     "At the beginning",
     "at first"
    ],
    [
     "Certainly; without any doubt",
     "definitely"
    ],
    [
     "Communicate your thoughts and feelings",
     "express yourself"
    ],
    [
     "Write short texts about a particular topic",
     "write essays"
    ]
   ]
  },
  {"type": "cloze", "title": "3. Speaking Part 2 – Listen and complete the sample answer.", "cue": {"task": "Talk about your favourite subject. You should say:", "points": ["what subject it is", "what the subject is about", "how you feel about it", "and explain why you are interested in it."]}, "audio": "audio/vocab/lesson21-literature-part2.mp3", "audioTitle": "Model answer", "paras": ["Well, the subject I'd like to talk about is Literature. I'm in Grade Eleven now, and Literature is definitely my favourite subject at school. I have it about {?} a week, and to be honest, I always look forward to it.", "So, what is Literature about? Basically, we read different kinds of writing, like short stories, poems and parts of novels, and then we try to {?}. For example, our teacher asks us to think about the characters, why they act in a certain way, and what message the writer wants to send to the readers. We also have to {write essays} about what we read, which was quite difficult for me at first, but it's getting easier now.", "Well, I really love it, for two main reasons. First, I love it because reading stories helps me {understand other people's feelings|understand other people’s feelings}. I get more sympathetic when I can understand why someone behaves in certain ways. I think that makes me more {?} with my friends and my family. The second reason is that it's improving my writing a lot. Because I read so many good stories, I'm learning new words and different ways to {express my ideas|express myself}.", "So yeah, that's why Literature is my favourite subject. Actually, I'm even thinking about studying it at university, but I haven't decided yet."]},
  {
   "type": "speak",
   "title": "4. Your turn – Speaking Part 2: talk about your favourite subject. Use at least 5 words from the list.",
   "prompts": [
    "what subject it is",
    "what the subject is about",
    "how you feel about it",
    "and explain why you are interested in it."
   ],
   "record": 180,
   "sample": {
    "title": "Sample answer (Band 6)",
    "label": "Words from the list used",
    "text": "My favourite subject is definitely Literature. I always look forward to my Literature lessons because we read different kinds of writing, such as short stories, poems and novels. At first, I found it quite difficult, but now I really enjoy it. In class we discuss why the characters act in a certain way and what message the writer wants to send to readers. I think reading stories helps me become more sympathetic, because I can understand other people's feelings better. We also have to write essays, which helps me improve my writing and express my ideas clearly. Another good thing is that reading novels is a great way to expand your vocabulary, so it is useful for my English as well.",
    "phrasal": [
     "definitely",
     "look forward to",
     "different kinds of writing",
     "At first",
     "act in a certain way",
     "sympathetic",
     "understand other people's feelings",
     "write essays",
     "improve my writing",
     "expand your vocabulary"
    ]
   }
  }
 ]
}
];
