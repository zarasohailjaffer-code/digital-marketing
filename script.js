document.getElementById("heroBtn").addEventListener("click", function () {
document.getElementById("contact").scrollIntoView({
behavior: "smooth"
});
});

document.getElementById("navBtn").addEventListener("click", function () {
document.getElementById("contact").scrollIntoView({
behavior: "smooth"
});
});

document.getElementById("contactForm").addEventListener("submit", function (e) {
e.preventDefault();
alert("Thank You! Your message has been sent successfully.");
this.reset();
});