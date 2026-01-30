function analyzeResume() {
    const resumeText = document.getElementById("resume").value.toLowerCase();
    const jobText = document.getElementById("jobDesc").value.toLowerCase();

    if (!resumeText || !jobText) {
        alert("Please paste both resume and job description.");
        return;
    }

    const resumeWords = resumeText.split(/\W+/);
    const jobWords = [...new Set(jobText.split(/\W+/))];

    let matched = [];
    let missing = [];

    jobWords.forEach(word => {
        if (word.length > 2) {
            if (resumeWords.includes(word)) {
                matched.push(word);
            } else {
                missing.push(word);
            }
        }
    });

    const matchPercent = Math.round((matched.length / jobWords.length) * 100);

    document.getElementById("match").innerText = matchPercent + "%";

    const missingList = document.getElementById("missingSkills");
    missingList.innerHTML = "";
    missing.slice(0, 10).forEach(skill => {
        const li = document.createElement("li");
        li.innerText = skill;
        missingList.appendChild(li);
    });

    document.getElementById("suggestions").innerText =
        "Try adding the missing skills and relevant keywords from the job description into your resume.";
}
