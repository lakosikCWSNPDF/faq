const questions = document.querySelectorAll(".faq-question");

questions.forEach((question) => {
  question.addEventListener("click", () => {

    const answer = question.nextElementSibling;
    const icon = question.querySelector(".icon");

    const isOpen =
      question.getAttribute("aria-expanded") === "true";

    questions.forEach((item) => {
      item.setAttribute("aria-expanded", "false");

      item.nextElementSibling.classList.remove("active");
      item.nextElementSibling.hidden = true;

      item.querySelector(".icon").textContent = "+";
    });

    if (!isOpen) {
      question.setAttribute("aria-expanded", "true");

      answer.hidden = false;

      setTimeout(() => {
        answer.classList.add("active");
      }, 10);

      icon.textContent = "−";
    }
  });
});