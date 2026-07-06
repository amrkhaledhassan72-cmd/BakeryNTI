// تأثير التمرير للقائمة (Nav scroll effect)
const navbar = document.getElementById("navbar");
window.addEventListener("scroll", () => {
  navbar.classList.toggle("scrolled", window.scrollY > 30);
});

// قائمة الجوال (Mobile menu)
function toggleMenu() {
  document.getElementById("navLinks").classList.toggle("open");
}

// إغلاق القائمة عند الضغط على أي رابط
document.querySelectorAll(".nav-links a").forEach((a) => {
  a.addEventListener("click", () =>
    document.getElementById("navLinks").classList.remove("open")
  );
});

// تأثير ظهور العناصر عند التمرير (Scroll reveal)
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((e, i) => {
      if (e.isIntersecting) {
        setTimeout(() => e.target.classList.add("visible"), i * 100);
      }
    });
  },
  { threshold: 0.12 }
);

document
  .querySelectorAll(".reveal")
  .forEach((el) => observer.observe(el));

// وظيفة إرسال النموذج (Form submit)
function submitForm() {
  const name = document.getElementById("name").value.trim();
  if (!name) {
    alert("من فضلك أدخل اسمك.");
    return;
  }
  alert("شكراً " + name + "! وصلت رسالتك وسنتواصل معك قريباً 🎉");
}