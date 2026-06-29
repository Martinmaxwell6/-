let currentQuestionIndex = 0;
let scores = {
    "AETHERION": 0,
    "PYRONYX": 0,
    "SYLVARIS": 0,
    "THALASSIA": 0
};

function startQuiz() {
    document.querySelector('.intro').style.display = 'none';
    document.getElementById('quiz').style.display = 'block';
    showQuestion();
}

function showQuestion() {
    const questionElement = document.getElementById('question');
    const answersDiv = document.getElementById('answers');
    
    // Reset animations
    questionElement.style.animation = 'none';
    answersDiv.style.animation = 'none';
    void questionElement.offsetWidth; // Trigger reflow
    
    const questionData = questions[currentQuestionIndex];
    questionElement.innerText = questionData.question;
    questionElement.style.animation = 'fadeIn 0.5s ease-out';

    const questionImage = document.getElementById('questionImage');
    if (questionData.image) {
        questionImage.src = questionData.image;
        questionImage.style.display = 'block';
    } else {
        questionImage.style.display = 'none';
    }

    answersDiv.innerHTML = '';
    answersDiv.style.animation = 'fadeIn 0.6s ease-out';

    questionData.answers.forEach(answer => {
        const button = document.createElement('button');
        button.innerText = answer.text;
        button.classList.add('answer');
        button.onclick = () => selectAnswer(answer.house);
        answersDiv.appendChild(button);
    });

    // Update progress bar
    const progress = ((currentQuestionIndex + 1) / questions.length) * 100;
    document.getElementById('bar').style.width = progress + '%';
}

function selectAnswer(house) {
    scores[house]++;
    currentQuestionIndex++;

    if (currentQuestionIndex < questions.length) {
        showQuestion();
    } else {
        document.getElementById('bar').style.width = '100%';
        setTimeout(showResult, 300); // slight delay for progress bar to hit 100%
    }
}

function showResult() {
    document.getElementById('quiz').style.display = 'none';
    document.getElementById('result').style.display = 'block';

    // Find the house with the highest score
    let maxScore = -1;
    let winningHouse = '';

    for (const house in scores) {
        if (scores[house] > maxScore) {
            maxScore = scores[house];
            winningHouse = house;
        }
    }

    const winningHouseData = houses[winningHouse];
    document.getElementById('houseName').innerText = winningHouse;
    document.getElementById('houseDesc').innerText = winningHouseData.text;
    
    const resultImage = document.querySelector('#result .image-placeholder');
    if (resultImage) {
        resultImage.src = winningHouseData.image;
    }
}
