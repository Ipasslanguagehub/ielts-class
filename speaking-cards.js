// Speaking Part 2: one small lesson for every cue card (speaking.html), in 3 parts:
//   1 Explore the ideas · 2 Learn the words · 3 Practise the test (sample answers are in speaking-samples.js).
// L(card, ideas, points, words, extra)
//   card   = the first line of the cue card, exactly as in speaking-data.js
//   ideas  = 4 things the student could talk about: "emoji Title=why it is easy to talk about"
//   points = one for each line of the card (3 bullets + "explain"): ["idea | idea | idea", "a sentence to start with"]
//   extra  = (optional) more from a class handout: warm = warm-up, gaps = sentences to complete ({answer} = gap), study = work on the model answer
//   words  = 8 lines "word=Vietnamese=synonyms (can be empty)=example" – the example must contain the word exactly (gap game)
// Speaker: a Grade 11 student in a small town in northern Vietnam (B1, going for Band 6–6.5).
window.CARD_LESSONS = {};
(function(){
function L(card, ideas, points, words, extra){
  window.CARD_LESSONS[card.trim().toLowerCase()] = {
    ideas: ideas.map(x => { const i = x.indexOf('='); return [x.slice(0, i), x.slice(i + 1)]; }),
    points: points.map(([p, say]) => ({pts: p.split(/\s*\|\s*/), say})),
    words: words.trim().split('\n').map(l => { const p = l.split('='); return [p[0].trim(), p[1].trim(), p[2].trim(), p.slice(3).join('=').trim()]; }),
    ...extra,
  };
}

// ===== People =====
L("Describe a person who has influenced you.",
["👩‍⚕️ A relative=you know many true stories about them", "🏫 A teacher or coach=they changed how you study or train", "👭 An older friend or cousin=you copied their good habits", "🎤 Someone you follow online=their videos changed your thinking"],
[["name, age and job | one adjective about them | why you picked this person", "The person who has influenced me most is my cousin, who is three years older than me."],
 ["a relative, a neighbour or a teacher | since when | how often you meet", "I've known him since I was little, because his family lives next door."],
 ["a problem they overcame | something they achieved | something they did for you", "He failed his first university entrance exam, but he tried again and passed the next year."],
 ["a habit you copied | a decision you made because of them | how you are different now", "Because of him, I've stopped being afraid of making mistakes."]],
`have a big influence on=có ảnh hưởng lớn đến=affect=Teachers often have a big influence on the way young people think.
role model=tấm gương, hình mẫu==My older sister is a role model for all the children in my family.
overcome=vượt qua (khó khăn)=get over=She had to overcome many difficulties before she became a nurse.
determined=quyết tâm=strong-willed=He is so determined that he never misses a training session.
set a good example=làm gương tốt==Parents should set a good example by reading more and using their phones less.
encourage=khuyến khích, động viên=support=My parents always encourage me to try new things.
achieve=đạt được=reach=If you work hard, you can achieve your goals.
change my attitude=thay đổi thái độ của tôi==Talking to him helped me change my attitude to school.`);

L("Describe a teacher you remember well.",
["📖 A teacher who made a boring subject fun=describe one of the lessons", "🌱 Your first primary school teacher=easy memories, strong feelings", "💪 A strict teacher you now respect=a good before-and-after story", "💬 A teacher who helped with a problem=you can tell a short story"],
[["name, age, appearance | which school or grade | your first impression", "The teacher I remember best is Ms Hoa, who taught me in Grade 6."],
 ["the subject | how many lessons a week | whether you liked the subject before", "She taught us History, which was my worst subject at that time."],
 ["strict, patient or funny | how the lessons worked | one thing they always said or did", "She was quite strict, but she always explained things again when we didn't understand."],
 ["a moment you can't forget | what you learned | how you feel about the subject now", "I remember her because she was the first teacher who noticed that I was too shy to speak."]],
`strict=nghiêm khắc=firm=Our Maths teacher was strict about homework, but she was always fair.
patient=kiên nhẫn=calm=A patient teacher explains things again and again without getting angry.
sense of humour=khiếu hài hước==He had a great sense of humour, so we laughed in every lesson.
explain clearly=giải thích rõ ràng==Good teachers explain clearly and give lots of examples.
pay attention=chú ý, tập trung=listen carefully=Her stories made everyone pay attention, even the noisy students.
respect=tôn trọng=admire=We all respect him because he treats every student the same.
bring out the best in=giúp ai phát huy điều tốt nhất==She knew how to bring out the best in every student.
passionate about=say mê, đam mê=keen on=He was so passionate about history that he often forgot the time.`);

L("Describe a friend you enjoy spending time with.",
["🎒 Your best friend at school=you see each other every day", "🏘️ A neighbour you grew up with=lots of childhood stories", "🏸 A friend from a club or team=you share a hobby", "💻 A friend you met online=an unusual, interesting story"],
[["name, age, class | what they look like | one word for their personality", "I'd like to talk about my friend Nam, the funniest person in my class."],
 ["where and when | what you thought at first | how you became close", "We met at a badminton club two years ago, when the coach put us in the same team."],
 ["after school | at weekends | something only the two of you do", "We usually do our homework together, and then we play a few games of badminton."],
 ["they make you laugh | you can trust them | how they helped you once", "I enjoy spending time with him because I never have to pretend to be someone else."]],
`get on well with=hòa hợp với=be friendly with=I get on well with him because we like the same things.
have a lot in common=có nhiều điểm chung==We have a lot in common: we both love music and hate getting up early.
keep in touch=giữ liên lạc=stay in contact=She moved to Hanoi last year, but we still keep in touch every day.
trust=tin tưởng=believe in=I trust her completely, so I tell her all my secrets.
hang out=đi chơi cùng nhau=spend time together=At weekends we usually hang out at a café near the lake.
easy-going=dễ tính, thoải mái=relaxed=He is so easy-going that nothing makes him angry.
be there for=luôn ở bên (khi cần)=support=A true friend will always be there for you when life is hard.
make me laugh=làm tôi cười==Even on my worst days, she can make me laugh.`);

L("Describe a famous person you would like to meet.",
["⚽ A footballer or athlete=talk about matches and hard training", "🎤 A singer or actor=talk about their songs or films", "✍️ A writer or scientist=talk about their ideas", "📱 A YouTuber who teaches something=talk about what you learned"],
[["name, job, country | how old they are | when you first heard of them", "The famous person I'd most like to meet is a singer called My Tam."],
 ["their best-known work | a prize or a record | what people say about them", "She has been famous for more than twenty years, and people of all ages know her songs."],
 ["questions you would ask | something you would do together | a photo or an autograph", "If I met her, I would ask how she stays so confident on stage."],
 ["what you admire about them | how they inspire you | what you could learn", "I'd love to meet her because she works very hard and does a lot of charity work."]],
`celebrity=người nổi tiếng=star=It isn't easy to be a celebrity, because everyone watches what you do.
talented=tài năng=gifted=She is such a talented singer that she doesn't need any special effects.
well known=nổi tiếng=famous=He is well known all over the country for his fast runs.
fan=người hâm mộ=supporter=I've been a big fan of this band since Grade 7.
ask for an autograph=xin chữ ký==I would be too shy to ask for an autograph.
success=sự thành công=achievement=His success didn't come quickly; he trained for ten years.
humble=khiêm tốn=modest=She is rich and famous, but she is still very humble.
in person=trực tiếp, ngoài đời=face to face=I've watched all his videos, but I've never seen him in person.`);

L("Describe an older person you admire.",
["👵 A grandparent=you know their daily life well", "🏘️ An older neighbour=active, kind, always helping", "👨‍🏫 A retired teacher=wise, still teaching people", "🧑‍🌾 An older person who still works=strong and hard-working"],
[["name, age, relationship | where they live | what they look like", "The older person I admire most is my neighbour, Mrs Tu, who is seventy-eight."],
 ["family or neighbour | when you see them | something you do together", "I know her because she used to look after me when my parents were at work."],
 ["their personality | their daily routine | something surprising about them", "She is very active: she still grows her own vegetables and cycles to the market."],
 ["a hard time in their life | a good quality | what you want to learn from them", "I admire her because she has had a difficult life, but she always stays positive."]],
`look up to=kính trọng, ngưỡng mộ=admire=All my cousins look up to our grandfather.
wise=khôn ngoan, thông thái=sensible=My grandmother is very wise, so everyone asks for her advice.
active=năng động=energetic=He is over eighty, but he is still active and walks every morning.
retired=đã nghỉ hưu==She is a retired nurse, but her neighbours still ask her for help.
life experience=kinh nghiệm sống==Older people have a lot of life experience to share with us.
generous=hào phóng, rộng lượng=kind=He is so generous that he gives away most of his vegetables.
stay positive=giữ tinh thần lạc quan=be optimistic=Even when she was ill, she tried to stay positive.
give advice=cho lời khuyên==He never tells me what to do, but he can give advice when I need it.`);

// ===== Places =====
L("Describe a place you like to go to relax.",
["☕ A quiet café=describe the drinks, music and view", "🌊 A lake or river near home=fresh air, sunset, walking", "📚 The library=silence, books, your favourite seat", "🏡 Your grandparents' garden=trees, animals, childhood feelings"],
[["the name | near or far from home | how you get there", "The place I go to relax is a small lake about ten minutes from my house by bike."],
 ["every day, once a week | which time of day | alone or with someone", "I go there two or three times a week, usually just before sunset."],
 ["sit, walk, read, listen to music | something you always bring | what you look at", "I usually walk around the lake once and then sit under a big tree with my headphones."],
 ["quiet, no phone, fresh air | how you feel before and after | what you would do without it", "It helps me relax because I can't hear any traffic, only the birds and the wind."]],
`peaceful=yên bình=calm=Early in the morning, the lake is really peaceful.
unwind=thư giãn, xả hơi=relax=After a long week at school, I need somewhere to unwind.
escape from=trốn khỏi, thoát khỏi=get away from=It's a good place to escape from the noise of the town.
atmosphere=bầu không khí=feeling=The café has a warm atmosphere and soft music.
fresh air=không khí trong lành==A short walk in the fresh air always makes me feel better.
recharge my batteries=nạp lại năng lượng==One hour there is enough to recharge my batteries.
lose track of time=quên cả thời gian==When I'm reading there, I often lose track of time.
surrounded by=được bao quanh bởi==The house is surrounded by trees, so it's cool even in summer.`);

L("Describe a city you have visited.",
["🏙️ Hanoi=old streets, lakes, street food", "🏖️ Da Nang or Nha Trang=beaches, bridges, seafood", "🏯 Hue or Hoi An=history, lanterns, old buildings", "🌲 Da Lat or Sa Pa=cool weather, mountains, flowers"],
[["the name and where it is | what it is famous for | big or small", "I'd like to tell you about Da Nang, a modern city by the sea in central Vietnam."],
 ["month or holiday | how long you stayed | who went with you", "I went there two summers ago with my parents, and we stayed for five days."],
 ["places you saw | food you tried | one special moment", "We swam every morning and walked along the river at night to see the Dragon Bridge."],
 ["two things you liked | one thing you didn't like | would you go back?", "What I liked most was how clean the city was, but it was too hot in the afternoon."]],
`tourist attraction=điểm thu hút khách du lịch=sight=The old bridge is the most popular tourist attraction in the city.
local food=món ăn địa phương==We tried a lot of local food at the night market.
go sightseeing=đi tham quan==We hired bikes to go sightseeing around the old town.
bustling=nhộn nhịp, sôi động=busy, lively=The market is bustling from early morning until late at night.
crowded=đông đúc=packed=The beach was so crowded that we couldn't find a place to sit.
be famous for=nổi tiếng về=be known for=This town used to be famous for its silk.
historic=có tính lịch sử=old=Hoi An is a historic town with lots of yellow houses.
welcoming=thân thiện, hiếu khách=friendly=The people were so welcoming that we felt at home.`);

L("Describe a park or garden you enjoy visiting.",
["🌳 A big park in a city=lots of activities to describe", "🌸 A flower garden=colours, smells, photos", "🏫 Your school garden=you helped to plant it", "🏡 A family member's garden=fruit trees, vegetables, stories"],
[["the name | in the centre or outside the town | how far from home", "The park I enjoy visiting is in the centre of my town, right next to the river."],
 ["trees, flowers, a lake | paths, benches, playground | how it changes in spring", "It isn't very big, but there are tall trees, a small pond and hundreds of flowers."],
 ["older people, children, couples | morning and evening | special events", "In the morning, people do exercise there, and in the evening families go for a walk."],
 ["the fresh air | a memory there | how it helps you", "I enjoy going there because it's the only green place near my school."]],
`green space=không gian xanh==Every town needs more green space for children to play in.
in full bloom=nở rộ==The best time to visit is March, when the flowers are in full bloom.
go for a stroll=đi dạo=go for a walk=After dinner, my parents like to go for a stroll around the lake.
bench=ghế băng dài=seat=We sat on a bench under a tree and ate ice cream.
have a picnic=đi dã ngoại, ăn ngoài trời==At weekends many families come here to have a picnic.
well looked after=được chăm sóc tốt=well kept=The garden is clean and well looked after.
shade=bóng râm==On hot days, everyone sits in the shade of the old trees.
close to nature=gần gũi với thiên nhiên==I feel close to nature when I hear the birds singing.`);

L("Describe a place you would like to visit in the future.",
["🗼 A city abroad=Seoul, Tokyo, London, Paris", "🏝️ An island in Vietnam=Phu Quoc, Con Dao, Ly Son", "⛰️ A natural place=Ha Giang, Son Doong Cave", "🎓 A university city=you may want to study there"],
[["country or province | what kind of place it is | what it is famous for", "A place I'd love to visit is Ha Giang, a mountain area in the far north of Vietnam."],
 ["a film, a video, a friend | when | what you thought at first", "I first saw it in my friend's holiday photos, and I couldn't believe how beautiful it was."],
 ["things to see | things to eat | who you would go with", "I would ride along the mountain roads with my cousins and stay with a local family."],
 ["different from your home | something you dream about | what you could learn", "I'd like to go there because I've never seen mountains that high."]],
`dream destination=điểm đến mơ ước==Japan has been my dream destination since I was a child.
breathtaking=đẹp đến nghẹt thở=stunning=The view from the top of the pass is breathtaking.
explore=khám phá=discover=I'd like to rent a bike and explore the villages.
culture=văn hóa==Travelling is the best way to learn about a different culture.
landscape=phong cảnh=scenery=The landscape changes completely in the rainy season.
try new things=thử những điều mới==When I travel, I always want to try new things.
save up for=để dành tiền cho=put money aside for=I'm going to save up for this trip next year.
once in a lifetime=một lần trong đời==Seeing that cave would be a once in a lifetime experience.`);

L("Describe a building you find interesting.",
["🏯 A temple or pagoda=old, peaceful, full of stories", "🏙️ A very tall modern building=the view, the lights, the lift", "🏫 Your school or a library=you know every corner", "🏠 A traditional house=wood, old furniture, family history"],
[["city or village | near your home or far away | how you know it", "The building I find interesting is the Temple of Literature in the centre of Hanoi."],
 ["old or modern | materials and colours | the most unusual part", "It has red wooden gates, quiet courtyards and a lake in the middle."],
 ["now and in the past | who goes there | when it is busiest", "A long time ago it was a university, and now students visit it before big exams."],
 ["the design | the history | how you feel inside", "I find it interesting because you can feel hundreds of years of history there."]],
`architecture=kiến trúc=design=I love the architecture of old houses in Hoi An.
ancient=cổ, cổ xưa=very old=People still take good care of this ancient temple.
be made of=được làm bằng==In the past, most houses here used to be made of wood.
date back to=có từ (thời)==Some of the pagodas date back to the eleventh century.
landmark=công trình nổi bật, biểu tượng=symbol=The tower is the most famous landmark in the city.
unique=độc đáo, có một không hai=special=The roof has a unique shape, like a boat.
decorated with=được trang trí bằng==The walls are decorated with pictures of dragons.
impressive=ấn tượng=amazing=The building looks even more impressive at night.`);

// ===== Objects =====
L("Describe something you own that is important to you.",
["📱 Your phone or laptop=useful every day", "🎁 Something from a family member=a watch, a ring, a letter", "🚲 Your bike=freedom to go anywhere", "📷 A photo album or diary=full of memories"],
[["the object | size, colour, material | how old it is", "The most important thing I own is an old wooden watch box that belonged to my grandfather."],
 ["a present, a prize, your own money | who gave it to you | when", "My father gave it to me when I finished secondary school."],
 ["every day, on special days | where you keep it | what you do with it", "I don't use it every day, but I open it whenever I miss my grandfather."],
 ["it reminds you of someone | it helps you | how you would feel without it", "It's important to me because it's the only thing I have from him."]],
`sentimental value=giá trị tinh thần==The watch is old and cheap, but it has great sentimental value.
belong to=thuộc về==This necklace used to belong to my great-grandmother.
remind me of=gợi tôi nhớ đến==These photos remind me of our old house by the river.
take good care of=giữ gìn cẩn thận=look after=I take good care of my camera, so it still looks new.
priceless=vô giá=very precious=For me, my grandmother's letters are priceless.
get rid of=vứt bỏ=throw away=It's quite old now, but I will never get rid of it.
in good condition=trong tình trạng tốt==It's ten years old, but it's still in good condition.
replace=thay thế==I could buy a new one, but nothing can replace this one.`);

L("Describe a gift you gave to someone.",
["🧣 Something you made by hand=a scarf, a card, a cake", "📚 A book=you chose it for a reason", "🌷 Flowers and a letter=for a parent or a teacher", "🧸 Something for a child=a toy, a puzzle"],
[["what it looked like | bought or handmade | how you wrapped it", "The gift was a warm blue scarf that I knitted myself."],
 ["name and relationship | the occasion | how old they were", "I gave it to my grandmother just before Tet last year."],
 ["something they needed | something they love | another idea you had", "I chose a scarf because she always feels cold in winter."],
 ["their face, their words | what they did next | how they use it now", "When she opened the box, she put the scarf on straight away and smiled all evening."]],
`handmade=làm bằng tay=homemade=A handmade present shows that you really care.
special occasion=dịp đặc biệt==She only wears that dress on a special occasion.
be delighted with=rất vui mừng với=be very happy with=I knew she would be delighted with the photo album.
thoughtful=chu đáo=kind, caring=It was a small but very thoughtful present.
surprise=sự bất ngờ==We kept it secret, because we wanted it to be a surprise.
wrap=gói (quà)=cover=I used old newspaper to wrap the present.
spend a lot of time on=dành nhiều thời gian cho==I spend a lot of time on birthday cards because I draw them myself.
it's the thought that counts=tấm lòng mới là điều quan trọng==The gift wasn't expensive, but it's the thought that counts.`);

L("Describe a piece of technology you find useful.",
["💻 A laptop or tablet=study, films, group work", "🎧 Wireless headphones=music, listening practice", "📱 A smartphone=maps, camera, messages", "🍚 A machine at home=rice cooker, washing machine, robot vacuum"],
[["name and brand | what it looks like | what it can do", "The piece of technology I use most is a pair of wireless headphones."],
 ["when and where you got it | who bought it | was it easy to learn?", "I started using them about a year ago, when my old ones broke."],
 ["for study | for fun | one special function you love", "I mostly use them for listening practice on the bus to school."],
 ["saves time | makes something easier | life before you had it", "They are useful because I can study anywhere without disturbing other people."]],
`device=thiết bị=gadget=My phone is the device I use more than anything else.
convenient=tiện lợi=handy=Paying by phone is much more convenient than carrying cash.
save time=tiết kiệm thời gian==A washing machine helps my mother save time every day.
feature=tính năng=function=My favourite feature is the camera, which works well at night.
rely on=phụ thuộc vào=depend on=We rely on the Internet for almost everything now.
run out of battery=hết pin==My phone always seems to run out of battery at the worst time.
up to date=mới nhất, hiện đại=modern=It isn't up to date, but it does everything I need.
have access to=có quyền truy cập, tiếp cận==With a laptop, I can have access to thousands of free lessons.`);

L("Describe a book you have enjoyed reading.",
["🧙 A fantasy story=Harry Potter, The Little Prince", "📖 A Vietnamese novel=a book by Nguyen Nhat Anh", "🌍 A true story=the life of a famous person", "🧠 A self-help book=habits, study skills"],
[["title and writer | main character | the story in two sentences", "The book is called I See Yellow Flowers in the Green Grass, by Nguyen Nhat Anh."],
 ["how old you were | where you read it | how long it took", "I read it in Grade 9, and I finished it in only three days."],
 ["a friend, the cover, a film | what you expected | paper or e-book", "I chose it because I had seen the film and wanted to know more."],
 ["the characters | the language | what it taught you", "I enjoyed it because it reminded me of my own childhood in the countryside."]],
`main character=nhân vật chính==The main character is a boy who lives in a small village.
plot=cốt truyện=story=The plot is simple, but the ending surprised me.
can't put it down=không thể đặt sách xuống==The story is so exciting that you can't put it down.
be based on=dựa trên==This novel is said to be based on a true story.
author=tác giả=writer=The author describes the village beautifully.
chapter=chương==I usually read one chapter before I go to bed.
touching=cảm động=moving=The last page was so touching that I cried.
highly recommend=rất khuyên, giới thiệu==I highly recommend this book to anyone who loves animals.`);

L("Describe something you bought that you were happy with.",
["👟 Shoes or clothes=how they look and feel", "🎧 Something for study or music=how it helps you", "🚲 Something second-hand=a good price, a good story", "🎸 Something for a hobby=a guitar, a racket, a camera"],
[["the object | colour, size, brand | why you needed it", "I'd like to describe a pair of running shoes that I bought three months ago."],
 ["shop, market or website | alone or with someone | how you found it", "I bought them online, because the shops in my town didn't have my size."],
 ["the price | cheap or expensive for you | how you got the money", "They cost six hundred thousand dong, which is a lot of money for me."],
 ["the quality | how often you use it | better than you expected", "I was happy with them because they are light and very comfortable."]],
`good value for money=đáng đồng tiền=a good buy=The shoes weren't cheap, but they were good value for money.
on sale=đang giảm giá=at a lower price=I was lucky because the jacket was on sale that week.
afford=có đủ tiền mua=have enough money for=I couldn't afford a new one, so I bought a used one.
bargain=món hời; mặc cả=good deal=It was a real bargain, only half the normal price.
quality=chất lượng==The quality is much better than I expected.
order online=đặt hàng qua mạng==I often order online because it's quick and easy.
second-hand=đồ cũ, đã qua sử dụng=used=You can find great second-hand books near the university.
worth every penny=đáng từng đồng==I use my headphones every day, so they were worth every penny.`);

L("Describe a gift that you recently gave to others.",
["🎂 A birthday present for a friend=you know the whole story", "👩‍🏫 A present for a teacher=20 November, from the whole class", "👨‍👩‍👧 A present for your parents=their birthday or anniversary", "🎒 Things for children in need=books, clothes, a class project"],
[["last week, last month | the occasion | where you were", "It happened last month, on Teachers' Day, when my class visited our old teacher."],
 ["one person or a group | how you know them | what they like", "We gave it to Mr Hai, who was our form teacher for four years."],
 ["what it was | who paid for it | how you prepared it", "We gave him a photo frame with a picture of our class and a message from everyone."],
 ["to say thank you | to make them happy | because they needed it", "We gave him this gift because we wanted him to remember us."]],
`show my gratitude=thể hiện lòng biết ơn của tôi=say thank you=I wrote a letter to show my gratitude to my teacher.
make a card=làm thiệp==My sister and I always make a card instead of buying one.
pick out=chọn, lựa ra=choose=It took me an hour to pick out the right colour.
meaningful=có ý nghĩa=special=A letter can be more meaningful than an expensive present.
be touched=cảm động=be moved=Anyone would be touched by such a kind letter.
practical=thiết thực, hữu dụng=useful=He likes practical presents, such as a bag or a pen.
share the cost=chia sẻ chi phí==The present was expensive, so we decided to share the cost.
look forward to=mong chờ=can't wait for=Children always look forward to opening their presents.`);

// DD's lesson handout (2026-12-23): warm-up, 20 expressions, sentences and model answer
L("Describe a gift you have received recently.",
["🎧 Earbuds or a smartwatch=describe the features and how you use them", "🧣 A handmade scarf=someone spent time making it for you", "🖼️ A photo album=memories and feelings", "🎒 A backpack or a book=practical, you use it every day"],
[["the object | colour, size, material | one special feature", "I'd like to talk about a pair of wireless earbuds that I received two weeks ago."],
 ["a relative, a friend, a teacher | your relationship | how they chose it", "They were a present from my older sister, who always remembers what I need."],
 ["a birthday, Tet, a good result | where you were | something you had been wanting", "I received them on my seventeenth birthday, so it was quite a special occasion."],
 ["your reaction when you unwrapped it | why it is special | how often you use it now", "I was over the moon, because I had been wanting them for a long time."]],
`receive a gift=nhận một món quà==I received a gift from my sister.
special occasion=dịp đặc biệt==We exchange gifts on special occasions.
thoughtful gift=món quà chu đáo, ý nghĩa==It was such a thoughtful gift.
handmade gift=món quà làm bằng tay==I prefer handmade gifts.
practical=thiết thực, hữu dụng==It is a practical gift.
meaningful=có ý nghĩa==It was a meaningful present.
affordable=giá cả phải chăng==It was stylish and affordable.
stylish=hợp thời trang, có phong cách==It has a stylish design.
lightweight=nhẹ==The backpack is lightweight.
compact=nhỏ gọn==The device is compact.
durable=bền==It is made of durable material.
portable=dễ mang theo==It is portable and easy to use.
gift wrapping=giấy gói quà, cách gói quà==I loved the colourful gift wrapping.
unwrap a present=mở quà==I couldn't wait to unwrap it.
come in handy=trở nên hữu ích, tiện dụng==It comes in handy when I travel.
take someone by surprise=làm ai bất ngờ==The gift took me by surprise.
be over the moon=vui sướng vô cùng==I was over the moon.
have sentimental value=có giá trị tinh thần==It has great sentimental value.
bring back memories=gợi lại kỷ niệm==The album brings back memories.
mean a lot to someone=có ý nghĩa rất lớn với ai==This present means a lot to me.`,
{warm: {items: ["🎧 Earbuds", "📖 A book", "🧣 A handmade scarf", "⌚ A smartwatch", "🖼️ A photo album", "🎒 A backpack"],
   qs: ["Which gift would you like to receive? Why?", "What was the last gift you received?", "Do you prefer expensive or meaningful gifts?"]},
 gaps: ["I was {over the moon} when my parents gave me a new laptop.", "The backpack is made of strong, {durable} material.", "My grandmother's necklace has great {sentimental value}.",
   "The unexpected birthday present completely {took me by surprise}.", "These earbuds will {come in handy} when I study in a noisy place.", "It was a very {thoughtful} gift because my friend remembered my favourite colour."],
 study: {
   stages: [["Introduction", "What was it?", "A pair of wireless earbuds."],
     ["Background", "Who? When? Why?", "From my older sister, about two weeks ago, for my seventeenth birthday."],
     ["Description", "Colour, size, material, features?", "White, compact and extremely lightweight; a small charging case; a noise-cancelling feature. (The material is not mentioned.)"],
     ["Uses", "How often? How does it help?", "Almost every day: to listen to music, practise listening skills and watch educational videos. They come in handy in a crowded place or on the bus."],
     ["Feelings", "Reaction? Why special?", "Over the moon. It was thoughtful, because my sister had paid attention to what I needed, and it reminds me how much she cares about me."]],
   marks: [["took me by surprise", "f"], ["white, compact and extremely lightweight", "d"], ["a small charging case", "d"], ["easy to carry around", "d"], ["noise-cancelling feature", "d"],
     ["using them almost every day", "u"], ["listen to music", "u"], ["practise my English listening skills", "u"], ["come in handy", "u"],
     ["absolutely over the moon", "f"], ["incredibly thoughtful", "f"], ["means a lot to me", "f"]],
   tenses: [["Past simple", "I received it two weeks ago."], ["Past perfect continuous", "I had been wanting it for a long time."], ["Present simple", "It has a stylish design."], ["Present perfect continuous", "I've been using it almost every day."]]}});

// ===== Experiences =====
L("Describe a time when you helped someone.",
["👵 A stranger in the street=lost, carrying heavy bags", "📚 A classmate=you explained a difficult subject", "🏠 Someone in your family=cooking, looking after a child", "🤝 Volunteer work=collecting books, cleaning a beach"],
[["the person | how you know them | what their problem was", "I'd like to talk about a time when I helped a classmate called Mai with her Maths."],
 ["the day | the place | what you were doing before", "It happened last term, two weeks before the final exam."],
 ["first, then, in the end | what was difficult | how long it took", "First, I found out which part she didn't understand, and then we practised together every day."],
 ["proud, happy, surprised | what they said to you | what you learned", "I felt really proud when she showed me her result."]],
`give someone a hand=giúp ai một tay=help=If you have a few minutes, stop and give someone a hand.
in need=cần giúp đỡ==Our club collects warm clothes for people in need.
volunteer=tình nguyện; tình nguyện viên==I want to volunteer at the children's hospital this summer.
grateful=biết ơn=thankful=She was so grateful that she brought me a cake.
without hesitation=không do dự=immediately=He jumped into the water without hesitation to save the dog.
kindness=lòng tốt==I will never forget the kindness of that stranger.
in trouble=gặp rắc rối, khó khăn==You should call an adult if you see a child in trouble.
make a difference=tạo nên sự khác biệt=have a good effect=Even one hour of your time can make a difference.`);

L("Describe a happy event from your childhood.",
["🎂 A birthday party=presents, cake, friends", "🧧 A Tet holiday=family, food, lucky money", "🏖️ Your first trip to the sea=new, exciting, funny", "🏆 A prize or competition=proud parents"],
[["the event | why it was special | who planned it", "The happy event I'd like to describe is my first trip to the beach."],
 ["your age | season or holiday | the weather that day", "I was seven years old, and it was the first day of the summer holidays."],
 ["family, friends | what each person did | someone funny", "My parents, my grandmother and my two cousins were there with me."],
 ["the best moment | how you felt | why you still remember it", "It made me so happy because I had only seen the sea on TV before."]],
`childhood memory=kỷ niệm tuổi thơ==My earliest childhood memory is feeding the chickens with my grandfather.
can't wait=rất háo hức, không thể chờ==I can't wait for Tet, because all my cousins come home.
excited=hào hứng, phấn khích=thrilled=I was so excited that I couldn't sleep the night before.
celebrate=ăn mừng, tổ chức=have a party for=We always celebrate my birthday at my grandparents' house.
get together=tụ họp, sum họp=meet=At Tet, all my relatives get together and cook.
as a child=khi còn nhỏ=when I was little=As a child, I loved playing in the rain.
unforgettable=không thể quên=memorable=It was only one day, but it was unforgettable.
look back on=nhìn lại, hồi tưởng==When I look back on that day, I always smile.`);

L("Describe a time when you learned something new.",
["🏊 A sport=swimming, cycling, skating", "🍳 A life skill=cooking, sewing, first aid", "🎸 A musical instrument=guitar, ukulele, piano", "💻 A computer skill=editing videos, making slides"],
[["the skill | easy or difficult | why you wanted to learn it", "I'd like to talk about the time I learned to cook a full meal for my family."],
 ["your age | lessons, videos, practice | how long it took", "I learned it last summer, mostly by watching my mother and making a lot of mistakes."],
 ["a teacher, a parent, a friend | what they told you | how they encouraged you", "My mother helped me, and she never laughed at me, even when I burnt the fish."],
 ["how you use it now | how you feel about yourself | what you want to learn next", "It was useful because now I can look after myself and my younger brother."]],
`beginner=người mới bắt đầu==Every expert was once a beginner.
step by step=từng bước một=little by little=She showed me how to do it step by step.
learn from my mistakes=học từ những lỗi sai của tôi==I'm not afraid to be wrong, because I learn from my mistakes.
give up=bỏ cuộc=stop trying=It was hard at first, but I didn't give up.
practice makes perfect=có công mài sắt có ngày nên kim==My teacher always says that practice makes perfect.
get better at=tiến bộ hơn về=improve=The more you speak, the more you get better at it.
master=thành thạo, làm chủ=learn very well=It takes years to master a musical instrument.
confidence=sự tự tin==Learning to swim gave me a lot of confidence.`);

L("Describe a journey you remember well.",
["🚆 A long train or bus trip=views, food, people you met", "🏍️ A motorbike trip=mountains, wind, rain", "✈️ Your first flight=nervous and excited", "🚌 A trip when something went wrong=a great story"],
[["from where to where | the reason for the trip | how far it was", "The journey I remember best was from my hometown to Sa Pa."],
 ["bus, train, motorbike | how long it took | comfortable or not", "We travelled by bus for five hours, and the road was full of bends."],
 ["family, class, friends | who you sat with | what you did on the way", "I went with my two cousins, and we sang songs most of the way."],
 ["the view | a problem or a surprise | how it changed you", "I remember it well because the bus broke down on top of a mountain."]],
`set off=khởi hành=leave, start=We set off at five in the morning, when it was still dark.
on the way=trên đường đi==We stopped twice on the way to take photos.
break down=hỏng (xe, máy)=stop working=Old buses often break down on mountain roads.
get lost=bị lạc==We didn't have a map, but luckily we didn't get lost.
stunning view=cảnh đẹp tuyệt vời=beautiful view=From the train window we had a stunning view of the sea.
exhausted=kiệt sức=very tired=We were exhausted when we arrived, but very happy.
adventure=cuộc phiêu lưu==For a ten-year-old, a night on the train was a real adventure.
arrive safely=đến nơi an toàn==My mum always worries until we arrive safely.`);

L("Describe a time when you were very busy.",
["📝 Exam weeks=many subjects, little sleep", "🎭 Preparing for a school event=dance, play, fair", "🧧 The week before Tet=cleaning, cooking, shopping", "🏪 Helping your family's business=work and study together"],
[["when | how long it lasted | why it was a busy time", "The busiest time I can remember was the week before Tet last year."],
 ["a list of 3–4 tasks | which was the hardest | who needed you", "I had to clean the house, help in the kitchen and finish a school project."],
 ["a list or a timetable | asking for help | what you gave up", "I wrote everything in a list and did the most important things first."],
 ["tired, stressed, proud | the end of the story | what you would do differently", "At that time I felt stressed, but when everything was finished, I was proud of myself."]],
`deadline=hạn chót==The deadline for the project was Friday at midnight.
under pressure=chịu áp lực=stressed=Some people work better under pressure, but I don't.
to-do list=danh sách việc cần làm==Every night I write a to-do list for the next day.
set priorities=đặt thứ tự ưu tiên==When you have ten things to do, you must set priorities.
stay up late=thức khuya=go to bed late=I had to stay up late every night that week.
hectic=bận rộn, hối hả=very busy=December is always a hectic month at our school.
juggle=xoay xở nhiều việc cùng lúc=do several things at once=It isn't easy to juggle school, housework and a hobby.
take a break=nghỉ giải lao=have a rest=I tried to take a break for ten minutes every hour.`);

L("Describe a live sports event you watched and liked.",
["⚽ A football match=goals, crowd, noise", "🏸 A school sports day=your classmates were playing", "🏃 A running race in your town=thousands of people", "🏐 A volleyball match at a village festival=traditional and fun"],
[["the sport | who was playing | how important it was", "I'd like to talk about the final of our school volleyball competition."],
 ["the date | the place | the weather or the crowd", "It took place in the school yard last November, on a cool Saturday afternoon."],
 ["friends, family, your class | where you sat | what you shouted", "I watched it with my whole class, because three of our friends were in the team."],
 ["the best moment | the atmosphere | the result", "I liked it because nobody knew who would win until the last point."]],
`spectator=khán giả (thể thao)=fan=Every spectator stood up when the ball went in.
cheer for=cổ vũ cho=support=We shouted for two hours to cheer for our team.
score a goal=ghi bàn thắng==Our captain managed to score a goal in the last minute.
beat=đánh bại=win against=Nobody thought we could beat such a strong team.
team spirit=tinh thần đồng đội==They weren't the best players, but they had great team spirit.
electric atmosphere=không khí cuồng nhiệt==There was an electric atmosphere in the stadium that night.
draw=trận hòa; hòa==The first match ended in a draw, two–two.
on the edge of my seat=hồi hộp theo dõi==The game was so close that I was on the edge of my seat.`);

// ===== Activities and hobbies =====
L("Describe a hobby you enjoy.",
["🎨 Something creative=drawing, photography, making cards", "🎵 Music=singing, playing the guitar", "🍰 Cooking or baking=cakes, new recipes", "🌵 Looking after plants or pets=quiet and relaxing"],
[["the hobby | what you need for it | where you do it", "In my free time, I really enjoy baking cakes and biscuits."],
 ["your age | who or what gave you the idea | your first try", "I started when I was fourteen, after I watched a baking show on TV."],
 ["days and times | how long each time | alone or with others", "I bake almost every Sunday, because I don't have time on school days."],
 ["it relaxes you | you learn something | other people enjoy it too", "I enjoy it because I can forget about school and make my family happy."]],
`take up=bắt đầu (sở thích)=start=I decided to take up drawing during the summer holidays.
in my spare time=vào thời gian rảnh của tôi=in my free time=I like making short videos in my spare time.
creative=sáng tạo==Photography is a creative hobby that anyone can try.
be keen on=thích, say mê=be interested in=You don't have to be keen on sport to enjoy cycling.
relieve stress=giảm căng thẳng=reduce stress=Playing the guitar helps me relieve stress after exams.
be good at=giỏi về==You don't have to be good at drawing to enjoy it.
result=kết quả, thành quả==I'm always happy when I see the result of my work.
join a club=tham gia câu lạc bộ==If you want to meet people, you should join a club.`);

L("Describe a sport or exercise you like doing.",
["🏸 Badminton or table tennis=cheap, easy, with neighbours", "🏃 Running or walking=free, any time", "⚽ Football or basketball=team game, friends", "🧘 Yoga or dancing=at home with videos"],
[["the sport | rules or equipment | how popular it is", "The sport I like best is basketball, which is getting more popular in Vietnam."],
 ["place | days of the week | how long you play", "I play in the school yard three afternoons a week, after my last lesson."],
 ["friends, neighbours, family | how many people | someone who plays well", "I usually play with six or seven boys and girls from my class."],
 ["good for your health | fun with friends | a skill you improved", "I like it because it's fast, and I forget everything else when I'm playing."]],
`keep fit=giữ dáng, giữ sức khỏe=stay in shape=Swimming is one of the best ways to keep fit.
work out=tập luyện=exercise=My brother likes to work out in the park before breakfast.
warm up=khởi động==You should warm up for ten minutes before you run.
opponent=đối thủ==My opponent was taller than me, but I was faster.
competitive=có tính cạnh tranh, hiếu thắng==I'm not very competitive; I just play for fun.
build up my strength=tăng cường sức mạnh==I do push-ups every day to build up my strength.
sweat=đổ mồ hôi; mồ hôi==After ten minutes of skipping, I start to sweat a lot.
get injured=bị chấn thương=be hurt=Wear good shoes, or you may get injured.`);

L("Describe a skill you would like to learn.",
["🗣️ Another language=Korean, Chinese, Japanese", "🚗 Driving=freedom, useful for work", "🎸 Playing an instrument=for fun, for parties", "🎤 Public speaking=for school and future jobs"],
[["the skill | why it is popular or useful | what you can do now", "The skill I'd like to learn is public speaking, because I get very nervous on stage."],
 ["a class, videos, a friend | how often you would practise | what you need", "I would join the debate club and practise in front of a mirror every evening."],
 ["weeks, months, years | easy and difficult parts | your first goal", "It might take me about six months to feel comfortable in front of a class."],
 ["for your future job | for yourself | to help other people", "I want to learn it because good speakers have more chances at university and at work."]],
`make progress=tiến bộ=improve=If you practise every day, you will soon make progress.
the basics=những điều cơ bản==You can learn the basics from free videos.
sign up for=đăng ký=register for=I'm going to sign up for a course next summer.
challenging=khó, đầy thử thách=difficult=The first month is always the most challenging.
get the hang of=quen tay, nắm được cách làm=learn how to do=It takes time to get the hang of a new instrument.
career=sự nghiệp=job=This skill could help me in my future career.
self-study=tự học==With good videos, self-study is easier than before.
put into practice=áp dụng vào thực tế=use=I want to put into practice what I learn in class.`);

L("Describe something you do to stay healthy.",
["🏃 Exercise=running, cycling, yoga", "🥗 Eating well=breakfast, vegetables, less sugar", "😴 Sleeping enough=no phone after ten o'clock", "🧘 Looking after your mind=walking, writing, talking to friends"],
[["the habit | what it includes | why you chose this one", "To stay healthy, I try to go to bed before eleven and leave my phone in the living room."],
 ["the date or your age | the reason | how it was before", "I started doing this last winter, because I was falling asleep in class."],
 ["every day or a few times a week | what time | when it is hard to do", "I do it every school night, but on Saturdays I sometimes go to bed later."],
 ["your body | your mind | your studies", "It helps my health because I have more energy, and I don't get headaches any more."]],
`balanced diet=chế độ ăn cân bằng==A balanced diet includes a lot of fruit and vegetables.
get enough sleep=ngủ đủ giấc=sleep well=Teenagers often don't get enough sleep because of homework.
healthy habit=thói quen lành mạnh==Drinking water in the morning is a simple healthy habit.
cut down on=cắt giảm=eat or do less of=I'm trying to cut down on sugary drinks.
mental health=sức khỏe tinh thần==Talking to friends is good for your mental health.
prevent=phòng tránh, ngăn ngừa=stop=Washing your hands can prevent many illnesses.
do me good=tốt cho tôi==A walk by the lake will do me good.
stick to=kiên trì với, tuân theo=keep doing=It's easy to make a plan, but it's hard to stick to it.`);

L("Describe an outdoor activity you did with other people.",
["⛺ Camping=tents, fire, songs", "🥾 Hiking=a mountain, a waterfall, tired legs", "🧹 Cleaning up a beach or a lake=useful and fun", "🚴 A bike ride=the countryside, a picnic"],
[["the activity | whose idea it was | what you needed", "The activity I'd like to describe is a bike ride through the countryside."],
 ["season, day | the place | how long it lasted", "We did it last October, when the rice was yellow, and it took a whole morning."],
 ["friends, class, family | how many people | each person's job", "There were five of us, all from my English class."],
 ["nature | time together | a funny moment", "I enjoyed it because we talked and laughed all day, and nobody looked at a phone."]],
`go camping=đi cắm trại==We go camping by the lake every spring.
go hiking=đi bộ đường dài, leo núi==You need strong shoes when you go hiking.
campfire=lửa trại==We told stories around the campfire until midnight.
in the open air=ngoài trời=outside=Food always tastes better in the open air.
bond with=gắn kết với=become closer to=It was a good chance to bond with my new classmates.
take part in=tham gia=join in=More than fifty students came to take part in the clean-up day.
weather forecast=dự báo thời tiết==We checked the weather forecast before we left.
have a great time=có khoảng thời gian tuyệt vời=enjoy yourself=You always have a great time when you travel with good friends.`);

// ===== Media and entertainment =====
L("Describe a film you enjoyed watching.",
["😂 A comedy=funny scenes are easy to describe", "🦸 An action or superhero film=effects, heroes", "🇻🇳 A Vietnamese film=family, history, real life", "🎨 A cartoon=a simple story with a message"],
[["title | type of film | who made it or acts in it", "The film I'd like to talk about is Coco, a cartoon about a boy who loves music."],
 ["cinema or home | who with | why you watched it", "I watched it at home one rainy evening with my whole family."],
 ["main character | the problem | don't tell the ending!", "It's about a boy called Miguel, who travels to the Land of the Dead to find his family's secret."],
 ["story, music, acting | how it made you feel | the message", "I enjoyed it because it's funny and sad at the same time, and the songs are beautiful."]],
`be set in=lấy bối cảnh ở==The story seems to be set in the 1990s.
scene=cảnh phim==The last scene made everyone in the cinema cry.
special effects=kỹ xảo, hiệu ứng đặc biệt==The special effects were so good that the dragons looked real.
soundtrack=nhạc phim=film music=I still listen to the soundtrack when I study.
acting=diễn xuất==The story was simple, but the acting was excellent.
hilarious=cực kỳ hài hước=very funny=My dad thought the dog was hilarious.
message=thông điệp=lesson=The message of the film is that family comes first.
be worth watching=đáng xem==It's an old film, but I think it will be worth watching again.`);

L("Describe a website or app you often use.",
["🎬 YouTube=lessons, music, how-to videos", "🗺️ Google Maps=finding places, saving time", "🎨 Canva=slides and posters for school", "💬 Zalo or Messenger=class groups, family calls"],
[["name | website or app | what it does in one sentence", "The app I use most often is Canva, which helps people make slides and posters."],
 ["a friend, a teacher, an advert | when | your first impression", "My teacher told our class about it when we had a group presentation."],
 ["for study | for fun | how many times a week", "I use it to design slides for school and birthday cards for my friends."],
 ["easy to use, free | saves time | one thing you don't like", "I like it because I'm not good at drawing, but my posters still look professional."]],
`user-friendly=dễ sử dụng=easy to use=The app is so user-friendly that my grandmother can use it.
download=tải xuống==You can download lessons and watch them offline.
come across=tình cờ thấy=find by chance=I often come across useful videos when I'm looking for something else.
notification=thông báo=message=I turned off every notification while I was studying.
scroll through=lướt (điện thoại)==I usually scroll through the news at breakfast.
free of charge=miễn phí=free=Most of the lessons are free of charge.
addictive=gây nghiện==Short videos can be very addictive, so I set a time limit.
keep up with=theo kịp, cập nhật=follow=I use it to keep up with news from my school.`);

L("Describe a song or piece of music that is special to you.",
["👨‍👩‍👧 A song from your childhood=your mother or grandmother sang it", "🎓 A song from a school event=friends, a goodbye party", "💪 A song that gives you energy=before exams or sport", "🎹 A piece you can play=how you learned it"],
[["title and singer | type of music | fast or slow", "The song that is special to me is a Vietnamese folk song that my grandmother used to sing."],
 ["your age | where you were | who was with you", "I first heard it when I was about four, when she was putting me to sleep."],
 ["how many times a week | when and where | on your phone or live", "I don't listen to it often, only when I'm far from home or feeling sad."],
 ["a person or a memory | the words | how you feel when you hear it", "It's special because I can still hear my grandmother's voice in my head."]],
`lyrics=lời bài hát=words=The lyrics are simple, but they mean a lot to me.
catchy=dễ nhớ, bắt tai=easy to remember=The tune is so catchy that I sing it all day.
melody=giai điệu=tune=It has a slow and gentle melody.
bring back memories=gợi lại kỷ niệm=remind me of the past=Old songs always bring back memories of my childhood.
cheer me up=làm tôi vui lên=make me happy=When I'm sad, this song can cheer me up.
by heart=thuộc lòng==I know every word of it by heart.
sing along=hát theo==Everyone in the car started to sing along.
emotional=xúc động, đầy cảm xúc=full of feeling=It's a very emotional song about saying goodbye.`);

L("Describe a piece of good news you heard recently.",
["🏆 You or a friend passed or won something=an exam, a competition", "👶 News in your family=a baby, a wedding, a new job", "🏫 News from your school=a trip, a new library", "⚽ News on TV=the national team won"],
[["the news in one sentence | who it was about | why it was a surprise", "The good news was that my sister got a place at a university in Hanoi."],
 ["the day | phone, teacher, TV | what you were doing", "I heard it about two months ago, while we were having dinner."],
 ["the first person | how they reacted | on the phone or online", "I called my grandparents straight away, and they were so happy that they cried."],
 ["for you | for your family | what will change", "It was good news for me too, because now I have someone to stay with in Hanoi."]],
`over the moon=vui sướng vô cùng=extremely happy=When I heard the result, I was over the moon.
announce=thông báo, công bố=tell everyone=The head teacher is going to announce the winners on Monday.
unexpected=bất ngờ=surprising=The news was completely unexpected.
congratulate=chúc mừng==All our neighbours came to congratulate my sister.
can't believe my ears=không thể tin vào tai mình==I still can't believe my ears when I think about that phone call.
pay off=được đền đáp=bring good results=It's great to see her hard work pay off.
be proud of=tự hào về==My parents told me they would always be proud of me.
spread the news=lan truyền tin tức=tell people=My grandmother went next door to spread the news.`);

L("Describe a TV programme or video you learned something from.",
["🐘 A nature programme=animals, the sea, forests", "🍳 A cooking video=you tried the recipe", "🧪 A science or history video=a surprising fact", "💰 A life-skills video=money, study habits, first aid"],
[["title or type | who made it | the topic", "I'd like to talk about a TV programme about plastic in the sea."],
 ["when | TV, phone, at school | alone or with someone", "Our teacher showed it to us in a Biology lesson last term."],
 ["one or two facts | something you didn't know | how they explained it", "I learned that a plastic bag can stay in the sea for many years."],
 ["what you changed | who you told | why others should watch it", "It was useful because now I take my own bag whenever I go shopping."]],
`documentary=phim tài liệu==We watched a documentary about elephants in Dak Lak.
educational=mang tính giáo dục==Some cartoons are both funny and educational.
informative=nhiều thông tin bổ ích=useful=The video was short but very informative.
raise awareness of=nâng cao nhận thức về==Programmes like this raise awareness of plastic pollution.
episode=tập (phim, chương trình)=part=Each episode is about twenty minutes long.
presenter=người dẫn chương trình=host=The presenter explains difficult ideas in a simple way.
open my eyes to=giúp tôi nhận ra=make me understand=That video helped to open my eyes to a big problem.
eye-catching=bắt mắt=attractive=The pictures were so eye-catching that I kept watching.`);

// ===== Education =====
L("Describe your favourite subject at school.",
["🇬🇧 English or another language=songs, films, future plans", "🧮 Maths or Physics=solving problems", "🎨 Art, Music or PE=a break from hard subjects", "🌍 History or Geography=stories, maps, places"],
[["the subject | how many lessons a week | since when you have liked it", "My favourite subject is Geography, and we have two lessons a week."],
 ["name | personality | how they teach", "Our teacher is Mr Long, who has travelled to almost every province in Vietnam."],
 ["topics | activities in class | something you found surprising", "We learn about the weather, maps and how people live in different countries."],
 ["you are good at it | useful in life | the teacher or the lessons", "It's my favourite because I can use it to understand the news and plan my trips."]],
`compulsory=bắt buộc=that you must study=Maths is a compulsory subject for every student.
practical=thực tế, thực hành=hands-on=I prefer practical lessons to long lectures.
broaden my knowledge=mở rộng kiến thức của tôi=learn more=Reading about other countries helps to broaden my knowledge.
get good marks=đạt điểm cao=do well=I usually get good marks in English.
look forward to=mong chờ==I always look forward to Tuesday because we have Art.
solve problems=giải quyết vấn đề, giải bài==I like Physics because I enjoy trying to solve problems.
curious about=tò mò về=interested in=This subject makes me curious about the world.
group work=làm việc nhóm==We do a lot of group work, so the lessons are lively.`);

L("Describe a lesson you remember well.",
["🧪 An experiment=something surprising happened", "🎭 A role-play or a game=everyone laughed", "🌳 A lesson outside the classroom=a museum, the school garden", "😳 A lesson when you made a mistake=funny now!"],
[["the subject | the topic | who taught it", "The lesson I remember best was a Chemistry lesson about fire."],
 ["grade, month, time of day | the weather | how you felt that day", "It was in Grade 9, on a cold morning when everyone was sleepy."],
 ["first, then, after that | what the teacher did | what you did", "First, the teacher asked us to put on glasses, and then she started an experiment."],
 ["fun, different, surprising | what you still remember | how it changed your feelings", "I remember it well because it was the first time I understood why Chemistry is useful."]],
`experiment=thí nghiệm==We did an experiment with water, salt and an egg.
take notes=ghi chép=write things down=Nobody had to take notes, so we just listened.
discuss=thảo luận=talk about=The teacher asked us to discuss the question in groups.
textbook=sách giáo khoa==We closed the textbook and went out to the garden.
have fun=vui vẻ=enjoy yourself=You can learn a lot and have fun at the same time.
lively=sôi nổi=full of energy=It was the most lively lesson of the whole year.
stick in my mind=in sâu trong tâm trí tôi=stay in my memory=Some lessons stick in my mind for years.
volunteer to=xung phong=offer to=I was the first student to volunteer to go to the board.`);

L("Describe something you learned at school that is useful in your life.",
["🩹 First aid=how to help someone who is hurt", "💻 Computer skills=slides, typing, searching", "🗣️ Speaking in front of people=presentations", "🤝 Working in a team=group projects, sharing jobs"],
[["the skill or the fact | which subject | how it works", "The most useful thing I've learned at school is how to work in a team."],
 ["grade | teacher or activity | easy or difficult", "I learned it in Grade 10, when we had to do a science project in groups of five."],
 ["one real example | at home, at work, online | how often", "I used it last summer, when my cousins and I organised a party for our grandparents."],
 ["now | in the future | life without it", "It's useful because you have to work with other people in almost every job."]],
`life skill=kỹ năng sống==Cooking is an important life skill for everyone.
apply=áp dụng=use=I can apply what I learned in Maths when I go shopping.
come in handy=trở nên hữu ích=be useful=You never know when first aid will come in handy.
in an emergency=trong trường hợp khẩn cấp==Everybody should know what to do in an emergency.
manage my time=quản lý thời gian của tôi==I use a small notebook to manage my time.
teamwork=làm việc nhóm=working together=Good teamwork means listening to everyone.
in the real world=trong thực tế=in everyday life=Some school subjects are very useful in the real world.
remain calm=giữ bình tĩnh=stay calm=The most important thing is to remain calm and call for help.`);

L("Describe a school trip you went on.",
["🏛️ A museum or a historic place=what you saw and learned", "🏭 A factory, farm or craft village=how things are made", "🏖️ A beach or a national park=games, photos, nature", "🎓 A university visit=dreams about the future"],
[["the place | why the school chose it | how far it was", "The school trip I'd like to describe was to Bat Trang, a village famous for its pottery."],
 ["grade and month | your class or the whole school | how you travelled", "We went there in Grade 8 with about a hundred students and six teachers."],
 ["morning, afternoon | something you made or bought | lunch", "In the morning we watched people make bowls, and then we made our own."],
 ["no lessons! | friends | something you learned", "I enjoyed it because I made a cup with my own hands, and I still use it."]],
`go on a trip=đi chơi, đi tham quan==Our school lets every class go on a trip once a year.
tour guide=hướng dẫn viên du lịch==The tour guide told us some very funny stories.
exhibition=triển lãm=display=There was an exhibition of old farming tools.
packed lunch=bữa trưa mang theo==We ate a packed lunch under the trees.
souvenir=quà lưu niệm==I bought a small bowl as a souvenir for my mother.
hands-on experience=trải nghiệm thực hành==It was real hands-on experience, not just reading a book.
have a day off=có một ngày nghỉ==Everyone was happy to have a day off from lessons.
take group photos=chụp ảnh nhóm==We stopped at the gate to take group photos.`);

L("Describe a subject you would like to study in the future.",
["🧠 Psychology=how people think and feel", "💻 Computer science or AI=apps, robots, good jobs", "🩺 Medicine or nursing=helping people", "📈 Business or marketing=starting your own shop"],
[["the subject | where you could study it | is it popular?", "The subject I'd like to study in the future is Psychology."],
 ["a video, a book, a person | when | something that surprised you", "I became interested in it after I read a book about how memory works."],
 ["main topics | practical work | easy and difficult parts", "People who study it learn how we think, why we feel sad and how to help others."],
 ["a job you want | it suits you | how it could help people", "I'd like to study it because my friends often tell me their problems, and I want to help them better."]],
`major in=học chuyên ngành=specialise in=I'd like to major in Marketing at university.
degree=bằng đại học==You need a degree in medicine to become a doctor.
job prospects=triển vọng việc làm=chances of a good job=Computer science has very good job prospects.
suit=phù hợp với=be right for=I think this subject would suit me because I like helping people.
theory=lý thuyết==There is a lot of theory in the first year.
entrance exam=kỳ thi đầu vào==I have to pass a difficult entrance exam first.
fascinating=vô cùng thú vị=very interesting=I find the human brain fascinating.
in the long run=về lâu dài=in the end=It's hard work, but it will help me in the long run.`);
})();

// Sentence structures for the cards of each topic: [pattern, example] (2 simple, then 2 more advanced)
window.CARD_STRUCTS = {
  people: [
    ["I'd like to talk about ...", "I'd like to talk about my aunt, who overcame a poor childhood to become a doctor at the provincial hospital."],
    ["Past simple for the story", "We first met in 2019, when I joined the school's volunteer club, and we hit it off straight away."],
    ["The reason why I admire ... is that ...", "The reason why I admire her is that she never gives up, however tough things get."],
    ["What I remember most is ...", "What I remember most is how kind she was, especially when I was going through a rough patch."]
  ],
  places: [
    ["I'd like to talk about ...", "I'd like to talk about my aunt, who overcame a poor childhood to become a doctor at the provincial hospital."],
    ["Past simple for the story", "We first met in 2019, when I joined the school's volunteer club, and we hit it off straight away."],
    ["It's the kind of place where ...", "It's the kind of place where you completely lose track of time and forget about your worries."],
    ["Looking back, I realise that ...", "Looking back, I realise that the trip changed me – it made me far more independent and confident."]
  ],
  objects: [
    ["I'd like to talk about ...", "I'd like to talk about my aunt, who overcame a poor childhood to become a doctor at the provincial hospital."],
    ["Past simple for the story", "We first met in 2019, when I joined the school's volunteer club, and we hit it off straight away."],
    ["It's not ... that matters, but ...", "It's not the price that matters, but the memories attached to it, which is why I'd never part with it."],
    ["What I remember most is ...", "What I remember most is how kind she was, especially when I was going through a rough patch."]
  ],
  experiences: [
    ["I was + -ing when ...", "I was waiting for the bus when I noticed an elderly woman looking completely bewildered."],
    ["Past simple for the story", "We first met in 2019, when I joined the school's volunteer club, and we hit it off straight away."],
    ["Had I known ..., I would have ...", "Had I known it would pour down, I would have brought a raincoat instead of getting soaked to the skin."],
    ["Looking back, I realise that ...", "Looking back, I realise that the trip changed me – it made me far more independent and confident."]
  ],
  activities: [
    ["I've been + -ing for ...", "I've been playing the guitar for three years, and I'm finally confident enough to perform in front of my class."],
    ["I'd like to talk about ...", "I'd like to talk about my aunt, who overcame a poor childhood to become a doctor at the provincial hospital."],
    ["The more I ..., the more I ...", "The more I practise, the more I enjoy it, because I can actually see myself making progress."],
    ["Looking back, I realise that ...", "Looking back, I realise that the trip changed me – it made me far more independent and confident."]
  ],
  media: [
    ["I'd like to talk about ...", "I'd like to talk about my aunt, who overcame a poor childhood to become a doctor at the provincial hospital."],
    ["Past simple for the story", "We first met in 2019, when I joined the school's volunteer club, and we hit it off straight away."],
    ["What I liked most about it was ...", "What I liked most about it was the soundtrack, which perfectly captured the mood of every scene."],
    ["Looking back, I realise that ...", "Looking back, I realise that the trip changed me – it made me far more independent and confident."]
  ],
  education: [
    ["I'd like to talk about ...", "I'd like to talk about my aunt, who overcame a poor childhood to become a doctor at the provincial hospital."],
    ["Past simple for the story", "We first met in 2019, when I joined the school's volunteer club, and we hit it off straight away."],
    ["The reason why ... is that ...", "The reason why English is my favourite subject is that the lessons are never boring."],
    ["Looking back, I realise that ...", "Looking back, I realise that the trip changed me – it made me far more independent and confident."]
  ],
};
