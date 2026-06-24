document.getElementById("surveyForm").addEventListener("submit", function(e) {
    e.preventDefault();

    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let age = document.getElementById("age").value;
    let gender = document.getElementById("gender").value;
    let course = document.getElementById("course").value;
    let feedback = document.getElementById("feedback").value;

    document.getElementById("message").innerHTML = `
        <h3>Survey Response</h3>
        <p><b>Name:</b> ${name}</p>
        <p><b>Email:</b> ${email}</p>
        <p><b>Age:</b> ${age}</p>
        <p><b>Gender:</b> ${gender}</p>
        <p><b>Course:</b> ${course}</p>
        <p><b>Feedback:</b> ${feedback}</p>
    `;
});