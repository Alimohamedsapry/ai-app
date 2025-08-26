document.addEventListener("DOMContentLoaded", () => {
  console.log("✅ الموقع جاهز");
});

document.getElementById("contactForm")?.addEventListener("submit", function(e) {
  e.preventDefault();
  const name = document.getElementById("name").value;
  alert("شكراً " + name + "، رسالتك وصلت ✅");
});