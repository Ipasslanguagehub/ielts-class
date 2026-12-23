// IELTS Speaking Part 1 and Part 2 topics and questions (speaking.html). Also read by the teacher page and assign.js
// so each topic can be set as homework. Copied from Roll & Speak (Part 3 left out).
(function(){
const P1_TOPICS = [
{id:'work-study', name:'Work or studies', text:`1. Do you work or are you a student?
2. What do you like most about your studies or your job?
3. Is there anything you find difficult about it?
4. Why did you choose this subject or this job?
5. What would you like to do in the future?`},
{id:'hometown', name:'Hometown', text:`1. Where is your hometown?
2. What do you like most about your hometown?
3. Is your hometown a good place for young people? Why?
4. How has your hometown changed in recent years?
5. Would you like to live there in the future?`},
{id:'home', name:'Home', text:`1. Do you live in a house or an apartment?
2. Which room do you spend the most time in? Why?
3. What would you like to change about your home?
4. Who do you live with?
5. Do you plan to live in the same place for a long time?`},
{id:'daily-routine', name:'Daily routine', text:`1. What is your daily routine like?
2. Are you a morning person or a night person?
3. What is the busiest part of your day?
4. Is your routine on weekends different from weekdays?
5. Would you like to change anything about your routine?`},
{id:'food', name:'Food', text:`1. What kind of food do you like to eat?
2. Do you prefer eating at home or eating out?
3. Can you cook? What can you make?
4. Is there any food you didn't like as a child but like now?
5. What is a popular dish in your country?`},
{id:'music', name:'Music', text:`1. What kind of music do you like?
2. When do you usually listen to music?
3. Have you ever learned to play a musical instrument?
4. Do you prefer listening to music alone or with friends?
5. Has your taste in music changed since you were a child?`},
{id:'reading', name:'Reading', text:`1. Do you like reading?
2. What kind of books do you usually read?
3. Do you prefer paper books or e-books? Why?
4. Did you read a lot when you were a child?
5. Do you think people read less now than in the past?`},
{id:'weather', name:'Weather', text:`1. What is the weather usually like in your hometown?
2. What is your favourite kind of weather? Why?
3. Does the weather affect your mood?
4. What do you usually do on rainy days?
5. Would you like to live in a place with a different climate?`},
{id:'free-time', name:'Free time', text:`1. What do you usually do in your free time?
2. Do you have more free time now than when you were younger?
3. Do you prefer spending free time alone or with other people?
4. Is there a new hobby you would like to try?
5. How do you usually spend your weekends?`},
{id:'friends', name:'Friends', text:`1. Do you have many friends?
2. How often do you meet your friends?
3. What do you usually do together?
4. Do you prefer having a few close friends or many friends?
5. Is it easy to make new friends where you live?`},
{id:'phones', name:'Mobile phones', text:`1. How often do you use your mobile phone?
2. What do you mostly use your phone for?
3. Could you live without your phone for a day?
4. When did you get your first mobile phone?
5. Do you think people spend too much time on their phones?`},
{id:'shopping-p1', name:'Shopping', text:`1. Do you like shopping?
2. Do you prefer shopping online or in shops?
3. Who do you usually go shopping with?
4. What was the last thing you bought?
5. Do you ever buy things you don't really need?`},
{id:'sports', name:'Sports', text:`1. Did you do any sport when you were younger? (Why/Why not?)
2. Have you ever supported a sports team? (Why/Why not?)
3. Do you enjoy watching sports? (Why/Why not?)
4. Do you think there is too much sport on television in your country? (Why/Why not?)`},
{id:'gifts', name:'Giving gifts', text:`1. Do you like to choose gifts to give someone?
2. When do you often give gifts to someone?
3. Did you give anyone handmade gifts?
4. Do you prefer giving luxury gifts or gifts made by hand?
5. What gift have you received recently?`},
];

const P2_TOPICS = [
{id:'people', name:'People', text:`Describe a person who has influenced you.
- who this person is
- how you know this person
- what this person has done
and explain why this person has influenced you.

Describe a teacher you remember well.
- who this teacher was
- what subject he or she taught
- what this teacher was like
and explain why you remember this teacher.

Describe a friend you enjoy spending time with.
- who this friend is
- how you met
- what you usually do together
and explain why you enjoy spending time with this friend.

Describe a famous person you would like to meet.
- who this person is
- why this person is famous
- what you would do if you met this person
and explain why you would like to meet him or her.

Describe an older person you admire.
- who this person is
- how you know this person
- what he or she is like
and explain why you admire this person.`},
{id:'places', name:'Places', text:`Describe a place you like to go to relax.
- where it is
- how often you go there
- what you do there
and explain why it helps you relax.

Describe a city you have visited.
- which city it was
- when you went there
- what you did there
and explain what you liked or did not like about it.

Describe a park or garden you enjoy visiting.
- where it is
- what it looks like
- what people do there
and explain why you enjoy going there.

Describe a place you would like to visit in the future.
- where it is
- how you learned about it
- what you would do there
and explain why you would like to go there.

Describe a building you find interesting.
- where it is
- what it looks like
- what it is used for
and explain why you find it interesting.`},
{id:'objects', name:'Objects', text:`Describe something you own that is important to you.
- what it is
- how you got it
- how often you use it
and explain why it is important to you.

Describe a gift you gave to someone.
- what the gift was
- who you gave it to
- why you chose it
and explain how the person felt about the gift.

Describe a piece of technology you find useful.
- what it is
- when you started using it
- what you use it for
and explain why it is useful to you.

Describe a book you have enjoyed reading.
- what the book is about
- when you read it
- why you chose it
and explain why you enjoyed it.

Describe something you bought that you were happy with.
- what it was
- where you bought it
- how much it cost
and explain why you were happy with it.

Describe a gift that you recently gave to others.
- when it happened
- who you gave it to
- what gift you gave to the person
and explain why you gave this gift to others.

Describe a gift you have received recently.
- what the gift was
- who gave it to you
- when and why you received it
and explain how you felt about receiving this gift.`},
{id:'experiences', name:'Experiences', text:`Describe a time when you helped someone.
- who you helped
- when and where it happened
- how you helped this person
and explain how you felt about helping.

Describe a happy event from your childhood.
- what the event was
- when it happened
- who was with you
and explain why it made you happy.

Describe a time when you learned something new.
- what you learned
- when and how you learned it
- who helped you
and explain why it was useful for you.

Describe a journey you remember well.
- where you went
- how you travelled
- who you went with
and explain why you remember this journey.

Describe a time when you were very busy.
- when it was
- what you had to do
- how you managed your time
and explain how you felt at that time.

Describe a live sports event you watched and liked.
- what it was
- when and where you watched it
- who you watched it with
and explain why you liked it.`},
{id:'activities', name:'Activities and hobbies', text:`Describe a hobby you enjoy.
- what the hobby is
- when you started it
- how often you do it
and explain why you enjoy it.

Describe a sport or exercise you like doing.
- what it is
- where and when you do it
- who you do it with
and explain why you like it.

Describe a skill you would like to learn.
- what the skill is
- how you would learn it
- how long it might take
and explain why you want to learn it.

Describe something you do to stay healthy.
- what you do
- when you started doing it
- how often you do it
and explain how it helps your health.

Describe an outdoor activity you did with other people.
- what the activity was
- where and when you did it
- who you did it with
and explain why you enjoyed it.`},
{id:'media', name:'Media and entertainment', text:`Describe a film you enjoyed watching.
- what the film was
- when and where you watched it
- what it was about
and explain why you enjoyed it.

Describe a website or app you often use.
- what it is
- how you found it
- what you use it for
and explain why you like using it.

Describe a song or piece of music that is special to you.
- what it is
- when you first heard it
- how often you listen to it
and explain why it is special to you.

Describe a piece of good news you heard recently.
- what the news was
- when and how you heard it
- who you told about it
and explain why it was good news for you.

Describe a TV programme or video you learned something from.
- what it was about
- when and where you watched it
- what you learned from it
and explain why it was useful for you.`},
{id:'education', name:'Education', text:`Describe your favourite subject at school.
- what it is
- who teaches it
- what you learn in it
and explain why it is your favourite subject.

Describe a lesson you remember well.
- what subject it was
- when you had it
- what happened in the lesson
and explain why you remember it well.

Describe something you learned at school that is useful in your life.
- what it is
- when and how you learned it
- how you have used it
and explain why it is useful for you.

Describe a school trip you went on.
- where you went
- when you went and who went with you
- what you did there
and explain why you enjoyed it.

Describe a subject you would like to study in the future.
- what it is
- how you became interested in it
- what people learn in this subject
and explain why you would like to study it.`},
];
window.SPEAK_P1 = P1_TOPICS; window.SPEAK_P2 = P2_TOPICS;
// The questions of a topic as a list of strings (Part 1: each question; Part 2: each cue card's first line).
// Same reading as parseQs in speaking.html. The teacher picks questions by their place in this list (homework "speak:p1:<topic>~0.2.4").
window.SPEAK_QS = function(part, text){
  const out = [];
  for(const raw of String(text || '').split('\n')){
    const s = raw.trim(); if(!s) continue;
    if(part === 2){
      if(/^[A-Z][.)]\s+/.test(s) && !/[?.]\s*$/.test(s)) continue;
      if(/^[-•*–]\s*/.test(s) || /^and\s/i.test(s) || /^you should say:?$/i.test(s)) continue;
      out.push(s.replace(/^\d+[.)]\s*/, ''));
    } else {
      if(/^[A-Z][.)]\s+/.test(s) && !/\?\s*$/.test(s)) continue;
      out.push(s.replace(/^\d+[.)]\s*/, ''));
    }
  }
  return out;
};
})();
