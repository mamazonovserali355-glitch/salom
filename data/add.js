

import { M1_TEST_01 } from "./m1-test-01.js";
import { M2_EASY_01 } from "./m2-easy-01.js";
import { M2_HARD_01 } from "./m2-hard-01.js";

window.SAT_ADAPTIVE_BANK = {
  module1: [M1_TEST_01],
  module2_easy: [M2_EASY_01],
  module2_hard: [M2_HARD_01]
};
import { AdaptiveSatRunner } from "./js/adaptive-test.js";

const container = document.getElementById("sat-app");
const statusBox = document.getElementById("sat-status");

const runner = new AdaptiveSatRunner({
  container,
  banks: {
    module1: [M1_TEST_01],
    module2_easy: [M2_EASY_01],
    module2_hard: [M2_HARD_01]
  },
  onModuleComplete(info) {
    if (info.nextModule) {
      statusBox.textContent = `${info.stage}: ${info.correct}/${info.total} -> ${info.nextModule} ga o'tdi`;
    } else {
      statusBox.textContent = `Yakunlandi (${info.stage}): ${info.correct}/${info.total}`;
    }
  }
});

runner.render();
window.SAT_ADAPTIVE_BANK = {
  module1: [M1_TEST_01],
  module2_easy: [M2_EASY_01],
  module2_hard: [M2_HARD_01]
};
