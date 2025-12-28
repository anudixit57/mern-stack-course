const quotes = [
    "The function of leadership is to produce more leaders, not more followers.",
    "Communication is the most important skill any leader can possess." ,
    "My jobs is not to be easy on people. My job is to make them better.",
    "The leader is one who, out of the clutter, brings simplicity… Out of discord, harmony… And out of difficult, opportunity.",
    "The ability to learm is the most important quality a leader can have." ,
    "You are stronger than your excuses.",
    "Discipline will take you places motivation can't.",
    "If you want something you’ve never had, you must be willing to do something you've never done.",
    "The struggle you’re in today is developing the strength you need for tomorrow.",
    "Your future is created by what you do today, not tomorrow.",
    "You don’t get results by wishing, you get results by working.",
    "Comfort zones are where dreams go to die.",
    "When you feel like quitting, remember why you started.",
    "Success requires replacement of excuses with effort.",
    "Make your actions louder than your words."

];


const button = document.querySelector('button');
const quote = document.querySelector('h1');

button.addEventListener('click',()=>{

    const index = Math.floor(Math.random()*15);
    quote.textContent = quotes[index];
});


