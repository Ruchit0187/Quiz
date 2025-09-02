let questions =[
  {
    question: "Which is the smallest continent in the world?",
    answer: [
      { text: "Asia", correct: false },
      { text: "Australiya", correct: true },
      { text: "Africa", correct: false },
      { text: "Arctic", correct: false }
    ]
  },
  {
    question: "Which planet is known as the Red Planet?",
    answer: [
      { text: "Earth", correct: false },
      { text: "Mars", correct: true },
      { text: "Jupiter", correct: false },
      { text: "Venus", correct: false }
    ]
  },
  {
    question: "Who wrote the play 'Romeo and Juliet'?",
    answer: [
      { text: "William Shakespeare", correct: true },
      { text: "Mark Twain", correct: false },
      { text: "Charles Dickens", correct: false },
      { text: "Leo Tolstoy", correct: false }
    ]
  },
  {
    question: "What is the capital of Japan?",
    answer: [
      { text: "Beijing", correct: false },
      { text: "Seoul", correct: false },
      { text: "Tokyo", correct: true },
      { text: "Bangkok", correct: false }
    ]
  },
  {
    question: "What is the chemical symbol for water?",
    answer: [
      { text: "O2", correct: false },
      { text: "H2O", correct: true },
      { text: "CO2", correct: false },
      { text: "NaCl", correct: false }
    ]
  },
  {
    question: "Which animal is known as the 'King of the Jungle'?",
    answer: [
      { text: "Tiger", correct: false },
      { text: "Lion", correct: true },
      { text: "Elephant", correct: false },
      { text: "Giraffe", correct: false }
    ]
  },
  {
    question: "Which gas do plants absorb from the atmosphere?",
    answer: [
      { text: "Oxygen", correct: false },
      { text: "Carbon Dioxide", correct: true },
      { text: "Nitrogen", correct: false },
      { text: "Hydrogen", correct: false }
    ]
  },
  {
    question: "How many continents are there in the world?",
    answer: [
      { text: "5", correct: false },
      { text: "6", correct: false },
      { text: "7", correct: true },
      { text: "8", correct: false }
    ]
  },
  {
    question: "What is the main source of energy for the Earth?",
    answer: [
      { text: "Wind", correct: false },
      { text: "Sun", correct: true },
      { text: "Coal", correct: false },
      { text: "Water", correct: false }
    ]
  },
  {
    question: "Which organ in the human body pumps blood?",
    answer: [
      { text: "Lungs", correct: false },
      { text: "Heart", correct: true },
      { text: "Liver", correct: false },
      { text: "Kidney", correct: false }
    ]
  }
];

const questionelement=document.getElementById("question");
const answerelement=document.getElementById("answer");
const next =document.getElementById("next");
const btn=document.querySelectorAll(".btn");
let current=0;
let score=0;

start()
function start(){
    current=0
    score=0
    showquestion();
}
function showquestion(){
    resetButton()
    let currentQuestion=questions[current];
    let questionNo=current+1
    questionelement.innerHTML=questionNo+"."+currentQuestion.question
    currentQuestion.answer.forEach((i)=>{
        const button=document.createElement("button");
        button.innerText=i.text;
        button.classList.add("btn")
        answerelement.appendChild(button);
        if(i.correct){
             button.dataset.correct=i.correct
        }
        button.addEventListener('click',selectAnswer)
    })
}
function resetButton(){
    next.style.display="none"
    while(answerelement.firstChild){
        answerelement.removeChild(answerelement.firstChild)
    }
}

function selectAnswer(e){
    let a=e.target;
    let correct=a.dataset.correct==='true';
    console.log(a.dataset.correct)
    if(correct){
        a.classList.add("correct");
        score++;
        console.log(a)
    }
    else{
        a.classList.add("incorrect");
    }
    Array.from(answerelement.children).forEach((i)=>{
        if(i.dataset.correct==="true"){
            i.classList.add("correct")
        }
        i.disabled=true;
    })
    next.style.display="block"
}

next.addEventListener("click",()=>{
    if(current<questions.length){
        handlenextbutton()
    }
    else{
        start()
    }
});


function handlenextbutton(){
    current++;
    if(current<questions.length){
        showquestion()
    }
    else{
        showScore();
    }
}

function showScore(){
    resetButton()
    questionelement.innerHTML=`Your Scored is ${score} out of ${questions.length}`
    next.innerHTML="Play Again"
    next.style.display="block"
}