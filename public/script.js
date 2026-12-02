
// ABOUT SECTION TABS

var tablinks = document.getElementsByClassName("tab-links");
var tabcontents = document.getElementsByClassName("tab-contents");

function opentab(tabname) {
    for (let tablink of tablinks) {
        tablink.classList.remove("active-link");
    }

    for (let tabcontent of tabcontents) {
        tabcontent.classList.remove("active-tab");
    }

    event.currentTarget.classList.add("active-link");
    document.getElementById(tabname).classList.add("active-tab");
}


// MOBILE MENU

var sidemenu = document.getElementById("sidemenu");

function openmenu() {
    sidemenu.style.right = "0";
}

function closemenu() {
    sidemenu.style.right = "-200px";
}


// CLOSE MENU AFTER CLICKING A LINK

var menuLinks = sidemenu.querySelectorAll("a");

menuLinks.forEach(function(link) {
    link.addEventListener("click", function() {
        closemenu();
    });
});


// CONTACT FORM BASIC MESSAGE

var form = document.querySelector('form[name="submit-to-google-sheet"]');
var msg = document.getElementById("msg");

form.addEventListener("submit", function(e) {
    e.preventDefault();

    msg.innerHTML = "Thank you! Your message is ready.";

    form.reset();
});
