// Review sessions for Speaking Part 1 and Part 2 (copied from Roll & Speak reviews/p1, p2, vocab)
window.REVIEWS = {};
(function(){
function R(part, id, data){ window.REVIEWS[part + ":" + id] = data; }
function V(key, list){ const r = window.REVIEWS[key]; if(r) r.vocab = list; }
// Part 1 review sessions. Part 1 is about you, so the ideas follow the 5 questions of each topic.
// Background for ideas and examples: a Grade 11 student at a public high school in a small town in northern Vietnam.
// Ideas format for Part 1: {q: question, pts: [detailed ideas], say: "a model sentence"}

const P1_LINKS = [
  ["takeielts (British Council): Speaking Part 1 – topics and model answers", "https://takeielts.britishcouncil.org/sites/default/files/speaking_part_1_familiarisation_and_lexical_resource.pdf", "Worksheet"],
  ["British Council LearnEnglish: B1 speaking practice", "https://learnenglish.britishcouncil.org/free-resources/speaking/b1", "Practise"],
];
const P1_NOTE = " The ideas are written for a Grade 11 student in a small town in northern Vietnam – swap in details from your own life.";
const P1_S6 = [["I usually / I often + verb ...", "I usually tackle my homework straight after dinner, while my mind is still relatively fresh."], ["... because ...", "I'm really fond of my English class because the teacher brings every lesson to life."]];

R(1, 'work-study', {
  intro: "You're a student, so talk about your school, your subjects, what's easy or hard, and your plans after Grade 12. Add a reason or a small example to every answer." + P1_NOTE,
  ideas: [
    {q: "Do you work or are you a student?", pts: [
      "Say your grade and type of school: \"I'm in Grade 11 at a public high school in my town.\"",
      "Add how school works: lessons in the morning, extra classes in the afternoon or evening, sometimes school on Saturday.",
      "Mention a goal for this year: preparing for IELTS, doing well in the end-of-term exams, or getting ready for the graduation exam next year."],
      say: "I'm in Grade 11 at a public high school in my hometown, and between lessons and extra classes, studying takes up practically my whole day."},
    {q: "What do you like most about your studies?", pts: [
      "A favourite subject and why: English (songs, films, foreign friends), Geography (learning about other countries), IT (making things on the computer).",
      "A good teacher: makes lessons fun, uses games, explains patiently, cares about students.",
      "Your class: friendly classmates, class trips, school events like Teachers' Day on 20 November or the school sports festival."],
      say: "What I like most is my English lessons – our teacher brings them to life with games and videos, so the time just flies."},
    {q: "Is there anything you find difficult about it?", pts: [
      "Too many subjects and a heavy timetable: school in the morning, extra classes in the afternoon, homework until late.",
      "A difficult subject: Maths or Physics with hard formulas, or Literature essays that take a long time to write.",
      "Pressure: tests every week, parents' expectations, and the graduation exam getting closer."],
      say: "The hardest part is definitely the workload: by the time I get back from extra classes, it's dark, so I often end up revising until eleven."},
    {q: "Why did you choose this subject?", pts: [
      "In Grade 10 you chose your elective subjects – explain why you chose your group (you're good at it, you enjoy it, it suits the university major you want).",
      "Why you focus on English: an IELTS certificate can help with university admission, and English opens doors for jobs and travel.",
      "Family influence: parents advised you, or an older cousin studied the same thing."],
      say: "I decided to focus on English mainly because many universities now accept an IELTS certificate, which could really boost my chances of getting in."},
    {q: "What would you like to do in the future?", pts: [
      "University plans: which city (most students from northern towns go to Hanoi), which major (business, IT, English, medicine…).",
      "A dream job and why: tour guide, teacher, software engineer, working for a foreign company.",
      "It's fine to be unsure – say what you're considering and what you'll do to decide."],
      say: "I'm hoping to study International Business in Hanoi, and ideally I'd like to end up working for a multinational company."},
  ],
  facts: [],
  s6: P1_S6,
  s7: [["What I enjoy most is ...", "What I enjoy most is English, mainly because it's the one subject I can actually use outside the classroom."], ["I'm hoping to ... once ...", "I'm hoping to move to Hanoi once I've finished high school, ideally to study International Business."]],
  links: [P1_LINKS[0], ["World Economic Forum: Skills employers want (Future of Jobs 2025)", "https://www.weforum.org/stories/2025/01/future-of-jobs-report-2025-whats-shaping-the-future-of-the-global-workforce", "Read"]],
});

R(1, 'hometown', {
  intro: "Describe where your town is, what it's known for, what young people do there, how it has changed and whether you'd come back after university." + P1_NOTE,
  ideas: [
    {q: "Where is your hometown?", pts: [
      "Name the town and province, and say how far it is from Hanoi: \"about two hours by bus\".",
      "Size and feel: a small town with one main street, a market, a few schools, rice fields around it.",
      "What it's known for: a temple or festival (Hung Kings Temple in Phu Tho), a local food (Nam Dinh pho, Thai Nguyen tea, Bac Giang lychees), or folk songs (Bac Ninh quan ho)."],
      say: "I come from a small town in Phu Tho province, roughly two hours from Hanoi, which is best known for the Hung Kings Temple."},
    {q: "What do you like most about your hometown?", pts: [
      "Peaceful and safe: little traffic, you can cycle everywhere, the air is cleaner than in Hanoi.",
      "People: everyone knows each other, neighbours help each other, the market sellers know your family.",
      "Food and places: cheap street food, a lake or park where people walk in the evening, a local festival."],
      say: "What I love most is how close-knit it is – everyone knows everyone, so you can't walk down the street without someone stopping for a chat."},
    {q: "Is your hometown a good place for young people? Why?", pts: [
      "Good: safe, cheap, close to family, lots of milk tea shops and badminton courts.",
      "Not so good: no cinema or big shopping mall, few English centres, few good jobs.",
      "So most young people leave for Hanoi or industrial zones after school, and only come back at Tet."],
      say: "It's a safe, laid-back place to grow up, but job opportunities are so limited that most young people head to Hanoi once they finish school."},
    {q: "How has your hometown changed in recent years?", pts: [
      "New things: wider roads, new houses, convenience stores, a supermarket, more cars.",
      "Fewer rice fields as new houses and factories are built; some people work in nearby industrial parks instead of farming.",
      "Good and bad: life is more convenient, but it's noisier and some green space has gone."],
      say: "It's changed almost beyond recognition: the rice fields behind my house have given way to a new road and rows of modern houses."},
    {q: "Would you like to live there in the future?", pts: [
      "Not right now: you want to study and work in a big city, try new things, earn more.",
      "Maybe later: to be close to your parents and grandparents, have a calmer life, lower living costs.",
      "Some people work online now, so living in a small town is easier than before."],
      say: "Not straight away, because I'm keen to get a taste of city life first, but I wouldn't rule out settling down there later to be near my parents."},
  ],
  facts: [["Cities are home to 45% of the world's people in 2025, up from 20% in 1950 – many young people leave smaller towns for cities.", "United Nations, World Urbanization Prospects 2025", "https://www.un.org/sustainabledevelopment/blog/2025/11/press-release-wup2025/"]],
  s6: P1_S6,
  s7: [["It used to be ..., but now ...", "It used to be surrounded by rice fields, but now new houses have sprung up practically everywhere."], ["If I had the choice, I'd ...", "If I had the choice, I'd live in Hanoi during the week and come home at weekends to recharge."]],
  links: [["UN: Cities are home to 45% of the global population", "https://www.un.org/sustainabledevelopment/blog/2025/11/press-release-wup2025/", "Read"], P1_LINKS[0]],
});

R(1, 'home', {
  intro: "Talk about your house, your room, the people you live with and what you'd change. Describe one or two real details so the examiner can picture it." + P1_NOTE,
  ideas: [
    {q: "Do you live in a house or an apartment?", pts: [
      "A tube house is very common in northern towns: narrow, long, three or four floors, sometimes a shop on the ground floor.",
      "Or a house with a yard in a village: a garden, chickens, an altar room, grandparents' house next door.",
      "Location: on the main road (busy, noisy, good for business) or in a quiet alley."],
      say: "I live in a typical tube house – narrow but three storeys high – and my parents run a small grocery shop on the ground floor."},
    {q: "Which room do you spend the most time in? Why?", pts: [
      "Your bedroom: you study, sleep and relax there; describe your desk, a window, posters, a fan or air conditioner.",
      "If you share a room with a brother or sister: what's good and bad about it.",
      "The living room: the family eats and watches TV together there in the evening."],
      say: "Without a doubt, my bedroom on the top floor, since it's the only place where I can get some peace and quiet to study."},
    {q: "What would you like to change about your home?", pts: [
      "More space: your own room, a bigger kitchen, somewhere to park the motorbikes.",
      "Less noise: the main road, karaoke from neighbours, the shop downstairs.",
      "Something nice: a rooftop garden, more plants, air conditioning for the hot summer."],
      say: "I'd love a little rooftop garden, because our house is right on the main road and there's barely any greenery at all."},
    {q: "Who do you live with?", pts: [
      "Many families in the north live with three generations: parents, grandparents, children.",
      "Say who and one detail about each: your dad works…, your grandmother cooks…, your little brother is in Grade 6.",
      "Good and bad: always someone to talk to, but it can be noisy and you need to share."],
      say: "I live with my parents, my grandmother and my younger brother, so we've got three generations under one roof, which is pretty common in my town."},
    {q: "Do you plan to live in the same place for a long time?", pts: [
      "Until you finish Grade 12, yes; then you'll probably rent a room or live in a dormitory in Hanoi.",
      "You'll miss home: your mum's cooking, the quiet, your family.",
      "Later you might come back, or bring your parents to live with you."],
      say: "Only until I finish high school – after that I'll probably move into a dormitory in Hanoi, although I'll be back every holiday."},
  ],
  facts: [],
  s6: P1_S6,
  s7: [["The thing I like most about ... is ...", "The thing I like most about my room is the view of the rice fields, which is especially stunning at sunset."], ["I wish + past simple", "I wish we had a yard where I could play badminton instead of squeezing a net into the alley."]],
  links: P1_LINKS,
});

R(1, 'daily-routine', {
  intro: "Describe a normal school day from morning to night, the busiest part, how weekends are different and what you'd change. Time words make you sound organised." + P1_NOTE,
  ideas: [
    {q: "What is your daily routine like?", pts: [
      "Morning: get up early, a quick breakfast like sticky rice or banh mi, cycle or ride an e-bike to school, flag-raising on Monday.",
      "Midday: classes finish around 11:30, lunch at home, a short nap.",
      "Afternoon and evening: extra classes or club activities, dinner with family, homework until late."],
      say: "On school days I'm up at half five, grab some sticky rice on the way and ride my e-bike to school before seven."},
    {q: "Are you a morning person or a night person?", pts: [
      "School starts early, so you have to be a morning person – even if you'd prefer not to be.",
      "When you study best: early morning (fresh mind, quiet house) or late at night (no one disturbs you).",
      "Give an example: you remember vocabulary better at 6 a.m., or you finish essays at midnight."],
      say: "I'm naturally a night owl, but since school starts at seven, I have no choice but to drag myself out of bed early."},
    {q: "What is the busiest part of your day?", pts: [
      "Early morning: everyone in the house getting ready at the same time.",
      "Late afternoon: rushing from school to extra classes with no time to rest.",
      "Before tests: studying for several subjects in one evening."],
      say: "The late afternoon is by far the most hectic, because I go straight from school to extra classes and don't get home until seven."},
    {q: "Is your routine on weekends different from weekdays?", pts: [
      "Saturday: maybe school in the morning or extra classes.",
      "Sunday: sleep in, help your parents with housework or in the family shop, visit grandparents.",
      "Fun: badminton, milk tea with friends, a trip to the city."],
      say: "It's a completely different story at weekends: on Sundays I have a lie-in, lend my mum a hand in the shop and meet my friends in the afternoon."},
    {q: "Would you like to change anything about your routine?", pts: [
      "More sleep: most students sleep only six hours on school nights.",
      "More exercise and less phone time before bed.",
      "Better planning: a timetable for homework so you don't stay up so late."],
      say: "I'd like to squeeze in more exercise, because at the moment I'm hunched over a desk all day and my only workout is cycling to school."},
  ],
  facts: [["31% of adults and 80% of adolescents don't get enough physical activity – a good reason to add exercise to your routine.", "WHO, Physical activity fact sheet (2024)", "https://www.who.int/news-room/fact-sheets/detail/physical-activity"]],
  s6: P1_S6,
  s7: [["By the time ..., I've already ...", "By the time I get to school, I've already revised my vocabulary twice, so I feel fairly confident."], ["I tend to ...", "I tend to concentrate far better late at night, when the house has finally gone quiet."]],
  links: [["BBC 6 Minute English: Why you need a good night's sleep", "https://www.bbc.co.uk/learningenglish/english/features/6-minute-english_2024/ep-241031", "Listen + transcript"], P1_LINKS[1]],
});

R(1, 'food', {
  intro: "Talk about the food you eat every day, snacks after school, what you can cook and famous dishes. Describe the taste and add a memory to make it personal." + P1_NOTE,
  ideas: [
    {q: "What kind of food do you like to eat?", pts: [
      "Family meals: rice with fried fish, boiled morning glory, soup – simple but tasty.",
      "Snacks after school: banh mi, fried nem chua, sweet soup (che), lemon tea or milk tea.",
      "Something you love: noodle dishes like pho or bun cha, or Korean food like tteokbokki."],
      say: "I have a real weakness for street snacks, especially fried nem chua, which my friends and I pick up outside the school gate almost every day."},
    {q: "Do you prefer eating at home or eating out?", pts: [
      "Home: healthier, cheaper, your mum's cooking, the whole family eats together in the evening.",
      "Out: breakfast at a stall, snacks with friends, birthdays at a hotpot or grilled-meat restaurant.",
      "In a small town there aren't many restaurants, so eating out is a special treat."],
      say: "I much prefer eating at home, since my mum's a fantastic cook – eating out is more of a special treat we save for birthdays."},
    {q: "Can you cook? What can you make?", pts: [
      "Simple things: cook rice, fry eggs, make instant noodles, stir-fry morning glory with garlic.",
      "Who taught you: your mum or grandmother; you help on special days like Tet (wrapping banh chung).",
      "What you'd like to learn and why: to cook for yourself when you live away from home."],
      say: "Only basic dishes, to be honest, like fried eggs and morning glory with garlic, so I really need to expand my repertoire before university."},
    {q: "Is there any food you didn't like as a child but like now?", pts: [
      "Bitter or strong food: bitter melon soup, fermented shrimp paste (mam tom), green tea.",
      "Why you changed: your taste changed, you tried it again with friends, you know it's healthy.",
      "Or the opposite: something you loved as a child but don't eat now (sweets, fizzy drinks)."],
      say: "As a child, I couldn't stand bitter melon soup, but I've gradually developed a taste for it, especially the way my grandmother makes it."},
    {q: "What is a popular dish in your country?", pts: [
      "Pho: noodle soup from the north, with beef or chicken, eaten for breakfast.",
      "Banh chung: square sticky rice cake that every family wraps or buys for Tet.",
      "Local specialities: Nam Dinh pho, Hanoi bun cha, Phu Tho grapefruit, Thai Nguyen tea."],
      say: "It has to be pho – it actually originated in the north, and people in my town have it for breakfast all year round, even in the sweltering heat."},
  ],
  facts: [["WHO says a healthy diet is based on a variety of minimally processed foods, with less salt, sugar and unhealthy fats.", "WHO, Healthy diet fact sheet", "https://www.who.int/news-room/fact-sheets/detail/healthy-diet"]],
  s6: P1_S6,
  s7: [["I'm a big fan of ...", "I'm a big fan of my grandmother's crab noodle soup – nobody else makes it quite like she does."], ["... used to ..., but these days ...", "I used to drink fizzy drinks every day, but these days I've switched to iced lemon tea, which is far healthier."]],
  links: [["WHO: Healthy diet – key facts", "https://www.who.int/news-room/fact-sheets/detail/healthy-diet", "Read"], P1_LINKS[0]],
});

R(1, 'music', {
  intro: "Talk about the music you listen to, when you listen, instruments and karaoke with friends. Name a singer or a song and say how it makes you feel." + P1_NOTE,
  ideas: [
    {q: "What kind of music do you like?", pts: [
      "V-pop or K-pop: catchy songs, dance, music videos, a favourite singer or group.",
      "Chill songs or lo-fi for studying; English songs to learn English.",
      "What you like about it: the melody, meaningful lyrics, it helps you relax."],
      say: "I'm mostly into V-pop and a bit of K-pop – anything with a catchy chorus that I can sing along to."},
    {q: "When do you usually listen to music?", pts: [
      "While doing homework (quiet music only), before bed, on the bus.",
      "When you feel stressed before an exam, or happy at weekends.",
      "Where: on YouTube, TikTok or Spotify on your phone."],
      say: "Mostly in the evening, when I'm doing undemanding homework, because having music on in the background makes tedious tasks far more bearable."},
    {q: "Have you ever learned to play a musical instrument?", pts: [
      "Music lessons at school: singing, maybe the recorder or the keyboard.",
      "Lessons at a centre: organ, guitar or piano for a year or two – are you rusty now?",
      "If not: an instrument you'd like to learn and why (guitar to play with friends)."],
      say: "I took keyboard lessons in primary school, but I gave it up in Grade 6 because of homework, so I'm pretty rusty now."},
    {q: "Do you prefer listening to music alone or with friends?", pts: [
      "Alone: you choose what you like, listen with headphones, focus on the lyrics.",
      "With friends: karaoke after exams or on birthdays, singing in the class at school events.",
      "Both: alone on normal days, together on special days."],
      say: "It depends – I usually listen on my own, but going to karaoke with my classmates after exams is one of the highlights of school life."},
    {q: "Has your taste in music changed since you were a child?", pts: [
      "As a child: children's songs, music from cartoons, songs your parents played (bolero, old love songs).",
      "Now: pop, rap, songs from TikTok.",
      "Surprise: you've started to like some of your parents' old songs."],
      say: "Considerably – I used to find my dad's bolero songs dull, but funnily enough, they've really grown on me over the past couple of years."},
  ],
  facts: [],
  s6: P1_S6,
  s7: [["Whenever I ..., I ...", "Whenever I feel stressed before a test, I put on some chilled-out music to calm my nerves."], ["It depends on my mood: if ..., ...", "It depends on my mood: if I'm worn out, I go for slow acoustic songs, whereas before school I need something upbeat."]],
  links: [["BBC 6 Minute English: all 2025 episodes", "https://www.bbc.co.uk/learningenglish/english/features/6-minute-english_2025", "Listen"], P1_LINKS[1]],
});

R(1, 'reading', {
  intro: "Be honest: many students mainly read textbooks and things on their phones. Talk about what you read, comics as a child, paper vs. screens and why people read less." + P1_NOTE,
  ideas: [
    {q: "Do you like reading?", pts: [
      "Honest answer: you like it but have little time because of homework and extra classes.",
      "What you read most now: textbooks, news on your phone, stories online.",
      "When you read for fun: summer holidays, before bed, on Sunday."],
      say: "I do, although with school, extra classes and homework, I rarely have time to read for pleasure except in the summer holidays."},
    {q: "What kind of books do you usually read?", pts: [
      "Comics or manga (Doraemon, Detective Conan), teen novels, self-help books.",
      "Books for school: Literature texts, English graded readers.",
      "Where you get them: the school library, borrowing from friends, buying online."],
      say: "I mostly read Japanese manga and teen novels, and recently I've started on English graded readers to expand my vocabulary."},
    {q: "Do you prefer paper books or e-books? Why?", pts: [
      "Paper: easier on the eyes, no notifications, you can write notes, it feels real.",
      "E-books or reading on the phone: free or cheap, always with you, you can look up words quickly.",
      "Your choice and one reason."],
      say: "I'd go for paper books, because whenever I read on my phone, notifications keep popping up and I lose concentration within minutes."},
    {q: "Did you read a lot when you were a child?", pts: [
      "Fairy tales and Vietnamese folk stories your grandparents told or read to you.",
      "Comics you collected and swapped with friends at primary school.",
      "Fewer books once you got a phone or as school got busier."],
      say: "I was a real bookworm – I collected every Doraemon comic I could get my hands on and swapped them with my friends."},
    {q: "Do you think people read less now than in the past?", pts: [
      "Fewer books: TikTok and short videos are easier and more fun.",
      "But people read a lot of short texts online every day: posts, messages, news.",
      "The problem: shorter attention span; the good side: audiobooks and online libraries."],
      say: "People read fewer books, but far more online; the real problem is that short videos make it hard to stick with anything long."},
  ],
  facts: [],
  s6: P1_S6,
  s7: [["Not as much as I'd like to.", "Do you read a lot? – Not as much as I'd like to, to be honest, because schoolwork eats up most of my time."], ["Although ..., I still ...", "Although reading on my phone is undeniably convenient, I still prefer paper books because I can concentrate better."]],
  links: [["BBC 6 Minute English: all 2025 episodes", "https://www.bbc.co.uk/learningenglish/english/features/6-minute-english_2025", "Listen"], P1_LINKS[1]],
});

R(1, 'weather', {
  intro: "The north of Vietnam has four seasons, so you have lots to say: cold, damp winters, hot summers and summer storms. Describe the weather and how it changes your plans and mood." + P1_NOTE,
  ideas: [
    {q: "What is the weather usually like in your hometown?", pts: [
      "Four seasons: a hot, humid summer (up to 38°C), a cool autumn, a cold winter (around 10°C) and a damp, drizzly spring.",
      "In spring there are humid days when the walls and floor get wet (nồm) – clothes won't dry.",
      "Storms and floods in summer: Typhoon Yagi in 2024 caused serious flooding across the north."],
      say: "Being in the north, we have four distinct seasons – summers are scorching and humid, while winters are cold and damp."},
    {q: "What is your favourite kind of weather? Why?", pts: [
      "Autumn: cool, dry and sunny – perfect for cycling or sitting outside with friends.",
      "Or winter: you can wear warm clothes and eat hot food like hotpot.",
      "What you don't like: the summer heat or the cold drizzle."],
      say: "I absolutely love autumn, when the air turns cool and crisp, because it's finally pleasant enough to cycle around town after school."},
    {q: "Does the weather affect your mood?", pts: [
      "Grey drizzle for days makes you feel sleepy and lazy.",
      "Very hot weather makes you tired and hard to concentrate in class without air conditioning.",
      "Sunny, cool days make you feel energetic and want to go out."],
      say: "Without a doubt – after a week of grey, drizzly weather, I feel quite low and it's a real effort to get out of bed."},
    {q: "What do you usually do on rainy days?", pts: [
      "You still go to school – in a raincoat, getting wet on your bike.",
      "At home: stay in, watch films, eat instant noodles, sleep.",
      "Heavy rain: streets flood, extra classes cancelled."],
      say: "I still have to cycle to school in my raincoat, but once I'm home, I prefer to stay in with a film and a steaming bowl of noodles."},
    {q: "Would you like to live in a place with a different climate?", pts: [
      "Somewhere warm all year like Da Nang or Ho Chi Minh City – no cold winters.",
      "Somewhere with snow like Japan or Korea – exciting because you've never seen snow.",
      "But you'd miss the four seasons and the special food for each season."],
      say: "I'd love to experience somewhere with snow, like Japan, but I suspect I'd miss our autumn far too much to stay for good."},
  ],
  facts: [],
  s6: P1_S6,
  s7: [["There's nothing better than ...", "There's nothing better than a cool, sunny autumn afternoon spent cycling around the lake with friends."], ["If it's ..., I tend to ...", "If it's pouring with rain, I tend to stay in, curl up with a film and forget about the weather outside."]],
  links: P1_LINKS,
});

R(1, 'free-time', {
  intro: "Talk about your hobbies, why you have less free time now, alone vs. with friends and a new hobby you'd like to try. Give details: where, how often, with whom." + P1_NOTE,
  ideas: [
    {q: "What do you usually do in your free time?", pts: [
      "Active: badminton, football or volleyball in the schoolyard or a local court, cycling around the lake.",
      "On your phone: TikTok, YouTube, mobile games with friends.",
      "With friends: milk tea, chatting, wandering around the town."],
      say: "When I get the chance, I play badminton with my neighbours in the alley, and at weekends I hang out with friends at a milk tea shop."},
    {q: "Do you have more free time now than when you were younger?", pts: [
      "Much less: extra classes, more homework, exams in Grade 11 and 12.",
      "As a child: playing in the fields, flying kites, playing outside until dinner.",
      "Free time now is precious – you plan it carefully."],
      say: "Far less – in primary school I played outside every afternoon, whereas now my free time is squeezed by extra classes and homework."},
    {q: "Do you prefer spending free time alone or with other people?", pts: [
      "With others: more fun, you relax and laugh, you learn from friends.",
      "Alone: after a long day of school you need quiet time to recharge.",
      "Most people need a bit of both."],
      say: "I need a healthy balance of both: I love being with friends, but after a long day I need some time to myself to recharge my batteries."},
    {q: "Is there a new hobby you would like to try?", pts: [
      "Swimming: many students in the north never learned to swim.",
      "Guitar, drawing, photography, cooking.",
      "Why you want it and what stops you: time, money, no class in your town."],
      say: "I'd really like to learn to swim, since the 2024 floods made me realise it's a vital life skill, and a new pool has just opened nearby."},
    {q: "How do you usually spend your weekends?", pts: [
      "Saturday: school or extra classes in the morning, free in the afternoon.",
      "Sunday: sleep in, help your family, visit grandparents in the village.",
      "Fun: a trip to the provincial city, a movie, a birthday party."],
      say: "My weekend doesn't really kick off until Saturday afternoon, and on Sundays I have a lie-in, help in the shop and visit my grandparents."},
  ],
  facts: [["Most adolescents worldwide (80%) don't get enough physical activity – an active hobby is a great idea.", "WHO, Physical activity fact sheet (2024)", "https://www.who.int/news-room/fact-sheets/detail/physical-activity"]],
  s6: P1_S6,
  s7: [["I've been + -ing ... for/since ...", "I've been playing badminton since I was in Grade 8, and it's become my favourite way to unwind."], ["I'd love to ... if I had more time.", "I'd love to learn the guitar if I had more time, but my timetable is simply too packed at the moment."]],
  links: [["British Council LearnEnglish Teens: speaking practice", "https://learnenglishteens.britishcouncil.org/skills/speaking", "Practise"], P1_LINKS[0]],
});

R(1, 'friends', {
  intro: "Talk about your classmates and close friends, what you do together and how easy it is to make friends in your town. One small story makes the answer come alive." + P1_NOTE,
  ideas: [
    {q: "Do you have many friends?", pts: [
      "A big class (40+ students) so many friends, but only two or three close ones.",
      "How you met: same class since Grade 10, neighbours, friends since primary school.",
      "Online friends from games or English learning groups."],
      say: "With over forty students in my class, I get on well with lots of people, but I only have two or three really close friends."},
    {q: "How often do you meet your friends?", pts: [
      "Every day at school, plus at extra classes.",
      "Outside school: weekends, birthdays, holidays.",
      "Old friends who moved to other schools: only at Tet or online."],
      say: "I see my classmates every single day, and we often stop off for milk tea after our extra classes."},
    {q: "What do you usually do together?", pts: [
      "Milk tea, snacks, karaoke, badminton, cycling around town.",
      "Study together before exams, share notes, help each other with Maths or English.",
      "Class events: Teachers' Day, the school festival, a class trip."],
      say: "We usually revise together before tests, swapping notes and explaining things to each other, and then celebrate with karaoke once exams are over."},
    {q: "Do you prefer having a few close friends or many friends?", pts: [
      "A few close friends: you can trust them and share your problems.",
      "Many friends: more fun, more help, more connections in the future.",
      "Your choice and an example of a friend who helped you."],
      say: "A few close friends, without question – when I was off sick last term, my best friend dropped her notes round every single day."},
    {q: "Is it easy to make new friends where you live?", pts: [
      "Yes in a small town: everyone knows each other, neighbours' children grow up together.",
      "But fewer clubs and activities than in big cities, so it's harder to meet people with special interests.",
      "Online groups help: English clubs, game communities."],
      say: "In some ways it's easy, because everyone knows everyone, but with so few clubs it's tricky to meet people who share your interests."},
  ],
  facts: [],
  s6: P1_S6,
  s7: [["I've known ... since ...", "I've known my best friend since we were in Grade 1, so she understands me better than almost anyone."], ["The best thing about ... is that ...", "The best thing about my friends is that they always bail me out in Maths, and I return the favour in English."]],
  links: [["BBC Real Easy English: Friends", "https://www.bbc.co.uk/learningenglish/english/features/real-easy-english/240517", "Listen + transcript"], P1_LINKS[1]],
});

R(1, 'phones', {
  intro: "Talk honestly about your phone habits: school rules, class Zalo groups, games and TikTok, your first phone and whether people use phones too much." + P1_NOTE,
  ideas: [
    {q: "How often do you use your mobile phone?", pts: [
      "Not much at school: most schools don't let students use phones in class.",
      "A lot in the evening and at weekends: several hours of screen time.",
      "Be honest and give a number: \"about four hours a day\"."],
      say: "Hardly at all at school, since phones are banned in class, but in the evening my screen time comes to three or four hours."},
    {q: "What do you mostly use your phone for?", pts: [
      "School: teachers post homework in the class Zalo group, online tests, YouTube lessons, dictionary apps.",
      "Fun: TikTok, mobile games, music.",
      "Family: calling relatives who work far away or abroad."],
      say: "Mainly for school, believe it or not – our teachers post homework in the class Zalo group, and I look up explanations on YouTube."},
    {q: "Could you live without your phone for a day?", pts: [
      "Yes: you'd read, play sport, talk to your family more.",
      "But you'd miss homework messages from teachers and class news.",
      "Maybe a phone-free Sunday would be a good idea."],
      say: "I could, but I'd be anxious about missing messages from my teachers; on the other hand, it might actually be quite refreshing."},
    {q: "When did you get your first mobile phone?", pts: [
      "Many students got a phone in 2020–2021, when schools moved online during Covid-19.",
      "Or in Grade 6 when you started secondary school.",
      "What it was: a second-hand phone from a parent or cousin; how you felt."],
      say: "I got my first phone in Grade 6, during the Covid lockdown, when all our lessons moved online – it was my mum's old one with a cracked screen."},
    {q: "Do you think people spend too much time on their phones?", pts: [
      "Yes: families sit together but everyone looks at their phone; students stay up late.",
      "But phones are useful: learning, news, keeping in touch.",
      "It's about balance: set limits, no phones at meals."],
      say: "Yes, myself included – at dinner my dad catches up on the news while my brother plays games, so we barely talk to each other."},
  ],
  facts: [["About three-quarters of the world – roughly 6 billion people – use the internet in 2025.", "ITU, Facts and Figures 2025", "https://www.itu.int/en/mediacentre/Pages/PR-2025-11-17-facts-and-figures.aspx"]],
  s6: P1_S6,
  s7: [["I'd find it hard to ... without ...", "I'd find it hard to keep up with my homework without my phone, since all the assignments are posted in our Zalo group."], ["To be honest, ...", "To be honest, I spend far too much time on TikTok – one quick video easily snowballs into an hour."]],
  links: [["ITU: Facts and Figures 2025", "https://www.itu.int/en/mediacentre/Pages/PR-2025-11-17-facts-and-figures.aspx", "Read"], P1_LINKS[1]],
});

R(1, 'shopping-p1', {
  intro: "As a student you don't have much money, so talk about what you buy, where (the local market, small shops, online apps), who with, and buying things you don't need." + P1_NOTE,
  ideas: [
    {q: "Do you like shopping?", pts: [
      "Fun: clothes, cute stationery, phone cases, snacks.",
      "Not fun: going to the market early with your mum, carrying heavy bags.",
      "Money: you use pocket money or lucky money from Tet, so you think carefully."],
      say: "I do, but I'm on a tight budget – just pocket money and lucky money from Tet – so I have to think twice before buying anything."},
    {q: "Do you prefer shopping online or in shops?", pts: [
      "Online apps like Shopee or TikTok Shop: cheaper, more choice, delivered to your door – but sometimes the size or quality is wrong.",
      "Shops in your town: few choices, but you can try things on.",
      "Market: fresh food, bargaining, chatting with sellers."],
      say: "Mostly online, since there are so few clothes shops in my town, although items sometimes look quite different in real life."},
    {q: "Who do you usually go shopping with?", pts: [
      "Your mum: to the market, or to buy clothes before Tet – she pays and is good at bargaining.",
      "Friends: to a bookshop or a shopping mall in the city.",
      "Alone: online shopping on your phone."],
      say: "Usually with my mum, especially in the run-up to Tet, because she's a brilliant haggler and always gets a better deal."},
    {q: "What was the last thing you bought?", pts: [
      "Something for school: a calculator, notebooks, an English book.",
      "Something for fun: shoes, a T-shirt, a phone case.",
      "Where, how much, and are you happy with it?"],
      say: "The last thing I bought was a pair of trainers on Shopee, which seemed like a real bargain until they turned out to be a size too small."},
    {q: "Do you ever buy things you don't really need?", pts: [
      "Yes: cute pens, stickers, snacks, things you see in TikTok videos.",
      "Big online sale days make you buy on impulse.",
      "What you do now: wait a day, make a list, save for something bigger."],
      say: "I'm afraid I'm guilty of that – on big sale days I end up splashing out on pens and notebooks I never actually use."},
  ],
  facts: [],
  s6: P1_S6,
  s7: [["The last thing I bought was ...", "The last thing I bought was a scientific calculator for my Maths class, which turned out to be worth every penny."], ["I'm guilty of + -ing", "I'm guilty of buying cute stationery I never actually use, especially during flash sales."]],
  links: [["takeielts: Part 1 question practice (shopping, sport, holidays…)", "https://takeielts.britishcouncil.org/sites/default/files/speaking_part_1_question_making.pdf", "Worksheet"], P1_LINKS[1]],
});

R(1, 'cellphones', {
  intro: "Lesson 2 – Technology. Questions 1–2 test what you learned in the reading (dates and names), so answer with facts. Questions 3–6 are about you, so give numbers and real examples." + P1_NOTE,
  ideas: [
    {q: "When was the first cell phone invented?", pts: [
      "The first handheld phone call: 3 April 1973, on a street in New York.",
      "The first phone people could buy: the Motorola DynaTAC 8000X in 1983, for $3,995.",
      "Add one detail: it weighed about 1.1 kg and the battery lasted only about 30 minutes."],
      say: "The first call on a handheld cell phone was made in 1973, but it wasn't until 1983 that ordinary people could actually buy one."},
    {q: "Who invented the first cell phone?", pts: [
      "Martin Cooper, an American engineer at Motorola, and his team.",
      "He made the first call himself – to Joel Engel, his rival at Bell Labs.",
      "He's often called \"the father of the cell phone\"."],
      say: "It was Martin Cooper, an engineer at Motorola, who's widely regarded as the father of the cell phone."},
    {q: "When did you get your current cell phone?", pts: [
      "When: last year, after an exam, on your birthday, at Tet.",
      "How: a present from your parents, a reward, bought with your lucky money or savings, a hand-me-down from a relative.",
      "One feeling or detail: you were over the moon, it was your first smartphone, the old one had a cracked screen."],
      say: "I got it about a year and a half ago, as a present from my parents for passing the Grade 10 entrance exam – I was over the moon."},
    {q: "What do you usually use your cell phone for?", pts: [
      "Studying: the class Zalo group, dictionary apps, YouTube lessons, online tests.",
      "Keeping in touch: calls and messages with family and friends.",
      "Entertainment: music, short videos, games, photos."],
      say: "Mainly for studying and keeping in touch, although in my downtime I also use it for music and short videos."},
    {q: "How much time do you spend on your phone for studying / for entertainment?", pts: [
      "Give a number: \"about an hour a day\", \"two to three hours\", \"more at weekends\".",
      "Compare the two: most students use their phone more for fun than for study – be honest!",
      "Add a reason or a plan: before tests you study more; you use a screen-time limit to cut down."],
      say: "About an hour a day for studying, but if I'm honest, considerably more – two or three hours – for entertainment."},
  ],
  facts: [
    ["Martin Cooper of Motorola made the first public handheld cell phone call on 3 April 1973 in New York, to Joel Engel of rival Bell Labs.", "Britannica, Martin Cooper", "https://www.britannica.com/biography/Martin-Cooper"],
    ["The first phone you could buy, the Motorola DynaTAC 8000X (1983), cost $3,995, gave about 30 minutes of talk time and took about 10 hours to charge.", "Wikipedia, DynaTAC", "https://en.wikipedia.org/wiki/DynaTAC"],
  ],
  s6: [["It was invented in + year.", "The first handheld cell phone was invented in 1973, although it was another ten years before anyone could buy one."], ["I use it for + -ing / noun.", "I use it for checking homework, looking up unfamiliar words and, of course, listening to music."]],
  s7: [["It wasn't until ... that ...", "It wasn't until 1983 that ordinary people could actually buy a cell phone, and even then it cost a fortune."], ["I'd say about ..., although ...", "I'd say about an hour a day, although it creeps up to two or three in the run-up to exams."]],
  links: [["Britannica: Martin Cooper, father of the cell phone", "https://www.britannica.com/biography/Martin-Cooper", "Read"], ["Wikipedia: Motorola DynaTAC", "https://en.wikipedia.org/wiki/DynaTAC", "Read"]],
});

R(1, 'sports', {
  intro: "Talk about sport you played as a child, the teams you support and how you watch sport. Most Vietnamese teenagers have a story about football – use it!" + P1_NOTE,
  ideas: [
    {q: "Did you do any sport when you were younger?", pts: [
      "What you played: football with the neighbourhood kids, badminton with your parents, swimming lessons in summer.",
      "Where and how often: in the yard, on the school field, every afternoon after school.",
      "Why: fun, making friends, burning off energy – or why not: too much homework, not sporty."],
      say: "Yes, quite a bit – I used to play football with the kids in my neighbourhood nearly every afternoon, purely for fun."},
    {q: "Have you ever supported a sports team?", pts: [
      "The national football team: the whole family watches, the town celebrates when Vietnam wins.",
      "A foreign club: Manchester United, Real Madrid – posters, shirts, staying up late.",
      "Your class team at the school sports festival."],
      say: "Like almost everyone in Vietnam, I support the national football team, and whenever they win, the whole town goes wild."},
    {q: "Do you enjoy watching sports?", pts: [
      "Big matches with family or at a café with a big screen – the atmosphere.",
      "Sports you don't enjoy watching and why (too slow, hard to understand).",
      "Playing vs watching; watching highlights on YouTube."],
      say: "It depends on the sport – big football matches have an electric atmosphere, but to be honest, I'd rather play than watch."},
    {q: "Do you think there is too much sport on television in your country?", pts: [
      "Football everywhere during big tournaments.",
      "Other sports (athletics, volleyball, swimming) hardly get any coverage.",
      "Your opinion: a better balance, or 'it's fine – people love it'."],
      say: "Not really, although there's certainly too much football, while sports like athletics hardly get any airtime."},
  ],
  facts: [],
  s6: P1_S6,
  s7: [["When I was younger, I used to ...", "When I was younger, I used to play football every afternoon with the kids next door until it got dark."], ["It depends on ...", "It depends on the sport: I love the electric atmosphere of football, but golf is far too slow for my liking."]],
  links: [P1_LINKS[0], P1_LINKS[1]],
});
R(1, 'gifts', {
  intro: "Talk about choosing gifts, when you give them, handmade presents and a gift you got recently. Give one real example in each answer: a birthday, Teachers' Day, Women's Day or Tet." + P1_NOTE,
  ideas: [
    {q: "Do you like to choose gifts to give someone?", pts: [
      "Yes: you enjoy thinking about what the person likes and seeing their reaction.",
      "No / not really: it's stressful, you never know what to buy, you prefer giving money or asking what they want.",
      "A small example: earphones for a best friend, a scarf for your grandmother, a book for a cousin."],
      say: "I really do – I like to put some thought into it, so I usually keep an eye on what my friends mention they need."},
    {q: "When do you often give gifts to someone?", pts: [
      "Birthdays: small gifts for close friends and family.",
      "School occasions: Teachers' Day on 20 November – flowers and a present from the class.",
      "Women's Day (8 March and 20 October), Tet, or when friends move away or graduate."],
      say: "Mainly on special occasions – birthdays, Teachers' Day and Women's Day, when I always get flowers for my mum and grandma."},
    {q: "Did you give anyone handmade gifts?", pts: [
      "What you made: a birthday card, a bracelet, a photo album, a painted mug, homemade cakes.",
      "Who it was for and when.",
      "How they felt: they kept it, put it on a shelf, used it every day."],
      say: "Yes – back in Grade 9 I made my mum a card with a drawing of our family, and believe it or not, she still treasures it."},
    {q: "Do you prefer giving luxury gifts or gifts made by hand?", pts: [
      "Handmade: cheaper, personal, unique, shows time and effort.",
      "Luxury: lasts longer, high quality, good for special people or big events (a graduation, a parent's 50th birthday).",
      "It depends: handmade for friends, something expensive for parents when you have a job."],
      say: "On a student budget, handmade gifts win hands down – they cost next to nothing but show you've really made an effort."},
    {q: "What gift have you received recently?", pts: [
      "What it was and who gave it to you: a dictionary, a phone case, clothes, lucky money at Tet.",
      "The occasion: your birthday, the end of the school year, a good exam result.",
      "How you felt at first and how you use it now."],
      say: "My aunt gave me an English dictionary for my birthday – I wasn't thrilled at first, but it's turned out to be incredibly useful."},
  ],
  facts: [],
  s6: P1_S6,
  s7: [["What matters most is ...", "What matters most is the thought behind a gift, not how much it costs."], ["It turned out to be ...", "It turned out to be the most useful present I got all year, even though I wasn't keen on it at first."]],
  links: [P1_LINKS[0], P1_LINKS[1]],
});
// Part 2 review sessions: how to tell a 2-minute story for each type of cue card.

const P2_LINKS = [
  ["IELTS (official): How to use the 1-minute preparation time in Part 2", "https://ielts.org/news-and-insights/how-to-use-the-preparation-time-in-ielts-speaking-part-2", "Read"],
  ["British Council Vietnam: How to extend your Part 2 answer", "https://www.britishcouncil.vn/en/adults/tips/extend-ielts-speaking-part-2-answer", "Read"],
  ["takeielts (British Council): Part 2 sample tasks", "https://takeielts.britishcouncil.org/take-ielts/prepare/free-ielts-practice-tests/speaking/part-2", "Practise"],
];
const P2_S6 = [["I'd like to talk about ...", "I'd like to talk about my aunt, who overcame a poor childhood to become a doctor at the provincial hospital."], ["Past simple for the story", "We first met in 2019, when I joined the school's volunteer club, and we hit it off straight away."]];
const P2_S7 = [["What I remember most is ...", "What I remember most is how kind she was, especially when I was going through a rough patch."], ["Looking back, I realise that ...", "Looking back, I realise that the trip changed me – it made me far more independent and confident."]];

R(2, 'people', {
  intro: "People cards: a person who influenced you, a teacher, a friend, a famous person, an older person. Plan: who → how you know them → what they're like / did → why they matter.",
  ideas: [["Before you speak (1 minute)", "Choose someone you really know – it's easier to give details.", "Write 3–4 key words for each bullet, not sentences."], ["Make it come alive", "One short story or memory about the person.", "Describe personality with examples, not just adjectives."], ["Finish strongly", "The 'explain why' point is the most important – spend 30 seconds on it.", "Link to how they changed you."]],
  facts: [],
  v6: [["kind", "tốt bụng", "She's kind to everyone."], ["hard-working", "chăm chỉ", "My father is very hard-working."], ["patient", "kiên nhẫn", "He was a patient teacher."], ["admire", "ngưỡng mộ", "I really admire her."], ["help me with", "giúp tôi việc", "She helped me with my English."]],
  v7: [["look up to", "kính trọng", "I've always looked up to my grandfather."], ["a great influence on", "ảnh hưởng lớn đến", "She has been a great influence on me."], ["down-to-earth", "giản dị, thực tế", "Despite his fame, he's very down-to-earth."], ["believe in myself", "tin vào bản thân", "He made me believe in myself."], ["a role model", "tấm gương", "She's a true role model."]],
  s6: P2_S6,
  s7: [["The reason why I admire ... is that ...", "The reason why I admire her is that she never gives up, however tough things get."], P2_S7[0]],
  links: P2_LINKS,
});

R(2, 'places', {
  intro: "Place cards: a place to relax, a city, a park, a place you want to visit, a building. Plan: where → what it looks like → what you do there → why it's special.",
  ideas: [["Paint a picture", "Use the senses: what you see, hear and smell.", "Give size, colours and one special detail."], ["Add an experience", "Tell about one visit: when, with whom, what happened.", "Use past tenses for the story, present for description."], ["Why it matters", "Feelings: calm, excited, nostalgic.", "Compare it with other places."]],
  facts: [["International tourism reached a record 1.52 billion trips in 2025 – a useful fact if your place is a tourist spot.", "UN Tourism (Jan 2026)", "https://www.untourism.int/news/international-tourist-arrivals-up-4-in-2025-reflecting-strong-travel-demand-around-the-world"]],
  v6: [["beautiful", "đẹp", "The view is beautiful."], ["crowded", "đông đúc", "It gets crowded at weekends."], ["peaceful", "yên bình", "It's a peaceful place."], ["famous for", "nổi tiếng với", "It's famous for its old houses."], ["visit", "tham quan", "I visited it last summer."]],
  v7: [["breathtaking", "đẹp ngoạn mục", "The view from the top was breathtaking."], ["a hidden gem", "viên ngọc ẩn", "This café is a hidden gem."], ["bustling", "nhộn nhịp", "The market is bustling in the morning."], ["off the beaten track", "ít người biết đến", "It's a little off the beaten track."], ["clear my head", "làm đầu óc thoải mái", "I go there to clear my head."]],
  s6: P2_S6,
  s7: [["It's the kind of place where ...", "It's the kind of place where you completely lose track of time and forget about your worries."], P2_S7[1]],
  links: [P2_LINKS[0], P2_LINKS[1], ["UN Tourism: International arrivals in 2025", "https://www.untourism.int/news/international-tourist-arrivals-up-4-in-2025-reflecting-strong-travel-demand-around-the-world", "Read"]],
});

R(2, 'objects', {
  intro: "Object cards: something important to you, a gift, useful technology, a book, something you bought. Plan: what it is → how you got it → how you use it → why it matters.",
  ideas: [["Describe it clearly", "Size, colour, material, brand.", "How old it is."], ["The story behind it", "Who gave it / where you bought it.", "A special moment connected to it."], ["Why it's important", "Practical reasons: useful, saves time.", "Emotional reasons: memories, a person."]],
  facts: [],
  v6: [["useful", "hữu ích", "My laptop is very useful."], ["gift", "món quà", "It was a birthday gift."], ["expensive", "đắt", "It wasn't expensive."], ["use it every day", "dùng hằng ngày", "I use it every day."], ["important to me", "quan trọng với tôi", "It's very important to me."]],
  v7: [["sentimental value", "giá trị tinh thần", "It has great sentimental value."], ["a real bargain", "món hời", "It was a real bargain."], ["I couldn't live without it", "tôi không thể sống thiếu nó", "I couldn't live without my laptop."], ["brand new", "mới tinh", "It still looks brand new."], ["remind me of", "gợi tôi nhớ đến", "It reminds me of my grandmother."]],
  s6: P2_S6,
  s7: [["It's not ... that matters, but ...", "It's not the price that matters, but the memories attached to it, which is why I'd never part with it."], P2_S7[0]],
  links: P2_LINKS,
});

R(2, 'experiences', {
  intro: "Experience cards: helping someone, a happy childhood event, learning something new, a journey, a busy time, a live sports event. Tell it as a story: set the scene → what happened → how it ended → how you felt.",
  ideas: [["Story shape", "Beginning: when, where, who.", "Middle: the problem or main event. End: result and feelings."], ["Use story language", "Past simple and past continuous: 'I was waiting when…'", "Time linkers: at first, then, suddenly, in the end."], ["Reflect", "What you learned.", "Would you do it again?"]],
  facts: [],
  v6: [["at first", "lúc đầu", "At first, I was nervous."], ["suddenly", "đột nhiên", "Suddenly, it started to rain."], ["in the end", "cuối cùng", "In the end, everything was fine."], ["happy / proud", "vui / tự hào", "I felt really proud."], ["remember", "nhớ", "I still remember that day."]],
  v7: [["It turned out that ...", "hóa ra là ...", "It turned out that she was lost."], ["a sense of achievement", "cảm giác thành tựu", "I felt a real sense of achievement."], ["out of my comfort zone", "ra khỏi vùng an toàn", "It pushed me out of my comfort zone."], ["a memorable experience", "trải nghiệm đáng nhớ", "It was a memorable experience."], ["learn the hard way", "học từ thất bại", "I learned the hard way to plan ahead."]],
  s6: [["I was + -ing when ...", "I was waiting for the bus when I noticed an elderly woman looking completely bewildered."], P2_S6[1]],
  s7: [["Had I known ..., I would have ...", "Had I known it would pour down, I would have brought a raincoat instead of getting soaked to the skin."], P2_S7[1]],
  links: P2_LINKS,
});

R(2, 'activities', {
  intro: "Activity cards: a hobby, a sport, a skill to learn, staying healthy, an outdoor activity. Plan: what → when/how you started → how often/with whom → why you enjoy it.",
  ideas: [["Explain the activity", "Assume the examiner doesn't know it.", "Equipment, place, how it works."], ["Your journey", "How you started.", "How you have improved; a challenge you faced."], ["Benefits", "Health, friends, stress relief.", "Future goals."]],
  facts: [["31% of adults and 80% of adolescents don't meet WHO activity recommendations – a strong point when talking about sport or health.", "WHO, Physical activity fact sheet (2024)", "https://www.who.int/news-room/fact-sheets/detail/physical-activity"]],
  v6: [["take part in", "tham gia", "I take part in a running club."], ["practise", "luyện tập", "I practise three times a week."], ["improve", "cải thiện", "My skills have improved a lot."], ["enjoy", "thích thú", "I really enjoy it."], ["healthy", "khỏe mạnh", "It keeps me healthy."]],
  v7: [["take up", "bắt đầu (sở thích)", "I took up badminton two years ago."], ["get the hang of it", "quen tay, nắm được cách", "It took me months to get the hang of it."], ["release stress", "giải tỏa căng thẳng", "Running helps me release stress."], ["a steep learning curve", "quá trình học khó khăn", "Coding has a steep learning curve."], ["keep me motivated", "giữ động lực cho tôi", "My friends keep me motivated."]],
  s6: [["I've been + -ing for ...", "I've been playing the guitar for three years, and I'm finally confident enough to perform in front of my class."], P2_S6[0]],
  s7: [["The more I ..., the more I ...", "The more I practise, the more I enjoy it, because I can actually see myself making progress."], P2_S7[1]],
  links: [P2_LINKS[0], P2_LINKS[1], ["WHO: Physical activity – key facts", "https://www.who.int/news-room/fact-sheets/detail/physical-activity", "Read"]],
});

R(2, 'media', {
  intro: "Media cards: a film, a website or app, a song, good news, a programme or video you learned from. Plan: what it is → when/where → what it's about → why you like it / what you learned.",
  ideas: [["Summarise briefly", "Don't retell the whole story – 2–3 sentences are enough.", "Focus on the main idea."], ["Your reaction", "How it made you feel.", "A favourite moment or feature."], ["Why it matters", "What you learned or how it changed your habits.", "Would you recommend it?"]],
  facts: [["Social video is now a major news source: 65% of people in 48 markets used it for news in 2025, up from 52% in 2020.", "Reuters Institute, Digital News Report 2025", "https://reutersinstitute.politics.ox.ac.uk/digital-news-report/2025/dnr-executive-summary"]],
  v6: [["film / movie", "phim", "I watched the film at the cinema."], ["character", "nhân vật", "The main character is very brave."], ["funny / sad", "vui / buồn", "The ending was sad."], ["app", "ứng dụng", "I use the app every day."], ["recommend", "giới thiệu", "I'd recommend it to everyone."]],
  v7: [["It's set in ...", "lấy bối cảnh ở ...", "It's set in Hanoi in the 1990s."], ["the plot", "cốt truyện", "The plot is simple but moving."], ["moving / touching", "cảm động", "The ending was really moving."], ["user-friendly", "dễ sử dụng", "The app is very user-friendly."], ["it struck a chord with me", "nó chạm đến tôi", "The song struck a chord with me."]],
  s6: P2_S6,
  s7: [["What I liked most about it was ...", "What I liked most about it was the soundtrack, which perfectly captured the mood of every scene."], P2_S7[1]],
  links: [P2_LINKS[0], P2_LINKS[1], ["Reuters Institute: Digital News Report 2025", "https://reutersinstitute.politics.ox.ac.uk/digital-news-report/2025/dnr-executive-summary", "Read"]],
});
R(2, 'education', {
  intro: "Education cards: your favourite subject, a lesson you remember, something useful you learned at school, a school trip, a subject for the future. Plan: what it is → who / when → what you do or learn → why it matters to you.",
  ideas: [["Be specific", "Name the subject, the teacher, the grade.", "Give one real example: a game, a project, a trip."], ["Tell a short story", "One lesson or one day you remember.", "Use the past simple: we went, she showed us, I learned…"], ["Explain why", "Useful now (school, daily life) and useful later (university, job).", "How it changed you: more confident, more interested."]],
  facts: [],
  v6: [["favourite subject", "môn học yêu thích", "My favourite subject is English."], ["teacher", "giáo viên", "Our teacher is very friendly."], ["useful", "hữu ích", "First aid is very useful."], ["learn about", "học về", "We learn about other countries."], ["school trip", "chuyến đi của trường", "We went on a school trip to Hanoi."]],
  v7: [["opens a lot of doors", "mở ra nhiều cơ hội", "English opens a lot of doors."], ["make mistakes", "mắc lỗi", "She lets us make mistakes and learn from them."], ["hands-on", "thực hành trực tiếp", "The lesson was very hands-on."], ["broaden my horizons", "mở rộng tầm nhìn", "The trip broadened my horizons."], ["job opportunities", "cơ hội việc làm", "It gives you good job opportunities."]],
  s6: P2_S6,
  s7: [["The reason why ... is that ...", "The reason why English is my favourite subject is that the lessons are never boring."], P2_S7[1]],
  links: P2_LINKS,
});
// Topic vocabulary for each review. V(key, [[word, Vietnamese, synonyms ('' if none), example, lowerFrequency 0/1]])
// '*' (lowerFrequency = 1) marks words that are less common in everyday speech but natural and useful in IELTS.
// Examples are written like parts of real spoken answers; harder words get 2–3 sentences to show the context.

// ---------- Part 1 ----------
// Examples follow a Grade 11 student in a small town in northern Vietnam.
V('1:work-study', [
  ["extra classes", "lớp học thêm", "private tutoring*", "Like most students in my town, I go to extra classes after school – English on Mondays and Wednesdays and Maths on Fridays – so I rarely make it home before seven.", 0],
  ["favourite subject", "môn học yêu thích", "", "English is my favourite subject, mainly because it's the only one I can actually use outside the classroom, whether I'm watching YouTube or chatting to gamers from other countries.", 0],
  ["timetable", "thời khóa biểu", "schedule", "Our timetable is absolutely packed this year: five lessons every morning, and on some days a couple more in the afternoon, which leaves hardly any breathing space.", 0],
  ["workload", "khối lượng bài vở", "", "The workload in Grade 11 is considerably heavier than in Grade 10. With tests almost every week, I often find myself revising until eleven at night.", 0],
  ["get good marks", "đạt điểm cao", "get good grades", "My parents don't put me under too much pressure, but they do expect me to get good marks in the core subjects, especially Maths and Literature.", 0],
  ["elective subjects", "các môn học lựa chọn", "optional subjects", "When we chose our elective subjects in Grade 10, I went for Geography and History, since I've always been far stronger in those than in Chemistry.", 1],
  ["the graduation exam", "kỳ thi tốt nghiệp THPT", "the final exam", "We'll be sitting the graduation exam next year, so our teachers have already started giving us mock tests, and the whole class is getting rather nervous.", 0],
  ["career prospects", "triển vọng nghề nghiệp", "job prospects", "I'm considering IT at university because the career prospects are outstanding – practically every company is crying out for people with digital skills these days.", 0],
]);
V('1:hometown', [
  ["I'm from ...", "tôi đến từ ...", "I come from ...", "I'm from a small town in Phu Tho province in northern Vietnam, roughly two hours from Hanoi by coach, surrounded by rice fields and tea hills.", 0],
  ["be famous for", "nổi tiếng với", "be known for", "My province is famous for the Hung Kings Temple. Every spring, thousands of pilgrims pour in for the festival, and the roads through my town become completely gridlocked.", 0],
  ["peaceful", "yên bình", "quiet, calm", "Compared with the hustle and bustle of Hanoi, my town is remarkably peaceful – there's so little traffic that I can cycle everywhere without a second thought.", 0],
  ["the pace of life", "nhịp sống", "", "The pace of life in my town is pleasantly slow. In the evenings, families stroll around the lake, while the old men sit sipping green tea for hours on end.", 0],
  ["everyone knows everyone", "ai cũng biết nhau", "", "It's such a tiny town that everyone knows everyone, so if I do anything silly in the street, word reaches my mum before I've even got home!", 0],
  ["change a lot", "thay đổi nhiều", "change dramatically*", "My hometown has changed a lot over the past decade: the rice fields behind my house have given way to a brand-new road and rows of modern houses.", 0],
  ["job opportunities", "cơ hội việc làm", "job openings", "Since there are so few job opportunities for young people locally, most of my cousins have ended up working in Hanoi or in the nearby industrial zones.", 0],
  ["settle down", "ổn định cuộc sống", "", "For now I'm desperate to experience city life, but I can picture myself coming back to settle down here later on, so that I can be close to my parents.", 0],
]);
V('1:home', [
  ["a tube house", "nhà ống", "", "Like many families in my town, we live in a tube house – barely four metres wide but three storeys high – with my parents' shop taking up the ground floor.", 0],
  ["cosy", "ấm cúng", "snug*", "My bedroom may be tiny, but it's incredibly cosy: there are fairy lights above my desk and a soft blanket on the bed, so it's the ideal spot to unwind after school.", 0],
  ["spacious", "rộng rãi", "roomy", "My uncle's house in the village is far more spacious than ours, with a big yard where the kids play badminton while the adults sit around chatting over tea.", 1],
  ["share a room", "ở chung phòng", "", "I share a room with my younger brother, which is fine most of the time, apart from when he's glued to his games late at night while I'm trying to get some sleep.", 0],
  ["noisy", "ồn ào", "loud", "Because our house is right on the main road, it can get rather noisy – lorries rumble past at dawn, so I often wake up long before my alarm goes off.", 0],
  ["three generations", "ba thế hệ", "", "There are three generations in my house – my grandmother, my parents and us two kids – which is pretty typical in my town, and I love that there's always someone around.", 0],
  ["peace and quiet", "sự yên tĩnh", "", "With five of us plus a shop under one roof, my bedroom is the only place where I can get some peace and quiet to concentrate on my studies.", 0],
  ["neighbourhood", "khu phố", "area", "It's a really close-knit neighbourhood: people drop round with fruit from their gardens, and the kids play together in the alley every evening until it gets dark.", 0],
]);
V('1:daily-routine', [
  ["routine", "thói quen hằng ngày", "schedule", "My routine hardly changes from one weekday to the next – school in the morning, extra classes in the afternoon and homework in the evening – so there's very little time left over.", 0],
  ["get up", "thức dậy", "wake up", "I usually get up at half past five, since school starts at seven and I like to grab some sticky rice from the stall on the corner on my way.", 0],
  ["a morning person", "người hoạt động tốt buổi sáng", "an early bird", "My best friend is definitely a morning person – she's already revising vocabulary at five a.m., while I'm still dead to the world!", 0],
  ["a night owl", "cú đêm", "", "I'm a real night owl: my brain only seems to switch on after ten at night, which is a bit of a problem given how early school starts.", 0],
  ["hectic", "bận rộn, hối hả", "busy, chaotic", "Mornings in my house are always hectic – everyone's getting ready at once, my mum's opening up the shop, and my brother can never find his school bag.", 1],
  ["sleep in", "ngủ nướng", "lie in", "Since I'm up before six on weekdays, on Sundays I love to sleep in until about eight – it's the only morning I don't set an alarm.", 0],
  ["fit in", "sắp xếp thời gian cho", "make time for", "However busy my schedule gets, I try to fit in a quick game of badminton with my neighbours after dinner, even if it's only for twenty minutes.", 0],
  ["unwind", "thư giãn", "relax, wind down", "After a long day of lessons and extra classes, I tend to unwind by listening to music or chatting to my friends online before I tackle my homework.", 0],
]);
V('1:food', [
  ["a family meal", "bữa cơm gia đình", "", "Dinner is the only family meal of the day, as we all eat breakfast and lunch at different times, so it's when we finally sit down together and catch up.", 0],
  ["street snacks", "đồ ăn vặt đường phố", "street food", "The pavement outside my school gate is lined with street snacks – banh mi, fried nem chua, sweet soup – and my friends and I can rarely resist buying something on the way home.", 0],
  ["delicious", "ngon", "tasty", "My grandmother's crab noodle soup is absolutely delicious; she makes it every summer, when it's far too hot for anything heavy, and it's the perfect cure for the heat.", 0],
  ["spicy", "cay", "hot", "I'm a big fan of spicy food, especially Korean tteokbokki, and there's a tiny shop near my school that's always packed with students after class.", 0],
  ["eat out", "ăn ngoài", "go out to eat", "We rarely eat out, partly because there aren't many restaurants in my town, so going for hotpot is something we save for birthdays and special occasions.", 0],
  ["have a sweet tooth", "thích đồ ngọt", "", "I have a real sweet tooth – I can never say no to milk tea or sweet soup, even though I'm fully aware it's not doing my health any favours.", 0],
  ["can't stand", "không chịu được", "hate", "As a child, I couldn't stand bitter melon, so I used to hide it under my rice and hope my mum wouldn't notice – she always did, of course.", 0],
  ["a signature dish", "món tủ", "speciality", "My grandmother's signature dish is caramelised pork with eggs, which she always cooks for Tet, and my cousins practically fight over the last piece.", 0],
]);
V('1:music', [
  ["genre", "thể loại", "type of music", "Pop has always been my favourite genre, but lately I've got into rap as well, because a lot of Vietnamese rappers write remarkably clever and meaningful lyrics.", 0],
  ["catchy", "bắt tai", "", "Some K-pop songs are so catchy that they get stuck in my head all day, and I end up humming them in class until my friends beg me to stop.", 0],
  ["lyrics", "lời bài hát", "words", "I'm drawn to English songs with fairly simple lyrics, since I can follow the meaning and pick up natural expressions at the same time.", 0],
  ["sing along", "hát theo", "", "Whenever my favourite song comes on, I can't help singing along, even if I'm supposed to be concentrating on my Maths homework.", 0],
  ["karaoke", "hát karaoke", "", "Karaoke is hugely popular among students in my town – after every major exam, my class books a room and belts out songs for two or three hours straight.", 0],
  ["put me in a good mood", "khiến tôi vui", "cheer me up", "Upbeat songs never fail to put me in a good mood, so I play a few every morning to wake myself up before school.", 0],
  ["taste in music", "gu âm nhạc", "", "My taste in music couldn't be more different from my parents': they adore old bolero songs, whereas I'm into pop and rap, so we're always squabbling over what to play in the car.", 0],
  ["a bit rusty", "hơi lụt nghề", "out of practice", "I took keyboard lessons in primary school, but I'm a bit rusty now, as I haven't practised properly since Grade 6.", 0],
]);
V('1:reading', [
  ["comics / manga", "truyện tranh", "", "I grew up devouring comics like Doraemon and Detective Conan, and my friends and I used to swap them at break time until the covers were falling apart.", 0],
  ["textbook", "sách giáo khoa", "coursebook", "To be honest, most of what I read these days is my textbook; with so many subjects to keep on top of, there's very little time left for reading for pleasure.", 0],
  ["a bookworm", "mọt sách", "", "I was a real bookworm in primary school – I used to read under my blanket with a torch until my mum caught me and confiscated the book.", 0],
  ["a page-turner", "cuốn sách hấp dẫn khó rời mắt", "a gripping book*", "The last novel I read was a real page-turner: I picked it up on Saturday afternoon and literally couldn't put it down until well after midnight.", 0],
  ["borrow", "mượn", "", "Since our school library is rather small, I usually borrow books from my friends and lend them mine in return, so we've built up a little sharing system.", 0],
  ["folk tales", "truyện dân gian", "fairy tales", "When I was little, my grandmother told me countless Vietnamese folk tales, such as the legend of Son Tinh and Thuy Tinh, which explains why our region floods every year.", 0],
  ["attention span", "khả năng tập trung", "", "I suspect short videos have shortened my attention span – I struggle to read more than ten pages without reaching for my phone.", 0],
  ["easier on the eyes", "đỡ mỏi mắt hơn", "", "Paper books are much easier on the eyes; after half an hour of reading on my phone, my eyes feel strained and I start getting a headache.", 0],
]);
V('1:weather', [
  ["four seasons", "bốn mùa", "", "Unlike the south, the north of Vietnam has four seasons, so we need everything from light summer clothes to thick winter jackets in our wardrobes.", 0],
  ["humid", "ẩm ướt", "muggy*", "Summers in my town are oppressively hot and humid – by the time I've cycled to school, my shirt is soaked through, even at seven in the morning.", 0],
  ["drizzle", "mưa phùn", "light rain", "In late winter, a persistent drizzle can go on for days; it's not heavy rain, but everything feels cold and clammy, and the roads turn to mud.", 0],
  ["damp", "ẩm thấp", "wet", "In spring, the air is so damp that the walls and floor literally sweat and clothes take days to dry, which drives my mum up the wall.", 0],
  ["pouring with rain", "mưa như trút", "pouring down", "It was pouring with rain on my way home yesterday – my raincoat was practically useless, and the street by the market was completely under water.", 0],
  ["a heatwave", "đợt nắng nóng", "", "During a heatwave last June, temperatures soared to thirty-nine degrees, and with only ceiling fans in our classroom, it was almost impossible to concentrate.", 0],
  ["chilly", "se lạnh", "cold", "I love early winter mornings when it's slightly chilly, as that's the perfect excuse for a steaming bowl of pho before school.", 0],
  ["feel a bit down", "hơi buồn", "feel low", "The weather definitely affects my mood: after a whole week of grey, drizzly days, I tend to feel a bit down and can hardly drag myself out of bed.", 0],
]);
V('1:free-time', [
  ["hobby", "sở thích", "pastime*", "My main hobby is badminton – my neighbours and I string a net across the alley and play almost every evening after dinner.", 0],
  ["hang out", "đi chơi", "spend time (with)", "At weekends I usually hang out with my friends at a milk tea shop by the lake, where we chat for hours and occasionally even get some homework done.", 0],
  ["mobile games", "trò chơi trên điện thoại", "", "Lots of boys in my class play mobile games together in the evening, and then spend the whole of the next day at school analysing every move.", 0],
  ["take up", "bắt đầu (một sở thích)", "start", "I'm planning to take up swimming next summer, since a new pool has just opened in the city and I've come to realise it's a vital life skill.", 0],
  ["give it a go", "thử xem", "give it a try", "I've never tried drawing seriously, but my friend is incredibly talented and has offered to teach me, so I might well give it a go during the holidays.", 0],
  ["recharge my batteries", "nạp lại năng lượng", "", "I love spending time with friends, but after a gruelling week of tests, I need a quiet Sunday at home to recharge my batteries.", 0],
  ["keep me busy", "khiến tôi bận rộn", "", "School and extra classes keep me busy for most of the week, so I have far less free time now than I did in primary school.", 0],
  ["be into", "thích, mê", "be keen on", "I'm really into photography at the moment – I capture the rice fields and sunsets on my phone and share the best shots on Instagram.", 0],
]);
V('1:friends', [
  ["classmates", "bạn cùng lớp", "", "There are forty-two students in my class, and since we've been classmates since Grade 10, we know each other inside out by now.", 0],
  ["close friend", "bạn thân", "best friend", "I've got two close friends, Linh and Nam, who sit right next to me in class and go to the same extra classes, so we're practically inseparable.", 0],
  ["get on well with", "hòa hợp với", "get along with", "I get on well with most of my classmates, but I'm closest to the people in my study group, simply because we spend so much time together.", 0],
  ["have a lot in common", "có nhiều điểm chung", "", "Linh and I have a lot in common: we're into the same singers, we love the same food, and we're both aiming to study in Hanoi.", 0],
  ["keep in touch", "giữ liên lạc", "stay in touch", "A few friends from secondary school went on to other high schools, but we keep in touch through Messenger and always make a point of meeting up at Tet.", 0],
  ["lose touch with", "mất liên lạc với", "drift apart*", "Sadly, I've lost touch with a few friends from primary school – their families moved to the city, and we just gradually stopped messaging each other.", 0],
  ["meet up", "gặp gỡ", "get together", "We often meet up at a milk tea shop after our extra classes, even if it's only for half an hour before we have to head home for dinner.", 0],
  ["someone I can rely on", "người tôi có thể tin cậy", "someone I can count on", "To me, a true friend is someone I can rely on – when I was off sick last term, my best friend dropped her notes round every single day.", 0],
]);
V('1:sports', [
  ["play for fun", "chơi cho vui", "", "I never joined a proper club; I used to play for fun with the kids in my neighbourhood, usually on the school field once lessons had finished.", 0],
  ["keep fit", "giữ sức khỏe", "stay in shape", "I play badminton with my dad on Sunday mornings to keep fit, especially after spending the entire week hunched over my desk.", 0],
  ["support the national team", "ủng hộ đội tuyển quốc gia", "cheer for", "Like almost everyone in my town, I support the national team passionately, and I wouldn't dream of missing an important match.", 0],
  ["a big fan of", "người hâm mộ lớn của", "", "My brother is a big fan of Manchester United – he's even got a huge poster of the squad above his bed and knows every player's statistics.", 0],
  ["live on TV", "trực tiếp trên TV", "", "The final was shown live on TV, so the whole street crowded into a café to watch it on a big screen, cheering every time we got near the goal.", 0],
  ["highlights", "những pha nổi bật", "", "I rarely have time to sit through whole matches, so I usually catch the highlights on YouTube the following morning over breakfast.", 0],
  ["coverage", "việc đưa tin, phát sóng", "broadcasting", "Football gets an enormous amount of coverage on Vietnamese TV, while sports like athletics or swimming barely get a mention.", 1],
  ["go wild", "vỡ òa, phát cuồng", "", "Whenever Vietnam scores, people in my town go wild – they pour onto the streets on motorbikes, waving flags and honking their horns.", 0],
]);
V('1:phones', [
  ["screen time", "thời gian dùng màn hình", "", "My screen time comes to about four hours a day, mostly in the evening, and the weekly report my phone sends me always makes me feel slightly guilty.", 0],
  ["glued to my phone", "dán mắt vào điện thoại", "", "My brother is glued to his phone from the moment he walks through the door – my mum has to call him three times before he comes down for dinner.", 0],
  ["the class group", "nhóm lớp (trên Zalo)", "", "Our form teacher posts absolutely everything in the class group on Zalo – homework, test dates, school notices – so I can't afford to skip checking it in the evening.", 0],
  ["notifications", "thông báo", "alerts", "I switch off all my notifications while I'm studying; otherwise, I'd be checking my phone every five minutes and never get anything finished.", 0],
  ["look up", "tra cứu", "search for", "I mostly use my phone to look up new English words, which is far quicker than flicking through a paper dictionary, and I can hear the pronunciation too.", 0],
  ["addicted to", "nghiện", "hooked on", "A few of my classmates are so addicted to mobile games that they play until two in the morning and then nod off in the first lesson.", 0],
  ["not allowed to", "không được phép", "banned from", "We're not allowed to use phones in class – our teacher locks them in a box on her desk until break time, which actually helps us focus.", 0],
  ["a phone-free day", "một ngày không điện thoại", "a digital detox*", "Last summer my family tried a phone-free day at my grandparents' house; it was a struggle at first, but by evening we were playing cards and laughing together.", 1],
]);
V('1:gifts', [
  ["choose a gift", "chọn quà", "pick out a present", "I spent ages trying to choose a gift for my best friend, and in the end I went for a pair of earphones because hers had just broken.", 0],
  ["special occasions", "những dịp đặc biệt", "", "We only give presents on special occasions in my family, such as birthdays, Teachers' Day and Women's Day.", 0],
  ["handmade", "làm bằng tay, tự làm", "homemade", "My little sister made me a handmade bracelet out of coloured string, and I've worn it every day since.", 0],
  ["it's the thought that counts", "quan trọng là tấm lòng", "", "My present was only a cheap notebook, but my friend said it's the thought that counts and gave me a big hug.", 0],
  ["can't afford", "không đủ tiền mua", "", "I can't afford expensive presents with my pocket money, so I usually make something myself or buy something small.", 0],
  ["luxury gift", "món quà xa xỉ", "expensive present", "Some of my classmates give each other luxury gifts like designer perfume, which seems a bit much for high school students.", 1],
  ["wrap a present", "gói quà", "gift-wrap", "Whenever I have to wrap a present, it ends up looking messy, so I usually ask the shop assistant to do it for me.", 0],
  ["sentimental value", "giá trị tinh thần", "", "The old watch my grandfather gave me isn't worth much money, but it has huge sentimental value for me.", 1],
]);
V('1:shopping-p1', [
  ["pocket money", "tiền tiêu vặt", "allowance", "My parents give me a little pocket money every week, most of which goes on milk tea and snacks, although I try to put some aside for something bigger.", 0],
  ["lucky money", "tiền lì xì", "", "At Tet I receive lucky money from my relatives; the bulk of it goes straight into my savings, but I always keep a little back to treat myself.", 0],
  ["shop online", "mua sắm trực tuyến", "buy online", "I tend to shop online, since there are very few clothes shops in my town, and apps like Shopee offer a far wider range with delivery in just a few days.", 0],
  ["try on", "mặc thử", "", "When it comes to shoes, I'd much rather go to a shop and try on a few pairs, as the last ones I ordered online turned out to be a size too small.", 0],
  ["on sale", "đang giảm giá", "discounted, reduced", "Practically everything on the shopping apps is on sale on big promotion days like 11/11, so my friends and I hold off buying clothes until then.", 0],
  ["bargain", "mặc cả", "haggle*", "My mum is brilliant at bargaining at the market and always knocks the price down, whereas I'm far too shy to even try.", 0],
  ["on impulse", "một cách bốc đồng", "", "I'm guilty of buying things on impulse, especially cute pens and stickers, only to realise later that I've already got dozens of them at home.", 0],
  ["value for money", "đáng đồng tiền", "good value", "The local market offers excellent value for money – fresh fruit and vegetables cost considerably less there than in the supermarket.", 0],
]);

V('1:cellphones', [
  ["invent", "phát minh", "create", "The first handheld cell phone was invented by a team at Motorola; until then, you could only make calls from a phone connected to a wire or built into a car.", 0],
  ["handheld", "cầm tay", "portable", "Cooper's phone was the first truly handheld model, whereas earlier mobile phones had to be fitted into cars because they were far too bulky to carry.", 0],
  ["a prototype", "mẫu thử đầu tiên", "a first model", "The device Cooper used in 1973 was merely a prototype, and it took another decade before Motorola could put a commercial version on the market.", 1],
  ["a rival", "đối thủ", "a competitor", "Cooper made his very first call to Joel Engel, a rival at Bell Labs, since the two companies were racing to produce the first cell phone.", 0],
  ["battery life", "thời lượng pin", "", "The earliest phones had dreadful battery life: you could talk for only about thirty minutes before having to recharge them for ten hours.", 0],
  ["a reward", "phần thưởng", "a prize", "My parents bought me a new phone as a reward for passing the Grade 10 entrance exam, which is why it means so much more to me than just a gadget.", 0],
  ["screen time", "thời gian dùng màn hình", "", "My screen time adds up to about four hours a day, yet only one of those hours is spent studying; the rest disappears into music and short videos.", 0],
  ["cut down on", "cắt giảm", "reduce", "I'm trying to cut down on my screen time before bed, because the blue light makes it much harder for me to fall asleep.", 0],
]);

// ---------- Part 2 ----------
V('2:people', [
  ["look up to", "kính trọng, ngưỡng mộ", "admire, respect", "I've always looked up to my grandfather; he taught for forty years, and even now his former students turn up at Tet to thank him.", 0],
  ["have a big influence on", "ảnh hưởng lớn đến", "", "My Literature teacher in Grade 10 had a big influence on me – before her class I dreaded writing essays, but she made it so engaging that I now actually look forward to it.", 0],
  ["role model", "tấm gương", "", "My aunt has been a wonderful role model for me: despite growing up in a poor village, she worked tirelessly and eventually became a doctor.", 0],
  ["down-to-earth", "giản dị, gần gũi", "humble, modest", "Despite his fame, he's remarkably down-to-earth – in interviews he talks about his family and never flaunts his wealth.", 0],
  ["hard-working", "chăm chỉ", "diligent*", "My father is the most hard-working person I know; he's up at five every morning to open the shop and never once complains, however exhausted he is.", 0],
  ["patient", "kiên nhẫn", "", "What sticks in my mind is how patient she was – she would explain the same point five times over until every single student had grasped it.", 0],
  ["supportive", "luôn ủng hộ, hỗ trợ", "encouraging", "My parents have always been incredibly supportive; when I did badly in my first mock IELTS test, they encouraged me to try again rather than give up.", 0],
  ["believe in myself", "tin vào bản thân", "have confidence in myself", "The most valuable thing he taught me was to believe in myself, because before that I was far too shy to speak up in front of the class.", 0],
]);
V('2:places', [
  ["breathtaking", "đẹp ngoạn mục", "stunning, spectacular", "We reached the summit just before sunrise, and the view over the misty valley was absolutely breathtaking – a sight I'll never forget.", 0],
  ["crowded", "đông đúc", "packed", "The old quarter is charming, but it gets unbearably crowded at weekends, so I'd recommend going early on a weekday morning instead.", 0],
  ["peaceful", "yên bình", "calm, quiet", "It's a peaceful spot where I can sit by the lake with a book and forget about my worries for a while.", 0],
  ["bustling", "nhộn nhịp", "busy, lively", "From six o'clock, the night market is bustling with life: music blares, the smell of grilled food fills the air, and people haggle at every stall.", 0],
  ["a hidden gem", "viên ngọc ẩn (nơi tuyệt đẹp ít người biết)", "", "The café I'd like to describe is a hidden gem – tucked away at the end of a tiny alley, it's easy to walk straight past without noticing it.", 0],
  ["off the beaten track", "ít người biết đến, xa khu du lịch", "", "I'm drawn to places a bit off the beaten track; last year we stayed in a small fishing village with no hotels at all, and it felt wonderfully authentic.", 1],
  ["scenery", "phong cảnh", "landscape, view", "The scenery in Ha Giang is spectacular, with terraced rice fields clinging to the mountainsides and roads winding through the valleys.", 0],
  ["clear my head", "làm đầu óc thoải mái", "", "Whenever exam stress gets on top of me, I go there to clear my head, and after an hour by the river I invariably feel much calmer.", 0],
]);
V('2:objects', [
  ["sentimental value", "giá trị tinh thần", "", "The watch itself isn't worth much, but it holds great sentimental value, as it belonged to my grandfather and he gave it to me shortly before he passed away.", 0],
  ["brand new", "mới tinh", "", "I've had this bike for two years, but because I take such good care of it, it still looks almost brand new.", 0],
  ["second-hand", "đồ cũ", "used", "I bought a second-hand laptop from my cousin; it cost a fraction of the price of a new one and still runs perfectly smoothly.", 0],
  ["handy", "tiện lợi", "useful, practical", "Being so compact and light, it's really handy for travelling – I can slip it into my backpack and use it pretty much anywhere.", 0],
  ["remind me of", "gợi tôi nhớ đến", "", "This bracelet will always remind me of my grandmother; every time I glance at it, I picture her warm smile and hear her stories.", 0],
  ["can't live without", "không thể sống thiếu", "", "I genuinely can't live without my laptop, since I rely on it for assignments, online lessons and even video calls with my cousins.", 0],
  ["a gift", "món quà", "a present", "It was a gift from my best friend for my sixteenth birthday, and she'd tucked a handwritten note inside the box, which made it even more special.", 0],
  ["worth every penny", "đáng từng đồng", "", "The headphones were fairly pricey, but they've been worth every penny – I use them every day, and the sound quality is superb.", 0],
]);
V('2:experiences', [
  ["at first", "lúc đầu", "initially*", "At first, I was a nervous wreck, because I'd never spoken in front of so many people, but after a couple of minutes I began to relax.", 0],
  ["suddenly", "đột nhiên", "all of a sudden", "We were strolling back to the guesthouse when suddenly the heavens opened, and we had to dash into a tiny café to shelter from the rain.", 0],
  ["in the end", "cuối cùng", "eventually, finally", "We got lost twice and the coach broke down, but in the end everything worked out, and we arrived with minutes to spare.", 0],
  ["it turned out that", "hóa ra là", "", "I assumed the old woman was waiting for a bus, but it turned out that she was lost – she'd come from the countryside and couldn't find her granddaughter's house.", 0],
  ["a sense of achievement", "cảm giác thành tựu", "", "When I finally crossed the finish line, I felt a tremendous sense of achievement, since six months earlier I couldn't even run five kilometres.", 0],
  ["out of my comfort zone", "ra khỏi vùng an toàn", "", "Joining the debate club took me out of my comfort zone; being naturally shy, I found arguing in front of an audience terrifying, but it did wonders for my confidence.", 0],
  ["memorable", "đáng nhớ", "unforgettable", "It was one of the most memorable days of my life, largely because my whole family was together for the first time in years.", 0],
  ["learn the hard way", "học được bài học qua trải nghiệm khó khăn", "", "I learned the hard way to check the forecast before a trip: we went hiking without raincoats, got drenched, and I was laid up with a cold for a week.", 0],
]);
V('2:activities', [
  ["take up", "bắt đầu (một hoạt động)", "start", "I took up badminton two years ago because my friends played every weekend, and these days I'm on the court three times a week.", 0],
  ["get the hang of it", "quen tay, nắm được cách làm", "", "Swimming was a real struggle at first – I kept swallowing water – but after about a month I finally got the hang of it.", 0],
  ["keep fit", "giữ dáng, khỏe mạnh", "stay in shape", "I go swimming twice a week to keep fit, and since I started, I've had far more energy and I sleep much more soundly.", 0],
  ["relieve stress", "giảm căng thẳng", "unwind", "Running really helps me relieve stress; whenever I'm anxious about exams, a thirty-minute jog clears my mind like nothing else.", 0],
  ["make progress", "tiến bộ", "improve", "I've made a lot of progress since last year: I used to manage only simple tunes, whereas now I can tackle fairly demanding pieces.", 0],
  ["challenging", "đầy thử thách", "difficult, demanding", "Rock climbing is challenging, both physically and mentally, but that's precisely what makes it so addictive.", 0],
  ["keep me motivated", "giữ động lực cho tôi", "", "Training on my own was dull, so I joined a running group, and having friends to train with really keeps me motivated, even on miserable rainy days.", 0],
  ["a steep learning curve", "giai đoạn học khó khăn ban đầu", "", "Coding has a steep learning curve – for the first few weeks I understood next to nothing, but once the basics clicked, it became far easier and genuinely enjoyable.", 1],
]);
V('2:media', [
  ["the plot", "cốt truyện", "the storyline", "The plot is fairly straightforward – a young girl moves to a new city and struggles to fit in – but the way the story unfolds is incredibly moving.", 0],
  ["it's set in", "lấy bối cảnh ở", "it takes place in", "The film is set in Hanoi in the 1990s, so it offers a fascinating glimpse of the city before the skyscrapers sprang up.", 0],
  ["the main character", "nhân vật chính", "the protagonist*", "The main character is a young teacher who takes a job in a remote mountain village and gradually transforms her students' lives.", 0],
  ["moving", "cảm động", "touching", "The ending was so moving that practically everyone in the cinema was in tears, me included.", 0],
  ["hilarious", "cực kỳ buồn cười", "very funny", "Some scenes are absolutely hilarious – my brother and I were laughing so hard that we had to pause the film to catch our breath.", 0],
  ["user-friendly", "dễ sử dụng", "easy to use", "What I appreciate most about the app is that it's extremely user-friendly; even my grandmother figured it out within a few minutes.", 0],
  ["highly recommend", "rất muốn giới thiệu", "", "I'd highly recommend it to anyone learning English, because the lessons are short, entertaining and completely free of charge.", 0],
  ["it really stuck with me", "nó đọng lại trong tôi", "", "I watched it years ago, but its message really stuck with me: success means very little if you have no one to share it with.", 0],
]);
V('2:education', [
  ["my favourite subject", "môn học yêu thích của tôi", "the subject I like best", "My favourite subject is English, because the lessons are never boring and I can use it every day.", 0],
  ["full of energy", "tràn đầy năng lượng", "energetic", "Our teacher is young and full of energy, so nobody falls asleep in her class.", 0],
  ["make mistakes", "mắc lỗi", "get things wrong", "She always tells us it's OK to make mistakes, because that's how we learn.", 0],
  ["work in pairs", "làm việc theo cặp", "work with a partner", "We often work in pairs to practise conversations before we speak in front of the class.", 0],
  ["give a presentation", "thuyết trình", "present", "Last month I had to give a presentation about Tet, and I was really nervous at first.", 0],
  ["take notes", "ghi chép", "write notes", "In most lessons we just listen and take notes, so this lesson felt really different.", 0],
  ["first aid", "sơ cứu", "", "We learned basic first aid from a nurse, and it was useful when my brother cut his knee.", 0],
  ["a school trip", "chuyến đi của trường", "a class trip", "We went on a school trip to a museum in Hanoi, and we sang songs on the coach all the way.", 0],
  ["job opportunities", "cơ hội việc làm", "career options", "Business English can give you good job opportunities, because more foreign companies are coming to Vietnam.", 0],
  ["broaden my horizons", "mở rộng tầm nhìn", "open my mind*", "The trip really broadened my horizons – I learned about ethnic groups I had never heard of.", 1],
]);

// ---------- Part 3 ----------
V('3:art', [
  ["express feelings", "bày tỏ cảm xúc", "express emotions", "Art gives people a way to express feelings that they might struggle to put into words, which is why painting is often used as a form of therapy.", 0],
  ["creative", "sáng tạo", "imaginative", "Art lessons encourage students to become more creative, a quality that's valuable in almost any career, not just for future artists.", 0],
  ["creativity", "sự sáng tạo", "imagination", "Schools ought to nurture creativity rather than focusing solely on exam preparation, since employers increasingly value people who can think outside the box.", 0],
  ["exhibition", "triển lãm", "show", "Last month I went to a photography exhibition about life in the Mekong Delta, and it gave me a whole new appreciation of how hard farmers work there.", 0],
  ["gallery", "phòng trưng bày", "", "The new gallery in the city centre is free on Sundays, so it's always packed with students and young families looking for something cultural to do.", 0],
  ["talented", "có tài", "gifted", "Some people are naturally talented at drawing, but I'm convinced most people can become fairly skilled with enough practice and good guidance.", 0],
  ["traditional art", "nghệ thuật truyền thống", "folk art", "Water puppetry is a celebrated form of traditional art in Vietnam, yet sadly fewer and fewer young people are willing to train as puppeteers.", 0],
  ["cultural heritage", "di sản văn hóa", "", "Museums play a crucial role in safeguarding our cultural heritage; without them, countless historical objects would have been lost or sold abroad.", 0],
  ["open to interpretation", "có nhiều cách hiểu", "", "A great deal of modern art is open to interpretation, so two people can stand in front of the same painting and come away with completely different impressions.", 0],
  ["appreciate", "trân trọng, cảm thụ", "value, enjoy", "You don't have to be an expert to appreciate art – sometimes you're simply drawn to the colours or the mood a picture creates.", 0],
  ["thought-provoking", "gợi suy nghĩ", "", "Some street art is surprisingly thought-provoking; I once came across a mural about plastic pollution that made me rethink how much plastic I use.", 1],
  ["aesthetic", "(thuộc) thẩm mỹ", "artistic", "Beyond its aesthetic value, art serves as a historical record, showing us how people dressed, worked and lived centuries ago.", 1],
]);
V('3:education', [
  ["get a degree", "lấy bằng đại học", "graduate", "Many young people are desperate to get a degree, believing it's the only route to a well-paid job, although that's not always the case nowadays.", 0],
  ["study abroad", "du học", "study overseas", "A growing number of Vietnamese students choose to study abroad, mainly to improve their English and gain an internationally recognised qualification.", 0],
  ["practical skills", "kỹ năng thực tế", "hands-on skills", "I'd argue that schools should place more emphasis on practical skills, such as managing money or communicating effectively, which we all need in adult life.", 0],
  ["exam pressure", "áp lực thi cử", "academic pressure", "Exam pressure can take a heavy toll on students; in my country, many teenagers revise until midnight and attend extra classes seven days a week.", 0],
  ["learn by heart", "học thuộc lòng", "memorise", "At primary school we had to learn long poems by heart, but I've forgotten most of them, which makes me question how effective that approach really is.", 0],
  ["rote learning", "học vẹt", "", "The trouble with rote learning is that students can recite information perfectly but struggle to apply it – they can repeat a formula without understanding it.", 1],
  ["critical thinking", "tư duy phản biện", "", "Universities should put more focus on critical thinking, so that students learn to question sources and evaluate information rather than simply accept it.", 0],
  ["vocational training", "đào tạo nghề", "job training", "Not everyone needs to go to university – vocational training in fields like cooking, IT or mechanics can lead to secure, well-paid careers.", 1],
  ["online learning", "học trực tuyến", "e-learning", "Online learning became widespread during the pandemic, and many people have stuck with it because it's so flexible and affordable.", 0],
  ["face-to-face classes", "lớp học trực tiếp", "in-person classes", "Personally, I learn better in face-to-face classes, since I can ask questions straight away and bounce ideas off my classmates.", 0],
  ["well-rounded", "toàn diện", "balanced", "I believe sport and music are essential parts of a well-rounded education, as they foster teamwork and creativity in ways that textbooks can't.", 0],
  ["lifelong learning", "học tập suốt đời", "", "In such a fast-changing job market, lifelong learning is essential – my father is fifty, yet he's just taken an online course in digital marketing for his shop.", 0],
]);
V('3:technology', [
  ["screen time", "thời gian dùng màn hình", "", "Parents should limit their children's screen time, particularly before bed, since the blue light from devices can seriously disrupt sleep.", 0],
  ["social media", "mạng xã hội", "", "Young people spend hours on social media every day, mostly watching short videos, which leaves less time for reading, exercise and face-to-face conversation.", 0],
  ["convenient", "tiện lợi", "handy", "Online banking is incredibly convenient – I can pay bills or transfer money to my parents in seconds without queuing at a bank.", 0],
  ["addicted to", "nghiện", "hooked on", "Some teenagers become so addicted to online games that their grades plummet and they gradually withdraw from their friends and family.", 0],
  ["rely on", "phụ thuộc vào", "depend on", "We rely on our phones for almost everything – maps, payments, news – so we feel completely lost the moment the battery runs out.", 0],
  ["replace", "thay thế", "take over from", "Robots may well replace some factory workers in the future, but jobs that demand creativity or empathy will be far harder to automate.", 0],
  ["automation", "tự động hóa", "", "Automation is already transforming many industries; in some factories, a single technician now oversees machines that used to require twenty workers.", 0],
  ["artificial intelligence (AI)", "trí tuệ nhân tạo", "", "Artificial intelligence (AI) can already draft emails, translate documents and help doctors interpret X-rays, so I expect it to reshape most professions within a decade.", 0],
  ["fake news", "tin giả", "misinformation*", "Fake news spreads like wildfire online, largely because people share shocking stories without bothering to check whether they're true.", 0],
  ["the digital divide", "khoảng cách số", "", "The digital divide remains a serious issue: while most students in big cities have their own laptops, many in remote areas have to share a single phone with their family.", 1],
  ["a double-edged sword", "con dao hai lưỡi", "", "Social media is a double-edged sword – it helps us stay connected and learn new things, but it can also be addictive and damage our self-esteem.", 0],
  ["tech-savvy", "thành thạo công nghệ", "good with technology", "Young people are generally far more tech-savvy than their parents; I'm always the one called upon to fix the Wi-Fi or set up new apps at home.", 0],
]);
V('3:environment', [
  ["pollution", "ô nhiễm", "", "Air pollution is a serious problem in Hanoi, particularly in winter, when a thick layer of smog can hang over the city for days on end.", 0],
  ["climate change", "biến đổi khí hậu", "global warming", "Climate change is already affecting Vietnam: floods are becoming more severe and more frequent, while rising sea levels threaten farmland in the Mekong Delta.", 0],
  ["recycle", "tái chế", "", "We're encouraged to recycle paper, glass and plastic, but in many towns there simply aren't enough recycling facilities to make it practical.", 0],
  ["plastic waste", "rác thải nhựa", "plastic pollution", "A huge amount of plastic waste ends up in rivers and eventually the sea, where it harms fish and other marine life.", 0],
  ["single-use plastic", "nhựa dùng một lần", "disposable plastic", "Many cafés have abandoned single-use plastic straws in favour of bamboo or paper ones, which is a small but encouraging step.", 0],
  ["public transport", "giao thông công cộng", "", "Better public transport would ease both congestion and pollution, but only if the services are cheap, frequent and reliable enough to tempt people off their motorbikes.", 0],
  ["renewable energy", "năng lượng tái tạo", "clean energy", "Vietnam has been investing heavily in renewable energy, particularly solar and wind power, which should gradually reduce our dependence on coal.", 0],
  ["carbon footprint", "lượng khí thải carbon", "", "Flying is one of the quickest ways to increase your carbon footprint, so taking the train for shorter journeys would make a real difference.", 0],
  ["waste management", "quản lý chất thải", "", "In my view, poor waste management is at the root of plastic pollution – if rubbish isn't collected and sorted properly, it inevitably ends up in nature.", 1],
  ["environmentally friendly", "thân thiện với môi trường", "eco-friendly, green", "Cloth bags are far more environmentally friendly than plastic ones, and they're sturdier too, so they can be reused hundreds of times.", 0],
  ["cut down on", "cắt giảm", "reduce", "Individuals can cut down on plastic by carrying their own bottles and bags, but governments need to introduce stricter rules for manufacturers as well.", 0],
  ["sustainable", "bền vững", "", "Farmers are gradually switching to more sustainable methods; some rice farmers, for instance, now use far fewer chemicals and still achieve decent harvests.", 1],
]);
V('3:work', [
  ["a well-paid job", "công việc lương cao", "a high-paying job", "Naturally, everyone wants a well-paid job, but young people today also attach great importance to flexibility and a pleasant working environment.", 0],
  ["salary", "lương", "pay, income", "Salary isn't everything – if you dread going to work every morning, even a generous salary won't make you happy in the long run.", 0],
  ["work long hours", "làm việc nhiều giờ", "", "Doctors and nurses often work long hours, sometimes twelve-hour shifts back to back, which is utterly exhausting and can affect patient care.", 0],
  ["get promoted", "được thăng chức", "", "My cousin put in a tremendous amount of effort and got promoted to team leader after just two years, which is quite unusual in her company.", 0],
  ["work from home", "làm việc tại nhà", "work remotely", "My uncle works from home three days a week, saving himself two hours of commuting each day and giving him more time with his kids.", 0],
  ["colleagues", "đồng nghiệp", "co-workers", "Supportive colleagues make work far more enjoyable – I'd happily earn a little less if it meant working with people I genuinely got on with.", 0],
  ["job satisfaction", "sự hài lòng trong công việc", "", "For me, job satisfaction outweighs salary; I'd rather do something meaningful, like teaching, than earn a fortune in a job I find pointless.", 0],
  ["work-life balance", "cân bằng công việc – cuộc sống", "", "More and more companies now offer flexible hours to help employees maintain a healthy work-life balance, especially those with young children.", 0],
  ["career prospects", "triển vọng nghề nghiệp", "job prospects", "IT offers outstanding career prospects, which explains why so many students are choosing it as their major at university.", 0],
  ["burnout", "kiệt sức vì công việc", "exhaustion", "Working long hours without proper breaks can easily lead to burnout; a friend of my cousin's worked twelve-hour days for months and ended up having to quit.", 0],
  ["job security", "sự ổn định công việc", "", "Many Vietnamese parents want their children to work for the government because such jobs offer excellent job security, even if the pay is modest.", 0],
  ["retrain", "đào tạo lại", "reskill*", "As AI becomes more widespread, many workers will have to retrain – office staff whose tasks are automated, for instance, might move into data analysis.", 0],
]);
V('3:health', [
  ["a balanced diet", "chế độ ăn cân bằng", "a healthy diet", "A balanced diet should include plenty of vegetables, a moderate amount of protein and as little sugar and salt as possible.", 0],
  ["junk food", "đồ ăn không lành mạnh", "fast food", "Junk food is cheap and convenient, which is precisely why so many busy students live on it, but it does real damage to your health over time.", 0],
  ["processed food", "thực phẩm chế biến sẵn", "", "Processed food such as instant noodles and sausages tends to contain excessive salt and additives, so it's best eaten only occasionally.", 0],
  ["stay fit", "giữ dáng, khỏe mạnh", "keep fit, stay in shape", "I go jogging three times a week to stay fit, and as a bonus it helps me sleep far more soundly.", 0],
  ["get enough sleep", "ngủ đủ giấc", "", "Students often fail to get enough sleep before exams, which is counterproductive, because a tired brain struggles to retain information.", 0],
  ["stressed", "căng thẳng", "stressed out, under pressure", "Many office workers feel constantly stressed because of tight deadlines and long working hours, and it often affects their health.", 0],
  ["mental health", "sức khỏe tinh thần", "well-being", "People are finally beginning to talk openly about mental health, which is a positive development, since it encourages those who are struggling to seek help.", 0],
  ["a sedentary lifestyle", "lối sống ít vận động", "an inactive lifestyle", "Office work often leads to a sedentary lifestyle: people sit at a desk for eight hours, then spend the evening slumped in front of a screen.", 1],
  ["healthcare", "chăm sóc sức khỏe", "medical care", "I firmly believe basic healthcare should be affordable for everyone, not just for those who can pay for private clinics.", 0],
  ["prevention is better than cure", "phòng bệnh hơn chữa bệnh", "", "Prevention is better than cure, so I think the government should invest more in free check-ups and vaccinations rather than only treating illnesses.", 0],
  ["take a toll on", "gây tổn hại cho", "harm", "Long-term stress can take a toll on your health; my uncle worked under immense pressure for years and eventually developed serious heart problems.", 1],
  ["check-up", "khám sức khỏe định kỳ", "", "I have a check-up once a year even when I feel perfectly healthy, just to make sure any problems are spotted early.", 0],
]);
V('3:family', [
  ["bring up", "nuôi dạy", "raise", "Both my parents worked full-time, so my grandparents helped bring me up, which is why I'm so close to them today.", 0],
  ["get on well with", "hòa hợp với", "get along with", "I get on well with my parents largely because they listen to my opinions, even when they don't necessarily agree with them.", 0],
  ["close-knit", "gắn bó", "close", "I come from a close-knit family – we have dinner together every evening and talk through any problems openly.", 0],
  ["look after", "chăm sóc", "take care of", "In Vietnam, adult children are expected to look after their parents in old age, and it's regarded as a moral duty rather than a choice.", 0],
  ["spend quality time", "dành thời gian chất lượng", "", "With parents busier than ever, it's vital to spend quality time with their children, even if it's just an hour without phones in the evening.", 0],
  ["extended family", "đại gia đình", "", "In Vietnam, the extended family still plays a central role in people's lives; at Tet, I catch up with dozens of aunts, uncles and cousins.", 0],
  ["the generation gap", "khoảng cách thế hệ", "", "Technology has widened the generation gap, since my grandparents struggle to understand why young people spend so much of their lives online.", 0],
  ["an ageing population", "dân số già hóa", "", "Like many countries, Vietnam is facing an ageing population, so with fewer young workers, supporting the elderly will become an increasingly heavy burden.", 0],
  ["the elderly", "người cao tuổi", "older people", "The elderly need more support as they grow older, both from their families and from the community, particularly those who live alone.", 0],
  ["pass down", "truyền lại", "hand down", "Grandparents pass down family traditions, such as recipes and folk stories, which helps young people understand where they come from.", 0],
  ["childcare", "việc chăm sóc trẻ", "", "Childcare is extremely expensive in big cities, so many young couples depend on their own parents to look after the children while they work.", 0],
  ["sibling", "anh chị em ruột", "brother or sister", "I have two siblings, an older sister and a younger brother, and growing up with them taught me to share, compromise and stand up for myself.", 1],
]);
V('3:travel', [
  ["tourist attraction", "điểm thu hút du khách", "sight", "Ha Long Bay is one of Vietnam's best-known tourist attractions, and it draws huge crowds all year round, whatever the weather.", 0],
  ["go sightseeing", "đi tham quan", "", "On our first day, we went sightseeing in the old town, visiting three temples and a museum before collapsing in a café, exhausted but happy.", 0],
  ["local culture", "văn hóa địa phương", "local customs", "Tourists should learn a little about the local culture before they travel – for example, how to dress appropriately when visiting temples.", 0],
  ["broaden your horizons", "mở mang tầm nhìn", "open your mind", "Travelling abroad really broadens your horizons; seeing how people live in other countries makes you question your own assumptions.", 0],
  ["boost the economy", "thúc đẩy nền kinh tế", "", "Tourism can significantly boost the economy of a region – in Hoi An, for instance, thousands of families depend on visitors for their livelihood.", 0],
  ["create jobs", "tạo việc làm", "", "Tourism creates jobs not only in hotels and restaurants but also for drivers, tour guides and craftspeople who sell handmade souvenirs.", 0],
  ["overcrowded", "quá đông đúc", "packed", "Some beaches are so overcrowded in summer that you can barely find a spare patch of sand to sit on.", 0],
  ["overtourism", "du lịch quá tải", "", "Overtourism is becoming a pressing problem in some famous destinations, where the sheer number of visitors damages the environment and drives up living costs.", 1],
  ["eco-tourism", "du lịch sinh thái", "sustainable tourism", "Eco-tourism is catching on in the Mekong Delta, where visitors stay with local families, learn about farming and help protect the natural surroundings.", 1],
  ["off the beaten track", "ít người biết đến", "", "I prefer places off the beaten track, because they're cheaper and quieter, and you get a far more genuine sense of how local people live.", 1],
  ["souvenir", "quà lưu niệm", "", "I always pick up a small souvenir for my family, usually some local snacks or a handmade item, rather than mass-produced trinkets.", 0],
  ["accommodation", "chỗ ở", "a place to stay", "Accommodation can be remarkably cheap if you stay in a homestay, and it's a wonderful way to get to know local families.", 0],
]);
V('3:media', [
  ["the news", "tin tức", "", "I usually skim the news on my phone over breakfast, mostly on news apps rather than social media, which I find less reliable.", 0],
  ["fake news", "tin giả", "misinformation*", "Fake news spreads rapidly on social media because people tend to share sensational stories before checking whether they're accurate.", 0],
  ["headline", "tiêu đề", "", "Many people only skim the headline and never read the full article, so they often end up with a distorted picture of what actually happened.", 0],
  ["reliable", "đáng tin cậy", "trustworthy", "In general, newspapers are more reliable than social media, since professional journalists are expected to verify their facts before publishing.", 0],
  ["biased", "thiên vị", "one-sided", "Some news channels are noticeably biased, so it's wise to compare several sources before forming an opinion on a controversial issue.", 0],
  ["check the source", "kiểm tra nguồn tin", "fact-check", "Before you share anything online, you should always check the source – if it doesn't come from a reputable website, it may well be untrue.", 0],
  ["advert / advertisement", "quảng cáo", "ad, commercial", "There are far too many adverts on TV these days; sometimes a one-hour programme contains fifteen minutes of advertisement breaks.", 0],
  ["influencer", "người có ảnh hưởng trên mạng", "content creator", "Influencers frequently promote beauty products, and many young people buy them simply because their favourite influencer recommended them.", 0],
  ["sponsored", "được tài trợ", "paid", "Many viewers don't realise that a post is sponsored, so they assume the influencer genuinely loves the product rather than being paid to promote it.", 0],
  ["clickbait", "tiêu đề câu view", "", "Clickbait headlines like 'You won't believe what happened next' are deliberately designed to lure people into clicking, even when the story is trivial.", 0],
  ["misleading", "gây hiểu lầm", "", "Some adverts are deliberately misleading – a drink might be labelled 'healthy' even though it's packed with sugar.", 0],
  ["media literacy", "khả năng hiểu và đánh giá thông tin", "", "I think schools should teach media literacy, so that students learn to check facts, spot bias and recognise fake news for themselves.", 1],
]);
V('3:shopping', [
  ["shop online", "mua sắm trực tuyến", "buy online", "More people shop online than ever before, mainly because it's so convenient and the apps are constantly offering discounts and free delivery.", 0],
  ["on sale", "đang giảm giá", "discounted", "Lots of people hold off until the big sales days to buy electronics, when items are on sale for up to half price.", 0],
  ["a bargain", "món hời", "a good deal", "I picked up a real bargain at the market last week – a leather bag for half what it would cost in a shopping mall.", 0],
  ["brand", "thương hiệu", "label", "Some teenagers will only wear a famous brand because they're anxious to fit in with their friends and avoid being teased.", 0],
  ["second-hand", "đồ cũ", "used", "Buying second-hand clothes is catching on among young people – it's cheaper, more sustainable and a great way to find unique pieces.", 0],
  ["impulse buying", "mua sắm bốc đồng", "", "Flash sales and countdown timers are designed to encourage impulse buying: people panic and snap up things they don't actually need.", 0],
  ["value for money", "đáng đồng tiền", "good value", "Local markets often offer better value for money than supermarkets, and the produce tends to be fresher because it comes straight from nearby farms.", 0],
  ["fast fashion", "thời trang nhanh", "", "Fast fashion generates enormous amounts of waste, as clothes are so cheap that people wear them a few times and then throw them away.", 0],
  ["a status symbol", "biểu tượng địa vị", "", "For some people, an expensive phone or a designer bag is a status symbol, bought mainly to impress others rather than for its practical value.", 0],
  ["retail therapy", "mua sắm để giải tỏa tâm trạng", "", "Some people turn to retail therapy when they're feeling low, but the happiness they get from buying something new rarely lasts more than a day.", 1],
  ["consumerism", "chủ nghĩa tiêu dùng", "", "Consumerism is spreading rapidly in Vietnam's big cities, with advertising constantly persuading us that we need the latest phone or the newest trainers.", 1],
  ["waste money", "lãng phí tiền", "throw money away", "I try not to waste money on things I don't really need, so I wait twenty-four hours before buying anything that isn't essential.", 0],
]);
V('3:cities', [
  ["traffic jam", "tắc đường", "congestion*", "Every traffic jam in Ho Chi Minh City seems worse than the last, and during rush hour a ten-kilometre journey can easily take over an hour.", 0],
  ["the countryside", "nông thôn", "rural areas", "Life in the countryside is quieter and far cheaper, but there are fewer job opportunities and decent hospitals are often a long way away.", 0],
  ["urban", "(thuộc) đô thị", "city", "Urban areas are expanding at a remarkable rate, as millions of people leave their villages in search of work and better education.", 0],
  ["the cost of living", "chi phí sinh hoạt", "living costs", "The cost of living in Hanoi has risen sharply in recent years, with rent, food and transport all eating up a much bigger share of people's wages.", 0],
  ["rent", "tiền thuê nhà", "", "Rent in the city centre is so high that many young workers share a cramped flat or live far out in the suburbs and endure a long commute.", 0],
  ["affordable housing", "nhà ở giá phù hợp", "cheap housing", "Young people desperately need more affordable housing; at present, an ordinary worker would have to save for decades to buy even a small apartment.", 0],
  ["commute", "đi làm hằng ngày (quãng đường)", "journey to work", "My cousin's commute takes an hour each way, so she listens to podcasts on the bus to make the most of the time.", 0],
  ["green space", "không gian xanh", "parks", "Children need more green space to play, because in many neighbourhoods the only place to run around is a narrow alley full of motorbikes.", 0],
  ["crowded", "đông đúc", "packed", "Big cities are undeniably noisy and crowded, but they're also vibrant, exciting places full of opportunities.", 0],
  ["infrastructure", "cơ sở hạ tầng", "", "The city's infrastructure has failed to keep pace with its growth, as roads, schools and hospitals were designed for far fewer people.", 0],
  ["urbanisation", "đô thị hóa", "", "Rapid urbanisation brings both opportunities and problems: people find better-paid jobs, but cities struggle with traffic, pollution and housing shortages.", 1],
  ["densely populated", "đông dân", "", "Ho Chi Minh City is extremely densely populated, with tens of thousands of people squeezed into a single square kilometre in some districts.", 1],
]);
V('3:sport', [
  ["keep fit", "giữ dáng, khỏe mạnh", "stay in shape", "I play badminton twice a week to keep fit, and it doubles as a great way to catch up with my friends.", 0],
  ["work out", "tập luyện", "exercise, train", "My cousin likes to work out at the gym three times a week, usually first thing in the morning before her lectures.", 0],
  ["team spirit", "tinh thần đồng đội", "teamwork", "Football instils team spirit in children, as they quickly learn that you can't win alone, however talented you are.", 0],
  ["support a team", "cổ vũ một đội", "be a fan of", "It's natural to support a team from your own region – whenever our provincial side plays, my whole family gathers round the TV.", 0],
  ["professional athlete", "vận động viên chuyên nghiệp", "", "A professional athlete has to train almost every day and stick to an extremely strict diet, so it's far from the glamorous life people imagine.", 0],
  ["role model", "tấm gương", "", "Famous athletes can be excellent role models for children, since they demonstrate that hard work and discipline really do pay off.", 0],
  ["competitive", "có tính cạnh tranh, hiếu thắng", "", "My brother is fiercely competitive – he can't bear losing, even when we're just playing cards at home.", 0],
  ["physically active", "năng động thể chất", "", "Only a handful of my friends are physically active; most of them spend their free time studying or glued to their phones.", 0],
  ["self-discipline", "tính kỷ luật tự giác", "", "Running on your own demands a great deal of self-discipline, because there's no one to push you when you feel like giving up.", 0],
  ["sports facilities", "cơ sở vật chất thể thao", "", "The government should invest in more free sports facilities, such as outdoor gyms in parks and public basketball courts.", 0],
  ["host an event", "đăng cai sự kiện", "", "To host an event as big as the SEA Games can boost tourism and national pride, but it comes with a huge price tag.", 0],
  ["a sense of belonging", "cảm giác thuộc về", "", "Supporting a team gives people a sense of belonging; when thousands of fans sing together in a stadium, they feel part of something much bigger than themselves.", 1],
]);
})();
