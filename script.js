const messages = [
  {
    main: "فيه حاجات... حتى النار مش بتقدر تمحيها",
    sub: "وتفضل ذكرى في القلب بتفضل عايشة جواه.",
    loly: "يا لولي... في حاجات بتفضل محفورة مهما عدى الوقت."
  },
  {
    main: "فى كلام أعمق من إنه يتقال بصوت عالي",
    sub: "يكفي إنه يتكتب بهدوء في اللحظة الصح.",
    loly: "ولولي ليه في الكلام مكانة خاصة دايماً."
  },
  {
    main: "اللي بيسكن التفاصيل الصغيرة... صعب يروح",
    sub: "حتى بعد ما الوقت يعدي والصفحات تتقفل.",
    loly: "يا لولي... فى حكايات مش بتخلص بسهولة."
  },
  {
    main: "أحياناً الصدق محتاج شجاعة خطوة واحدة",
    sub: "قبل ما اللحظة تفوت وتبقى مجرد احتمال.",
    loly: "يا لولي عارفة إن الكلمة الحلوة بتوصل من غير تكلف."
  }
];

let index = 0;
const heartBtn = document.getElementById("heartBtn");
const quoteBox = document.getElementById("quoteBox");
const mainLine = document.getElementById("mainLine");
const subLine = document.getElementById("subLine");
const lolyLine = document.getElementById("lolyLine");

function spawnSparks(x, y) {
  for (let i = 0; i < 6; i++) {
    const spark = document.createElement("span");
    spark.className = "spark";
    spark.textContent = i % 2 === 0 ? "♥" : "✦";
    const offsetX = (Math.random() - 0.5) * 90;
    const offsetY = (Math.random() - 0.5) * 30;
    spark.style.left = `${x + offsetX}px`;
    spark.style.top = `${y + offsetY}px`;
    document.body.appendChild(spark);
    setTimeout(() => spark.remove(), 1100);
  }
}

heartBtn.addEventListener("click", (e) => {
  spawnSparks(e.clientX, e.clientY);
  quoteBox.classList.add("fade-out");

  setTimeout(() => {
    index = (index + 1) % messages.length;
    mainLine.textContent = messages[index].main;
    subLine.textContent = messages[index].sub;
    lolyLine.textContent = messages[index].loly;
    quoteBox.classList.remove("fade-out");
  }, 350);
});