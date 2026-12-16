function isCorrectAnswer(questionObj, chosen) {
    const a = String(chosen ?? "").trim().replace(/\s+/g, "").toLowerCase();
    const b = String(questionObj.correct ?? "").trim().replace(/\s+/g, "").toLowerCase();
    if (a === b) return true;

    const toNum = (v) => {
        if (/^-?\d+\/-?\d+$/.test(v)) {
            const [num, den] = v.split("/").map(Number);
            return den !== 0 ? num / den : NaN;
        }
        return Number(v);
    };

    const na = toNum(a);
    const nb = toNum(b);
    return !Number.isNaN(na) && !Number.isNaN(nb) && Math.abs(na - nb) < 1e-3;
}

function startQuiz() {
    const sub = subjectsConfig[currentSubjectId];
    const set = sub.sets[currentSetIndex];

    if (sub.type === "vocab") {
        quizQuestions = shuffleArray(set.words).map(wordObj => {
            const wrongPool = allEnglishTranslations.filter(t => t !== wordObj.uz);
            const wrongOptions = shuffleArray(wrongPool).slice(0, 3);
            return {
                prompt: "Quyidagi so‘zning to‘g‘ri tarjimasini toping:",
                word: wordObj.en,
                type: "mcq",
                correct: wordObj.uz,
                options: shuffleArray([wordObj.uz, ...wrongOptions]),
                explanation: `${wordObj.en} — ${wordObj.uz}`
            };
        });
    } else {
        quizQuestions = shuffleArray(set.questions || []).map(item => ({
            prompt: item.type === "input"
                ? "Masalani yeching va javobni kiriting:"
                : "Masalani yeching va to‘g‘ri javobni tanlang:",
            word: item.q,
            type: item.type || "mcq",
            correct: item.correct,
            options: shuffleArray(item.options || []),
            explanation: item.explanation || "",
            topicId: item.topicId || set.id,
            topicName: item.topicName || set.name
        }));
    }

    if (!quizQuestions || quizQuestions.length === 0) {
        alert("Bu bo‘lim savollari hali yuklanmadi. sat-math-test.js faylini tekshiring.");
        stopTimer();
        showSubjectHome();
        return;
    }

    currentQIndex = 0;
    score = 0;
    userMistakes = [];
    switchView("quiz-view");
    startTimer();
    renderQuestion();
}

function renderQuestion() {
    const total = quizQuestions.length;
    const q = quizQuestions[currentQIndex];
    if (!q) return;

    document.getElementById("quiz-progress-text").innerText = `Savol: ${currentQIndex + 1} / ${total}`;
    document.getElementById("quiz-score-live").innerText = `To‘g‘ri: ${score}`;
    document.getElementById("progress-fill").style.width = `${(currentQIndex / total) * 100}%`;
    document.getElementById("question-prompt").innerText = q.prompt;
    document.getElementById("question-word").innerText = q.word;

    const pill = document.getElementById("question-topic-pill");
    if (q.topicName && currentSubjectId === "cert_mocks") {
        pill.style.display = "inline-block";
        pill.innerText = q.topicName;
    } else {
        pill.style.display = "none";
    }

    const optionsDiv = document.getElementById("options-container");
    optionsDiv.innerHTML = "";

    if (q.type === "input") {
        optionsDiv.innerHTML = `
            <div style="display:flex; gap:10px; align-items:center; flex-wrap:wrap; width:100%;">
                <input
                    type="text"
                    id="manual-question-input"
                    placeholder="Javobni kiriting (masalan: 25 yoki 0.25)"
                    style="padding:11px 14px; border:1px solid #cbd5e1; border-radius:8px; min-width:240px; font-size:1rem;"
                />
                <button type="button" class="btn btn-primary" id="submit-manual-answer-btn">Tekshirish</button>
            </div>
        `;
        const inputEl = document.getElementById("manual-question-input");
        const submitBtn = document.getElementById("submit-manual-answer-btn");

        const submitManual = () => {
            const val = inputEl.value.trim();
            if (!val) return;
            inputEl.disabled = true;
            submitBtn.disabled = true;
            handleAnswer(submitBtn, val, q);
        };

        submitBtn.onclick = submitManual;
        inputEl.onkeydown = (e) => {
            if (e.key === "Enter") submitManual();
        };
        inputEl.focus();
        return;
    }

    q.options.forEach(opt => {
        const btn = document.createElement("button");
        btn.className = "option-btn";
        btn.innerText = opt;
        btn.onclick = () => handleAnswer(btn, opt, q);
        optionsDiv.appendChild(btn);
    });
}

function handleAnswer(selectedBtn, chosen, questionObj) {
    const allBtns = document.querySelectorAll(".option-btn");
    allBtns.forEach(b => (b.disabled = true));

    const right = isCorrectAnswer(questionObj, chosen);

    if (right) {
        selectedBtn?.classList.add("correct");
        score++;
        document.getElementById("quiz-score-live").innerText = `To‘g‘ri: ${score}`;
    } else {
        selectedBtn?.classList.add("wrong");
        allBtns.forEach(b => {
            if (b.innerText === questionObj.correct) b.classList.add("correct");
        });
        userMistakes.push({
            question: questionObj.word,
            chosen: chosen,
            correct: questionObj.correct,
            explanation: questionObj.explanation,
            topicId: questionObj.topicId,
            topicName: questionObj.topicName
        });
    }

    setTimeout(() => {
        currentQIndex++;
        if (currentQIndex < quizQuestions.length) {
            renderQuestion();
        } else {
            finishQuiz();
        }
    }, 850);
}
