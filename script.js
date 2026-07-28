const studyTips = [
    {
        title: "Create a Schedule",
        description: "Choose specific days and times for studying.",
        details: "A regular schedule can make studying feel more manageable."
    },
    {
        title: "Remove Distractions",
        description: "Put away anything that may interrupt your focus.",
        details: "Turn off unnecessary notifications and organize your study area."
    },
    {
        title: "Take Breaks",
        description: "Take short breaks during long study sessions.",
        details: "A five-minute break can help you return with better focus."
    },
    {
        title: "Review Your Notes",
        description: "Review class notes soon after learning new information.",
        details: "Regular review can help move information into long-term memory."
    }
];

const studentProfile = {
    name: "Akinya",
    goal: "Complete assignments successfully",
    favoriteSubject: "Web Development"
};

const studentName = document.getElementById("student-name");
const welcomeMessage = document.querySelector("#welcome-message");
const motivationButton = document.getElementById("motivation-button");
const tipsContainer = document.getElementById("tips-container");
const tipMessage = document.getElementById("tip-message");
const studyForm = document.getElementById("study-form");
const nameInput = document.getElementById("name");
const subjectInput = document.getElementById("subject");
const studyTimeInput = document.getElementById("study-time");
const savedPlan = document.getElementById("saved-plan");

studentName.textContent = `Student: ${studentProfile.name}`;

document.getElementById("student-goal").textContent =
    `Goal: ${studentProfile.goal}`;

document.getElementById("student-subject").textContent =
    `Favorite subject: ${studentProfile.favoriteSubject}`;

studyTips.forEach(function(tip, index) {
    const tipCard = document.createElement("article");

    tipCard.classList.add("tip-card");

    tipCard.innerHTML = `
        <h3>${tip.title}</h3>
        <p>${tip.description}</p>
        <button type="button" data-tip-index="${index}">
            Learn More
        </button>
    `;

    tipsContainer.appendChild(tipCard);
});

motivationButton.addEventListener("click", function() {
    welcomeMessage.textContent =
        "You are capable of learning difficult things. Keep going!";

    motivationButton.textContent = "Motivation Displayed";
});

tipsContainer.addEventListener("click", function(event) {
    const clickedButton = event.target.closest("[data-tip-index]");

    if (!clickedButton) {
        return;
    }

    const tipIndex = Number(clickedButton.dataset.tipIndex);
    const selectedTip = studyTips[tipIndex];

    tipMessage.textContent =
        `${selectedTip.title}: ${selectedTip.details}`;
});

nameInput.addEventListener("focus", function() {
    nameInput.placeholder = "Enter your first name";
});

nameInput.addEventListener("blur", function() {
    nameInput.placeholder = "";
});

studyForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const enteredName = nameInput.value.trim();
    const enteredSubject = subjectInput.value.trim();
    const enteredStudyTime = studyTimeInput.value;

    const studyPlan = {
        name: enteredName,
        subject: enteredSubject,
        time: enteredStudyTime
    };

    localStorage.setItem("studyPlan", JSON.stringify(studyPlan));

    displayStudyPlan(studyPlan);

    studyForm.reset();
});

function displayStudyPlan(plan) {
    savedPlan.textContent =
        `${plan.name} plans to study ${plan.subject} for ` +
        `${plan.time} minutes.`;
}

const storedStudyPlan = localStorage.getItem("studyPlan");

if (storedStudyPlan !== null) {
    const retrievedStudyPlan = JSON.parse(storedStudyPlan);
    displayStudyPlan(retrievedStudyPlan);
}

const browserLanguage = navigator.language;
const browserWidth = window.innerWidth;

document.getElementById("language-information").textContent =
    `Browser language: ${browserLanguage}`;

document.getElementById("screen-information").textContent =
    `Current browser window width: ${browserWidth} pixels`;

/*
Reflection

1. Which JavaScript feature was easiest for you to use?
The easiest JavaScript feature for me to use was selecting elements with
getElementById because I could select an element by using its unique ID.

2. Which JavaScript feature was most challenging?
The most challenging feature was event delegation because I had to understand
how the click event moves from a child element to its parent container.

3. How did you use events in your project?
I used click events to display motivation and study tip information. I used
focus and blur events on the name input. I also used a submit event to process
the study plan form.

4. How did you use storage in your project?
I used localStorage to save the user's study plan. The stored plan is retrieved
and displayed when the user returns to or refreshes the page.
*/