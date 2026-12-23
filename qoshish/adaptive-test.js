const LETTERS = ["A", "B", "C", "D"];

function normalizeAnswer(val) {
  return String(val ?? "")
    .trim()
    .toLowerCase()
    .replace(/\s+/g, "");
}

function parseNumericOrFraction(val) {
  const s = normalizeAnswer(val);
  if (/^-?\d+\/-?\d+$/.test(s)) {
    const [n, d] = s.split("/").map(Number);
    return d === 0 ? NaN : n / d;
  }
  const num = Number(s);
  return Number.isFinite(num) ? num : NaN;
}

export class AdaptiveSatRunner {
  constructor({ container, banks, onModuleComplete }) {
    this.container = container;
    this.banks = banks; // { module1: [...], module2_easy: [...], module2_hard: [...] }
    this.onModuleComplete = onModuleComplete;
    this.currentModule = "module1";
    this.variantIndex = 0;
    this.answers = {};
    this.currentIndex = 0;
  }

  getCurrentTest() {
    return this.banks[this.currentModule][this.variantIndex];
  }

  selectAnswer(qId, value) {
    this.answers[qId] = value;
  }

  scoreCurrentTest() {
    const test = this.getCurrentTest();
    let correct = 0;

    for (const item of test.questions) {
      const userVal = this.answers[item.id];
      if (item.answer == null) continue;

      if (item.type === "mcq") {
        if (normalizeAnswer(userVal) === normalizeAnswer(item.answer)) {
          correct++;
        }
      } else {
        const uNum = parseNumericOrFraction(userVal);
        const aNum = parseNumericOrFraction(item.answer);
        const match =
          (!Number.isNaN(uNum) && !Number.isNaN(aNum) && Math.abs(uNum - aNum) < 1e-6) ||
          normalizeAnswer(userVal) === normalizeAnswer(item.answer);
        if (match) correct++;
      }
    }

    return { correct, total: test.questions.length };
  }

  finishCurrentModule() {
    const result = this.scoreCurrentTest();

    if (this.currentModule === "module1") {
      const nextModule = result.correct > 17 ? "module2_hard" : "module2_easy";
      this.currentModule = nextModule;
      this.answers = {};
      this.currentIndex = 0;
      this.onModuleComplete?.({ stage: "module1", ...result, nextModule });
      this.render();
      return { ...result, nextModule };
    }

    this.onModuleComplete?.({ stage: this.currentModule, ...result, nextModule: null });
    return { ...result, nextModule: null };
  }

  render() {
    const test = this.getCurrentTest();
    const q = test.questions[this.currentIndex];
    const saved = this.answers[q.id] ?? "";

    this.container.innerHTML = `
      <div class="sat-card">
        <div class="sat-meta">${test.title} — Savol ${this.currentIndex + 1} / ${test.questions.length}</div>
        <h3 class="sat-q">${q.q}</h3>
        <div class="sat-body">
          ${
            q.type === "mcq"
              ? q.options
                  .map((opt, idx) => {
                    const letter = LETTERS[idx];
                    const checked = saved === letter ? "checked" : "";
                    return `
                      <label class="sat-opt">
                        <input type="radio" name="q_${q.id}" value="${letter}" ${checked} />
                        <span><strong>${letter})</strong> ${opt}</span>
                      </label>
                    `;
                  })
                  .join("")
              : `<input type="text" class="sat-input" placeholder="Javob (masalan: 9, -1/8, 5.5)" value="${saved}" />`
          }
        </div>
        <div class="sat-actions">
          <button id="prevBtn" ${this.currentIndex === 0 ? "disabled" : ""}>Oldingi</button>
          ${
            this.currentIndex < test.questions.length - 1
              ? `<button id="nextBtn">Keyingi</button>`
              : `<button id="submitBtn">Modulni yakunlash</button>`
          }
        </div>
      </div>
    `;

    this.container.querySelectorAll(`input[name="q_${q.id}"]`).forEach((el) => {
      el.addEventListener("change", () => this.selectAnswer(q.id, el.value));
    });

    const inputEl = this.container.querySelector(".sat-input");
    if (inputEl) {
      inputEl.addEventListener("input", () => this.selectAnswer(q.id, inputEl.value));
    }

    this.container.querySelector("#prevBtn")?.addEventListener("click", () => {
      this.currentIndex--;
      this.render();
    });

    this.container.querySelector("#nextBtn")?.addEventListener("click", () => {
      this.currentIndex++;
      this.render();
    });

    this.container.querySelector("#submitBtn")?.addEventListener("click", () => {
      this.finishCurrentModule();
    });
  }
}