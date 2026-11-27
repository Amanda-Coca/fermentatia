// ==============================
// 1. MENIUL PENTRU TELEFON
// ==============================

const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

menuToggle.addEventListener("click", () => {

    navLinks.classList.toggle("active");

    const isOpen = navLinks.classList.contains("active");

    menuToggle.setAttribute("aria-expanded", isOpen);

});


// Închide meniul după selectarea unei secțiuni

document.querySelectorAll(".nav-links a").forEach(link => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("active");

        menuToggle.setAttribute("aria-expanded", "false");

    });

});


// ==============================
// 2. ANUL AUTOMAT DIN SUBSOL
// ==============================

const yearElement = document.getElementById("year");

yearElement.textContent = new Date().getFullYear();


// ==============================
// 3. NAVIGARE CU TASTATURA
// ==============================

document.addEventListener("keydown", (event) => {

    if (event.key === "Escape") {

        navLinks.classList.remove("active");

        menuToggle.setAttribute("aria-expanded", "false");

    }

});

// LABORATOR VIRTUAL - SIMULAREA FERMENTATIEI

const temperature = document.getElementById("temperature");
const sugar = document.getElementById("sugar");
const yeast = document.getElementById("yeast");

const temperatureValue = document.getElementById("temperatureValue");
const sugarValue = document.getElementById("sugarValue");
const yeastValue = document.getElementById("yeastValue");

const activityValue = document.getElementById("activityValue");
const activityCircle = document.getElementById("activityCircle");
const activityStatus = document.getElementById("activityStatus");

const co2Value = document.getElementById("co2Value");
const labExplanation = document.getElementById("labExplanation");

const resetLab = document.getElementById("resetLab");

function calculateFermentation() {

    const temp = Number(temperature.value);
    const sugarAmount = Number(sugar.value);
    const yeastAmount = Number(yeast.value);

    temperatureValue.textContent = temp;
    sugarValue.textContent = sugarAmount;
    yeastValue.textContent = yeastAmount;

    // Factorul temperaturii
    let temperatureFactor;

    if (temp < 30) {
        temperatureFactor = Math.max(0.05, (temp - 5) / 25);
    } else {
        temperatureFactor = Math.max(0, 1 - (temp - 30) / 25);
    }

    // Factorul concentratiei de zahar
    let sugarFactor;

    if (sugarAmount === 0) {
        sugarFactor = 0;
    } else if (sugarAmount <= 70) {
        sugarFactor = 0.3 + (sugarAmount / 70) * 0.7;
    } else {
        sugarFactor = Math.max(
            0.35,
            1 - ((sugarAmount - 70) / 80) * 0.65
        );
    }

    // Factorul cantitatii de drojdie
    const yeastFactor = Math.min(1, yeastAmount / 5);

    // Activitatea relativa
    let activity = Math.round(
        temperatureFactor * sugarFactor * yeastFactor * 100
    );

    activity = Math.max(0, Math.min(100, activity));

    // Actualizarea rezultatelor
    activityValue.textContent = activity + "%";

    activityCircle.style.background =
        `conic-gradient(#36d6c3 ${activity * 3.6}deg, #243741 0deg)`;

    co2Value.textContent = activity;

    // Interpretarea rezultatelor
    let status;
    let explanation;

    if (sugarAmount === 0) {

        status = "Lipsă de substrat";
        explanation =
            "Drojdia nu are suficient zahăr disponibil pentru a susține " +
            "fermentația alcoolică. În lipsa substratului, producerea " +
            "etanolului și a dioxidului de carbon este puternic limitată.";

    } else if (temp >= 50) {

        status = "Temperatură foarte ridicată";
        explanation =
            "Temperatura este prea ridicată pentru drojdia utilizată. " +
            "Proteinele și enzimele celulare pot fi afectate, iar " +
            "activitatea microorganismelor scade considerabil.";

    } else if (temp >= 40) {

        status = "Activitate redusă";
        explanation =
            "Temperatura ridicată poate afecta funcționarea enzimelor " +
            "și viabilitatea celulelor de drojdie. Procesul de fermentație " +
            "devine mai puțin eficient.";

    } else if (activity >= 75) {

        status = "Activitate optimă";
        explanation =
            "Condițiile alese sunt favorabile fermentației. Drojdia " +
            "dispune de substrat, iar enzimele sale pot participa " +
            "eficient la transformarea zaharurilor în etanol și CO₂.";

    } else if (activity >= 40) {

        status = "Activitate moderată";
        explanation =
            "Fermentația are loc, dar unul sau mai mulți parametri " +
            "limitează viteza procesului. Modificarea temperaturii sau " +
            "a concentrației de zahăr poate influența rezultatul.";

    } else if (activity > 0) {

        status = "Activitate scăzută";
        explanation =
            "Drojdia prezintă o activitate redusă. Temperatura, " +
            "cantitatea de substrat sau numărul celulelor disponibile " +
            "nu oferă condiții favorabile unei fermentații intense.";

    } else {

        status = "Activitate aproape absentă";
        explanation =
            "Parametrii experimentului nu permit desfășurarea eficientă " +
            "a fermentației în condițiile simulate.";
    }

    activityStatus.textContent = status;
    labExplanation.textContent = explanation;
}

// Actualizare la modificarea oricarui parametru
temperature.addEventListener("input", calculateFermentation);
sugar.addEventListener("input", calculateFermentation);
yeast.addEventListener("input", calculateFermentation);

// Resetarea experimentului
resetLab.addEventListener("click", function() {

    temperature.value = 30;
    sugar.value = 50;
    yeast.value = 5;

    calculateFermentation();
});

// Calcul initial
calculateFermentation();

// TEST INTERACTIV FERMENTA

const quizQuestions = [
    {
        question: "Ce tip de microorganism realizează frecvent fermentația alcoolică?",
        answers: [
            "Bacteriile acetice",
            "Drojdia de panificație",
            "Mucegaiurile",
            "Bacteriile lactice"
        ],
        correct: 1,
        explanation: "Drojdia de panificație, cunoscută științific sub numele de Saccharomyces cerevisiae, transformă zaharurile în etanol și dioxid de carbon."
    },
    {
        question: "Care sunt produșii principali ai fermentației alcoolice?",
        answers: [
            "Acid lactic și apă",
            "Oxigen și glucoză",
            "Etanol și dioxid de carbon",
            "Acid acetic și hidrogen"
        ],
        correct: 2,
        explanation: "Fermentația alcoolică transformă glucoza în etanol și CO₂, cu obținerea unei cantități mici de energie."
    },
    {
        question: "Ce enzimă transformă piruvatul în acetaldehidă?",
        answers: [
            "Lactat dehidrogenaza",
            "Alcool dehidrogenaza",
            "Piruvat decarboxilaza",
            "Amilaza"
        ],
        correct: 2,
        explanation: "Piruvat decarboxilaza elimină o moleculă de CO₂ din piruvat și formează acetaldehidă."
    },
    {
        question: "Care este produsul caracteristic fermentației lactice?",
        answers: [
            "Etanolul",
            "Acidul lactic",
            "Acidul acetic",
            "Metanul"
        ],
        correct: 1,
        explanation: "În fermentația lactică, piruvatul este transformat în lactat prin acțiunea lactat dehidrogenazei."
    },
    {
        question: "Ce rol are acidul lactic în obținerea iaurtului?",
        answers: [
            "Crește pH-ul laptelui",
            "Transformă proteinele în zahăr",
            "Scade pH-ul și favorizează coagularea cazeinei",
            "Elimină toate microorganismele"
        ],
        correct: 2,
        explanation: "Acidificarea laptelui destabilizează micelele de cazeină și favorizează formarea texturii specifice iaurtului."
    },
    {
        question: "De ce este diferit procesul acetic de fermentația alcoolică?",
        answers: [
            "Nu implică microorganisme",
            "Necesită oxigen pentru oxidarea etanolului",
            "Produce exclusiv acid lactic",
            "Are loc numai la temperaturi foarte ridicate"
        ],
        correct: 1,
        explanation: "Procesul acetic este o oxidare aerobă a etanolului, realizată de bacterii acetice, nu o fermentație propriu-zisă în sens biochimic strict."
    },
    {
        question: "Ce enzimă participă la transformarea etanolului în acetaldehidă?",
        answers: [
            "Alcool dehidrogenaza",
            "Lactat dehidrogenaza",
            "Celulaza",
            "Invertaza"
        ],
        correct: 0,
        explanation: "Alcool dehidrogenaza catalizează oxidarea etanolului la acetaldehidă."
    },
    {
        question: "Care dintre următoarele produse este obținut prin fermentație alcoolică?",
        answers: [
            "Iaurtul",
            "Oțetul",
            "Pâinea",
            "Murăturile în saramură"
        ],
        correct: 2,
        explanation: "Drojdia produce CO₂ în aluat, iar gazul formează bule care contribuie la creșterea volumului pâinii."
    }
];

let currentQuestion = 0;
let quizPoints = 0;
let questionAnswered = false;

const questionCounter = document.getElementById("questionCounter");
const quizScore = document.getElementById("quizScore");
const quizProgress = document.getElementById("quizProgress");
const questionText = document.getElementById("questionText");
const quizAnswers = document.getElementById("quizAnswers");
const quizFeedback = document.getElementById("quizFeedback");
const nextQuestion = document.getElementById("nextQuestion");

const quizBox = document.getElementById("quizBox");
const quizResult = document.getElementById("quizResult");

function displayQuestion() {

    questionAnswered = false;

    const question = quizQuestions[currentQuestion];

    questionCounter.textContent =
        `Întrebarea ${currentQuestion + 1} din ${quizQuestions.length}`;

    quizScore.textContent = `Scor: ${quizPoints} puncte`;

    quizProgress.style.width =
        `${((currentQuestion + 1) / quizQuestions.length) * 100}%`;

    questionText.textContent = question.question;

    quizAnswers.innerHTML = "";

    quizFeedback.textContent = "";

    nextQuestion.disabled = true;

    nextQuestion.textContent =
        currentQuestion === quizQuestions.length - 1
            ? "Vezi rezultatul"
            : "Următoarea întrebare";

    question.answers.forEach((answer, index) => {

        const button = document.createElement("button");

        button.className = "quiz-answer";
        button.textContent = answer;

        button.addEventListener("click", () => {
            checkAnswer(index, button);
        });

        quizAnswers.appendChild(button);
    });
}

function checkAnswer(selectedIndex, selectedButton) {

    if (questionAnswered) return;

    questionAnswered = true;

    const question = quizQuestions[currentQuestion];

    const allButtons = quizAnswers.querySelectorAll(".quiz-answer");

    allButtons.forEach(button => {
        button.disabled = true;
    });

    const isCorrect = selectedIndex === question.correct;

    if (isCorrect) {

        quizPoints++;

        selectedButton.classList.add("correct");

        quizFeedback.innerHTML =
            `<strong>Răspuns corect!</strong> ${question.explanation}`;

    } else {

        selectedButton.classList.add("incorrect");

        allButtons[question.correct].classList.add("correct");

        quizFeedback.innerHTML =
            `<strong>Răspuns greșit.</strong> ${question.explanation}`;
    }

    quizScore.textContent = `Scor: ${quizPoints} puncte`;

    nextQuestion.disabled = false;
}

function showQuizResult() {

    quizBox.hidden = true;
    quizResult.hidden = false;

    const percentage = Math.round(
        (quizPoints / quizQuestions.length) * 100
    );

    document.getElementById("finalScore").textContent =
        `${quizPoints}/${quizQuestions.length}`;

    let title;
    let message;

    if (percentage === 100) {

        title = "Performanță excelentă!";
        message =
            "Ai răspuns corect la toate întrebările! Demonstrezi o " +
            "înțelegere foarte bună a proceselor fermentative și a " +
            "mecanismelor enzimatice.";

    } else if (percentage >= 75) {

        title = "Foarte bine!";
        message =
            "Ai acumulat cunoștințe solide despre fermentație. " +
            "Mai sunt doar câteva detalii pe care le poți aprofunda.";

    } else if (percentage >= 50) {

        title = "Rezultat bun!";
        message =
            "Ai înțeles o parte importantă din informații. " +
            "Recitește explicațiile și încearcă din nou!";

    } else {

        title = "Mai avem de explorat!";
        message =
            "Nu te descuraja! Revino la secțiunile proiectului, " +
            "recitește explicațiile și încearcă din nou.";
    }

    document.getElementById("resultTitle").textContent = title;
    document.getElementById("resultMessage").textContent = message;
}

nextQuestion.addEventListener("click", () => {

    if (!questionAnswered) return;

    if (currentQuestion < quizQuestions.length - 1) {

        currentQuestion++;
        displayQuestion();

    } else {

        showQuizResult();
    }
});

document.getElementById("restartQuiz").addEventListener("click", () => {

    currentQuestion = 0;
    quizPoints = 0;

    quizResult.hidden = true;
    quizBox.hidden = false;

    displayQuestion();
});

// Pornirea testului
displayQuestion();