const movingImg = document.querySelectorAll(".moving--img img");const imgBtnContainer = document.getElementById("imgbtncontainer");
const movingImgContainer = document.querySelector(".moving--img");
const loginBtn = document.querySelector(".login--btn");
const hiddenContainer = document.querySelector(".show--form");
const closeLogin = document.querySelector(".close--login");
const loginForm = document.querySelector(".login--form");
// nav
const sectionOne = document.getElementById("sectionOne");
const sectionTwo = document.getElementById("sectionTwo");

let navBarCreated = false;

//
loginForm.addEventListener("submit", function (e) {
	e.preventDefault();
});
// slider
let index = 0;
let v = 1;
movingImg.forEach(function (_, i) {
	const dot = document.createElement("span");
	dot.addEventListener("click", () => slider(i));
	imgBtnContainer.appendChild(dot);
});
const dots = document.querySelectorAll(".img--btn--container span");
console.log(dots);
dots[0].classList.add("active");

function slider(i) {
	index = i;
	movingImgContainer.style.transform = `translateX(-${index * 400}px)`;
	dots.forEach((dot) => dot.classList.remove("active"));

	dots[index].classList.add("active");

	// console.log(index);
}
setInterval(() => {
	index = (index + 1) % movingImg.length;
	slider(index);
}, 5000);
hiddenContainer.classList.remove("show--form");
//login button
function clickLogin() {
	// alert("login button clicked");
	hiddenContainer.style.display = "flex";
	hiddenContainer.classList.add("show--form");
}

loginBtn.addEventListener("click", clickLogin);
closeLogin.addEventListener("click", function closeLgn() {
	hiddenContainer.classList.remove("show--form");

	setTimeout(() => (hiddenContainer.style.display = "none"), 3000);
});
//create fixed navbar

window.addEventListener("scroll", function windCreated() {
	const navRect = sectionOne.getBoundingClientRect();
	// console.log(navRect.bottom);
	if (navRect.bottom <= 140 && !navBarCreated) {
		const navBar = document.createElement("div");
		navBar.id = "navBar";

		navBar.innerHTML = `<div class="nav---container"><a href="#home" ">Home</a>
      <a href="#about" >About</a>
      <a href="#contact">Contact</a></div>`;
		sectionOne.after(navBar);
		navBarCreated = true;
		console.log("fully disappeared");
		// sectionTwo.style.marginTop = "100px";
	}
	if (navRect.bottom > 140 && navBarCreated) {
		const navbar = document.getElementById("navBar");
		if (navbar) {
			// Fade out first
			navbar.style.opacity = "0";
			navbar.addEventListener("transitionend", () => navbar.remove(), { once: true });
		}
		navBarCreated = false;
		console.log(" not fully disappeared");
	}
});
// remove navbar
