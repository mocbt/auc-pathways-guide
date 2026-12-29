const recommendations = {
  declared: {
    kicker: "You're on a declared path",
    title: "Keep checking in as you go.",
    copy: "Review your degree plan with your academic advisor and ask how to make the most of your major."
  },
  undeclared: {
    kicker: "You're exploring",
    title: "Curiosity is a good starting point.",
    copy: "Make a shortlist of subjects you want to explore, then ask an advisor which courses fit your options."
  },
  unsure: {
    kicker: "It's okay to be unsure",
    title: "Start with one conversation.",
    copy: "Ask your academic advisor how to check your current status and what choices you have from here."
  }
};

const result = document.querySelector("#path-result");
const kicker = document.querySelector("#result-kicker");
const title = document.querySelector("#result-title");
const copy = document.querySelector("#result-copy");

document.querySelectorAll('input[name="path"]').forEach((input) => {
  input.addEventListener("change", (event) => {
    const recommendation = recommendations[event.target.value];
    kicker.textContent = recommendation.kicker;
    title.textContent = recommendation.title;
    copy.textContent = recommendation.copy;
    result.hidden = false;
  });
});
