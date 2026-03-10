const form = document.getElementById('registrationForm');
const feedback = document.getElementById('feedback');

form.addEventListener('submit', function (event) {
    event.preventDefault(); 
    validateForm();
});

function showError(message) {
    feedback.innerText = message;
    feedback.style.color = 'red';
}

function showSuccess(message, summary = '') {
    feedback.innerHTML = `
    <div style="color: green;">${message}</div>
    <div style="color: purple; ">
    <pre style="font-family: inherit; white-space: pre-wrap;">${summary}</pre>
    </div>`;
    
}

function validateForm() {
    const fullname = document.getElementById('fullName').value.trim();
    const bday = document.getElementById('bday').value.trim();
    const gender = document.querySelector('input[name="gender"]:checked');
    const religion = document.getElementById('religion').value;
    const sources = document.querySelectorAll('input[type="checkbox"]:checked');

    if (fullname === '') {
        showError('Full name is required.');
        return;
    }

    if (!bday) {
        showError('Please enter your date of birth.');
        return;
    }

    if (!gender) {
        showError('Please choose your gender.');
        return;
    }

    if (religion === '') {
        showError('Please choose a religion.');
        return;
    }

    if (sources.length === 0) {
        showError('Please choose at least one option.');
        return;
    }

    let sourceList = "";
    sources.forEach((source) => {
        sourceList += `- ${source.value}\n`;
    });

    const summaryText = `
=== Summary ===
Full name: ${fullname}
Date of Birth: ${bday}
Gender: ${gender.value}
Religion: ${religion}
Information Source:
${sourceList}`;

    showSuccess('Thanks for your submission!', summaryText);
}
