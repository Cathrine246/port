const assistantPanel = document.getElementById("assistant-panel");
const launcher = document.getElementById("assistant-launcher");
const closeAssistant = document.getElementById("assistant-close");
const messages = document.getElementById("assistant-messages");
function setAssistant(open) {
  assistantPanel.classList.toggle("open", open);
  assistantPanel.setAttribute("aria-hidden", String(!open));
  launcher.setAttribute("aria-expanded", String(open));
  if (open) document.getElementById("assistant-question").focus();
}
launcher.addEventListener("click", () => setAssistant(!assistantPanel.classList.contains("open")));
closeAssistant.addEventListener("click", () => setAssistant(false));
function addMessage(text, type) {
  const bubble = document.createElement("div");
  bubble.className = "assistant-bubble " + type;
  bubble.textContent = text;
  messages.appendChild(bubble);
  messages.scrollTop = messages.scrollHeight;
}
function answerQuestion(question) {
  const q = question.toLowerCase();
  if (/intern|experience|company/.test(q)) return "Cathrine's internship experience includes CodeBind (Web Development), Techvolt Software (Data Science), Stellaraa (Full Stack Development), Novitech (AI), Gen Data Tech (Data Analytics) and a current Campus Connect internship at Surya Informatics Solutions in Java with AI Integration.";
  if (/project|work|built/.test(q)) return "Featured projects: TrustXAI (explainable AI for financial fraud detection), Telecom Retention System (Random Forest churn prediction), AquaWeed AI (AI + IoT seaweed monitoring), Hand Tracking, Eye Blink Detection, Clinic Management System and Loyalty Tracker Website.";
  if (/skill|technology|programming|language/.test(q)) return "Cathrine's listed skills include Java, Python, C, JavaScript, HTML, CSS, React basics, SQL, MySQL, OpenCV, MediaPipe, Power BI and MS Office. This list reflects the portfolio and should be updated as skills grow.";
  if (/education|college|degree|graduate/.test(q)) return "Cathrine is an Artificial Intelligence and Data Science student at P.S.R. Engineering College, expected to graduate in 2027.";
  if (/contact|email|phone|linkedin|github/.test(q)) return "You can contact Cathrine at cathrinelivi95@gmail.com, call +91 97896 17855, or connect through LinkedIn (linkedin.com/in/cathrine-r-6bab32309) and GitHub (github.com/Cathrine246).";
  if (/certificate|training|learn/.test(q)) return "Professional training includes LeSuccess (Java, DSA, MySQL and Groovy), Novitech MERN roadmap and LinkedIn Learning courses in Prompt Engineering, SQL, Data Analytics Foundations, AI Project Management and Effective Communication.";
  if (/hello|hi|hey/.test(q)) return "Hello! You can ask me about Cathrine's projects, technical skills, internships, education or contact details.";
  return "I can answer questions about Cathrine's projects, skills, internships, education, training and contact details. Try asking: “Tell me about your projects” or “What internships have you completed?”";
}
document.getElementById("assistant-form").addEventListener("submit", event => {
  event.preventDefault();
  const input = document.getElementById("assistant-question");
  const question = input.value.trim();
  if (!question) return;
  addMessage(question, "user");
  addMessage(answerQuestion(question), "bot");
  input.value = "";
});
document.querySelectorAll(".assistant-suggestions button").forEach(button => button.addEventListener("click", () => {
  const question = button.dataset.question;
  addMessage(question, "user");
  addMessage(answerQuestion(question), "bot");
}));
