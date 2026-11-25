
const quizQuestions = [
    {
        question: "What is the capital of India?",
        answer: "new delhi"
    },
    {
        question: "Which planet is called the Red Planet?",
        answer: "mars"
    },
    {
        question: "Which language makes websites interactive?",
        answer: "javascript"
    },
    {
        question: "What is 10 + 5?",
        answer: "15"
    },
    {
        question: "How many colours are there in a rainbow?",
        answer: "7"
    }
];


function showConfetti() {
    const colors = ["red", "blue", "green", "yellow", "pink", "purple"];

    for (let i = 0; i < 50; i++) {
        let confetti = document.createElement("div");

        confetti.style.position = "fixed";
        confetti.style.left = Math.random() * 100 + "vw";
        confetti.style.top = "-10px";
        confetti.style.width = "10px";
        confetti.style.height = "10px";
        confetti.style.backgroundColor =
            colors[Math.floor(Math.random() * colors.length)];

        confetti.style.zIndex = "9999";
        confetti.style.pointerEvents = "none";

        document.body.appendChild(confetti);

        confetti.animate(
            [
                { transform: "translateY(0) rotate(0deg)", opacity: 1 },
                {
                    transform: "translateY(100vh) rotate(720deg)",
                    opacity: 0
                }
            ],
            {
                duration: 3000,
                easing: "ease-out"
            }
        );

        setTimeout(() => {
            confetti.remove();
        }, 3000);
    }
}

function runQuiz() {
    let score = 0;

    alert("Welcome to Brain Booster Quiz!\n\nLet's test your knowledge!");

    for (let i = 0; i < quizQuestions.length; i++) {
        let userAnswer = prompt(
            "Question " + (i + 1) + " of " +
            quizQuestions.length + "\n\n" +
            quizQuestions[i].question
        );

        if (userAnswer === null) {
            alert("Quiz cancelled. See you next time!");
            return;
        }

        userAnswer = userAnswer.toLowerCase().trim();

        if (userAnswer === quizQuestions[i].answer) {
            score++;

            alert("Correct Answer!\nYou're doing great!");
        } else {
            alert(
                "Oops! Not quite.\n\n" +
                "Correct answer: " +
                quizQuestions[i].answer
            );
        }
    }

    let percentage = (score / quizQuestions.length) * 100;

    alert(
        "QUIZ COMPLETED!\n\n" +
        "Your Score: " + score + " / " +
        quizQuestions.length + "\n\n" +
        "Accuracy: " + percentage + "%\n\n" +
        "Keep learning and keep shining!"
    );
}

runQuiz();
