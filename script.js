function toggleDropdown(event) {
    event.preventDefault();

    let dropdown = event.target.parentElement;
    let content = dropdown.querySelector(".dropdown-content");

    content.classList.toggle("show");
}
/* Close when clicking outside */

window.onclick = function(e) {

if(!e.target.matches('.dropdown-btn')){

let dropdowns = document.querySelectorAll(".dropdown-content");

dropdowns.forEach(menu => {
menu.classList.remove("show");
});

}

}
function toggleRates(event){
    event.preventDefault();

    const menu = document.getElementById("ratesDropdown");

    if(menu.style.display === "block"){
        menu.style.display = "none";
    }else{
        menu.style.display = "block";
    }
}
function toggleDropdown(event) {
    event.preventDefault();

    let dropdown = event.target.parentElement;
    let content = dropdown.querySelector(".dropdown-content");

    content.classList.toggle("show");
}




const slides = document.querySelectorAll('.slide');
const dots = document.querySelectorAll('.dot');

let currentIndex = 0;

function showSlide(index) {
  slides.forEach((slide, i) => {
    slide.style.display = (i === index) ? 'block' : 'none';
  });

  dots.forEach((dot, i) => {
    dot.classList.toggle('active', i === index);
  });
}
   


const data = [
  {
    img: "image10.png",
    text: "Complimentary airport rides via Careem app. Mastercard World Elite & World benefits available."
  },
  {
    img: "image21.png",
    text: "Get 20% instant discount (up to AED 14) on grocery and food orders once a month on the Talabat app. Use promo code “MASTERCARD” at checkout."
  },
  {
    img: "image22.png",
    text: "Access up to 1,200 Airport lounges worldwide with Mastercard Travel Pass app."
  },
  {
    img: "image23.png",
    text: "Enjoy instant discounts once a month when using Carrefour app/website until 30th Sep 2026.Mastercard World Elite: AED 60 discount on eligible purchases of AED 300 or more, using code MA60.Mastercard World: AED 40 discount on eligible purchases of AED 250 or more, using code MA40."
  },
  {
    img: "image24.png",
    text: "Spend in the local currency overseas and shop online globally with multi-currency Debit Card access."
  }
];

function changeBenefit(index) {

  document.getElementById("benefitImg").src = data[index].img;
  document.getElementById("benefitContent").innerHTML = `
    <p>${data[index].text}</p>
    <p class="terms">T&C’s apply.</p>
    <button class="learn-btn">Learn More</button>
  `;

  document.querySelectorAll(".item").forEach(i => i.classList.remove("active"));
  document.querySelectorAll(".item")[index].classList.add("active");
}


showSlide(currentIndex);

setInterval(() => {
  currentIndex++;
  if (currentIndex >= slides.length) {
    currentIndex = 0;
  }
  showSlide(currentIndex);
}, 2000); 
  const toggleBtn = document.getElementById("toggleBtn");
  const extraCard = document.querySelector(".market-card-extra");

  toggleBtn.addEventListener("click", () => {
    if (extraCard.style.display === "block") {
      extraCard.style.display = "none";
      toggleBtn.textContent = "View More";
    } else {
      extraCard.style.display = "block";
      toggleBtn.textContent = "View Less";
    }
  });

  const tabs = document.querySelectorAll('.tab');
  const cards = document.querySelectorAll('.blog-cards');

  tabs.forEach(tab => {
    tab.addEventListener('click', e => {
      e.preventDefault();

      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');

      cards.forEach(c => c.style.display = 'none');

      const target = document.querySelector(tab.getAttribute('href'));
      if (target) target.style.display = 'grid';
    });
  });



/*form page section*/
document.getElementById("formSection").addEventListener("submit",function(e){

e.preventDefault();

let fname=document.getElementById("firstname");
let lname=document.getElementById("lastname");
let mobile=document.getElementById("mobile");
let email=document.getElementById("email");
let nation=document.getElementById("nationality");

let namePattern=/^[A-Za-z]+$/;
let mobilePattern=/^[0-9]{10}$/;
let emailPattern=/^[^ ]+@[^ ]+\.[a-z]{2,3}$/;

let valid=true;

/* First Name */

if(fname.value.trim()===""){

document.getElementById("fnameError").innerText="Please enter your first name";
document.getElementById("fnamePopup").style.display="block";
fname.classList.add("input-error");
valid=false;

}
else if(!namePattern.test(fname.value)){
document.getElementById("fnameError").innerText="Only letters allowed";
fname.classList.add("input-error");
valid=false;

}else{

document.getElementById("fnameError").innerText="";
document.getElementById("fnamePopup").style.display="none";
fname.classList.remove("input-error");

}

/* Last Name */

if(lname.value.trim()===""){

document.getElementById("lnameError").innerText="Please Enter your last name";
document.getElementById("lnamePopup").style.display="block";
lname.classList.add("input-error");
valid=false;

}else if(!namePattern.test(lname.value)){

document.getElementById("lnameError").innerText="Only letters allowed";
fname.classList.add("input-error");
valid=false;

}else{

document.getElementById("lnameError").innerText="";
document.getElementById("lnamePopup").style.display="none";
fname.classList.remove("input-error");

}

/* Mobile */

if(!mobilePattern.test(mobile.value)){

document.getElementById("mobileError").innerText="Please Enter the valid mobile number";
document.getElementById("mobilePopup").style.display="block";
mobile.classList.add("input-error");
valid=false;

}else{

document.getElementById("mobileError").innerText="";
document.getElementById("mobilePopup").style.display="none";
mobile.classList.remove("input-error");

}

/* Email */

if(!emailPattern.test(email.value)){

document.getElementById("emailError").innerText=" Please Enter the valid email";
document.getElementById("emailPopup").style.display="block";
email.classList.add("input-error");
valid=false;

}else{

document.getElementById("emailError").innerText="";
document.getElementById("emailPopup").style.display="none";
email.classList.remove("input-error");

}

/* Nationality */

if(nation.value===""){

document.getElementById("nationError").innerText="Please select the nationality";
document.getElementById("nationPopup").style.display="block";
nation.classList.add("input-error");
valid=false;

}else{

document.getElementById("nationError").innerText="";
document.getElementById("nationPopup").style.display="none";
nation.classList.remove("input-error");

}
let gender = document.querySelector('input[name="gender"]:checked');
/*gender*/
if(!gender){

document.getElementById("genderError").innerText="Please select the gender";

valid = false;

}else{

document.getElementById("genderError").innerText="";

}
/* Redirect */

if(valid){

window.open("thankyou.html", "_blank");

}

});