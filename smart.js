// أولاً: تغيير خلفية المنيو عند السكرول
window.addEventListener("scroll", function () {
  const navbar = document.querySelector(".navbar");
  if (window.scrollY > 50) {
    navbar.style.background = "#0b0b0b"; // لون غامق لما تنزل
    navbar.style.padding = "15px 60px"; // تصغير المساحة شوية
    navbar.style.boxShadow = "0 5px 20px rgba(0,0,0,0.5)";
  } else {
    navbar.style.background = "transparent"; // ترجع شفافة فوق
    navbar.style.padding = "30px 60px";
    navbar.style.boxShadow = "none";
  }
});

// ثانياً: حركة ظهور الكروت واحد ورا التاني
const observerOptions = {
  threshold: 0.2,
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = "1";
      entry.target.style.transform = "translateY(0)";
    }
  });
}, observerOptions);

// نطبق الحركة على كل كارت
document.querySelectorAll(".service-card").forEach((card) => {
  card.style.opacity = "0"; // نخفيهم في الأول
  card.style.transform = "translateY(50px)"; // ننزله تحت شوية
  card.style.transition = "all 0.6s ease-out";
  observer.observe(card);
});
const modal = document.getElementById("contactModal");
const closeBtn = document.querySelector(".close-btn");

// أي زرار مكتوب عليه Contact Us يشغل المودال
document.querySelectorAll(".btn-contact, .explore-btn").forEach((btn) => {
  btn.onclick = function (e) {
    e.preventDefault();
    modal.style.display = "block";
  };
});

// قفل المودال لما ندوس على X
closeBtn.onclick = function () {
  modal.style.display = "none";
};

// قفل المودال لما ندوس في أي حتة بره الصندوق
window.onclick = function (event) {
  if (event.target == modal) {
    modal.style.display = "none";
  }
};

// رسالة تأكيد عند الإرسال
document.getElementById("contactForm").onsubmit = function (e) {
  e.preventDefault();
  alert("Thank you! Egyptian Container Co. team will contact you soon.");
  modal.style.display = "none";
};
