
document.addEventListener("DOMContentLoaded", function () {

  const toggle = document.getElementById("assistant-toggle");
  const panel = document.getElementById("assistant-panel");
  const close = document.getElementById("assistant-close");
  const input = document.getElementById("assistant-input");
  const send = document.getElementById("assistant-send");
  const messages = document.getElementById("assistant-messages");

  if (!panel || !input || !send || !messages) {
    return;
  }

  // Open assistant
  if (toggle) {
    toggle.addEventListener("click", function () {
      panel.classList.toggle("open");
      input.focus();
    });
  }

  // Close assistant
  if (close) {
    close.addEventListener("click", function () {
      panel.classList.remove("open");
    });
  }

  // Add a message to the chat
  function addMessage(message, sender) {
    const messageElement = document.createElement("div");

    messageElement.className = "assistant-message " + sender;
    messageElement.textContent = message;

    messages.appendChild(messageElement);
    messages.scrollTop = messages.scrollHeight;
  }

  // Generate portfolio-related responses
  function getResponse(question) {
    const q = question.toLowerCase();

    if (q.includes("hello") || q.includes("hi") || q.includes("hey")) {
      return "Hello! Welcome to Cathrine's portfolio. What would you like to know?";
    }

    if (q.includes("name") || q.includes("about") || q.includes("who")) {
      return "Cathrine is a B.Tech Artificial Intelligence and Data Science student at P.S.R. Engineering College, graduating in 2027.";
    }

    if (q.includes("skill") || q.includes("technical")) {
      return "Cathrine's technical skills include Java, Python, C, SQL, HTML, CSS, JavaScript, Machine Learning basics, OpenCV, MediaPipe and Power BI.";
    }

    if (q.includes("project")) {
      return "Cathrine has worked on projects including TrustXAI, Telecom Retention System, AquaWeed AI, Hand Tracking System and Eye Blink Detection.";
    }

    if (q.includes("intern") || q.includes("experience")) {
      return "Cathrine has internship experience in Java with AI integration, Data Analytics, AI, Full Stack Development, Data Science and Web Development.";
    }

    if (q.includes("education") || q.includes("college") || q.includes("degree")) {
      return "Cathrine is pursuing B.Tech in Artificial Intelligence and Data Science at P.S.R. Engineering College, with graduation expected in 2027.";
    }

    if (q.includes("contact") || q.includes("email") || q.includes("hire")) {
      return "You can contact Cathrine at cathrinelivi95@gmail.com or connect through LinkedIn: linkedin.com/in/cathrine-r-6bab32309.";
    }

    if (q.includes("github") || q.includes("code")) {
      return "You can explore Cathrine's work on GitHub: github.com/Cathrine246.";
    }

    if (q.includes("certificate") || q.includes("training")) {
      return "Cathrine has completed training and learning programs in Java, DSA, MySQL, Groovy, MERN, Prompt Engineering, SQL and Data Analytics.";
    }

    if (q.includes("achievement") || q.includes("award") || q.includes("badminton")) {
      return "Cathrine has secured third place in Anna University Chennai Zonal Badminton and participated in hackathons and coding competitions.";
    }

    return "Thanks for your question! You can explore the About, Skills, Projects and Experience sections of this portfolio, or contact Cathrine directly at cathrinelivi95@gmail.com.";
  }

  // Send a message
  function sendMessage() {
    const question = input.value.trim();

    if (!question) {
      return;
    }

    addMessage(question, "user");
    input.value = "";

    const response = getResponse(question);

    setTimeout(function () {
      addMessage(response, "bot");
    }, 300);
  }

  send.addEventListener("click", sendMessage);

  input.addEventListener("keydown", function (event) {
    if (event.key === "Enter") {
      sendMessage();
    }
  });

});
