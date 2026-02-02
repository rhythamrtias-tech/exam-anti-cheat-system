document.addEventListener("DOMContentLoaded", function () {

    let warnings = 0;
    const maxWarnings = 3;
    let examTime = 5 * 60;
    let examActive = true;

    let lastViolationTime = 0;
    const COOLDOWN = 1000;

    const warningMsg = document.createElement("p");
    warningMsg.style.color = "red";
    warningMsg.style.fontWeight = "bold";
    document.querySelector(".container").prepend(warningMsg);

    // correct answers
    const answers = {
        q1: "b",
        q2: "b",
        q3: "a",
        q4: "b",
        q5: "b"
    };

    // ---------------- TIMER ----------------
    const timer = setInterval(() => {
        if (!examActive) return;

        let min = Math.floor(examTime / 60);
        let sec = examTime % 60;

        document.getElementById("timer").innerText =
            `${min}:${sec < 10 ? "0" + sec : sec}`;

        examTime--;

        if (examTime < 0) submitExam();
    }, 1000);

    // ---------------- TAB SWITCH ----------------
    document.addEventListener("visibilitychange", () => {
        if (document.hidden) handleViolation("Tab switched or browser minimized");
    });

    // ---------------- WINDOW BLUR ----------------
    window.addEventListener("blur", () => {
        handleViolation("Window lost focus");
    });

    // ---------------- DISABLE RIGHT CLICK ----------------
    document.addEventListener("contextmenu", e => e.preventDefault());

    // ---------------- VIOLATION HANDLER ----------------
    function handleViolation(reason) {
        if (!examActive) return;

        const now = Date.now();
        if (now - lastViolationTime < COOLDOWN) return;

        lastViolationTime = now;
        warnings++;
        document.getElementById("warnings").innerText = warnings;

        warningMsg.innerText = `⚠ Warning ${warnings}/3: ${reason}`;

        let log = document.getElementById("log");
        let li = document.createElement("li");
        li.innerText = reason;
        log.appendChild(li);

        if (warnings >= maxWarnings) submitExam();
    }

    // ---------------- SUBMIT EXAM ----------------
    window.submitExam = function () {
        if (!examActive) return;
        examActive = false;

        clearInterval(timer);

        let score = 0;

        for (let q in answers) {
            let selected = document.querySelector(`input[name="${q}"]:checked`);
            if (selected && selected.value === answers[q]) {
                score++;
            }
        }

        document.getElementById("score").innerText = score;

        alert(`Exam Submitted!\nYour Score: ${score}/5`);
        window.location.href = "index.html";
    };

});
