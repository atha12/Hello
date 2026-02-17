document.addEventListener('DOMContentLoaded', () => {
    const yesBtn = document.getElementById('yes-btn');
    const noBtn = document.getElementById('no-btn');
    const questionPage = document.getElementById('question-page');
    const answerPage = document.getElementById('answer-page');

    // Button Hover Effects
    noBtn.addEventListener('mouseover', () => {
        noBtn.textContent = "yes because there is no other option";
        noBtn.style.transform = "scale(1.1) rotate(5deg)";
        noBtn.style.backgroundColor = "#ffcccc";
    });

    noBtn.addEventListener('mouseout', () => {
        noBtn.textContent = "No";
        noBtn.style.transform = "scale(1) rotate(0deg)";
        noBtn.style.backgroundColor = "";
    });

    yesBtn.addEventListener('mouseover', () => {
        yesBtn.textContent = "Heck yes";
        yesBtn.style.transform = "scale(1.2)";
    });

    yesBtn.addEventListener('mouseout', () => {
        yesBtn.textContent = "Yes";
        yesBtn.style.transform = "scale(1)";
    });

    // Page Transition
    const showAnswerPage = () => {
        questionPage.style.opacity = '0';
        questionPage.style.transform = 'scale(0.9)';
        
        setTimeout(() => {
            questionPage.classList.add('hidden');
            answerPage.classList.remove('hidden');
            
            // Trigger reflow for transition
            void answerPage.offsetWidth; 
            
            answerPage.style.opacity = '1';
            answerPage.style.transform = 'scale(1)';
            
            // Trigger confetti if we had it, for now just the pure joy of the gallery
        }, 500);
    };

    yesBtn.addEventListener('click', showAnswerPage);
    noBtn.addEventListener('click', showAnswerPage); // Even 'No' leads to Yes logic!
});
