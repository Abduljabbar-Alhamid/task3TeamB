// دالة لتوليد صوت "دينغ" إلكتروني
function playSound() {
  const context = new (window.AudioContext || window.webkitAudioContext)();
  const oscillator = context.createOscillator();
  const gainNode = context.createGain();

  oscillator.type = "sine"; // نوع الموجة الصوتية (ناعمة)
  oscillator.frequency.setValueAtTime(880, context.currentTime); // التردد (نغمة عالية)

  gainNode.gain.setValueAtTime(0.1, context.currentTime); // مستوى الصوت (خفيف)
  gainNode.gain.exponentialRampToValueAtTime(0.01, context.currentTime + 0.2);

  oscillator.connect(gainNode);
  gainNode.connect(context.destination);

  oscillator.start();
  oscillator.stop(context.currentTime + 0.2); // مدة الصوت قصيرة جداً (0.2 ثانية)
}
const stars = document.querySelectorAll(".star");
const text = document.getElementById("rating-text");
let savedRating = 0;

const labels = {
  0.5: "Terrible",
  1: "Bad",
  1.5: "Poor",
  2: "Fair",
  2.5: "Okay",
  3: "Decent",
  3.5: "Good",
  4: "Great",
  4.5: "Excellent",
  5: "Perfect",
};

function update(val) {
  stars.forEach((s) => {
    const v = parseFloat(s.dataset.value);
    s.classList.remove("active", "half");
    if (v <= val) s.classList.add("active");
    else if (v - 0.5 === val) {
      s.classList.add("active");
      s.classList.add("half");
    }
  });
  text.innerText = labels[val] || "Rate Us";
}

stars.forEach((s) => {
  s.onmousemove = (e) => {
    let val = parseFloat(s.dataset.value);
    if (e.offsetX < 15) val -= 0.5; // تحديد النصف
    update(val);
  };
  s.onclick = (e) => {
    playSound(); // تشغيل الصوت
    let val = parseFloat(s.dataset.value);
    if (e.offsetX < 15) val -= 0.5;
    savedRating = val;

    // إذا كان التقييم 4.5 أو 5، نجعل النجوم تهتز
    if (val >= 4.5) {
      stars.forEach((star) => {
        star.classList.add("animate-shake");
        // إزالة الكلاس بعد انتهاء الحركة (300ms) لكي نتمكن من تشغيلها مرة أخرى
        setTimeout(() => star.classList.remove("animate-shake"), 300);
      });
    }
  };
});

document.getElementById("star-widget").onmouseleave = () => update(savedRating);
