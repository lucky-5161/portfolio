const text = "Java Full Stack Developer";

let index = 0;

function typingEffect() {

    const typing = document.querySelector(".typing");

    if (index < text.length) {

        typing.innerHTML += text.charAt(index);

        index++;

        setTimeout(typingEffect, 100);

    }

}

typingEffect();

const counters = document.querySelectorAll(".counter");

counters.forEach(counter => {

    const updateCounter = () => {

        const target = +counter.getAttribute("data-target");

        const count = +counter.innerText;

        const increment = target / 100;

        if (count < target) {

            counter.innerText = Math.ceil(count + increment);

            setTimeout(updateCounter, 20);

        } else {

            counter.innerText = target;

        }

    };

    updateCounter();

});
document
.getElementById("contactForm")
.addEventListener("submit", function(e){

    e.preventDefault();

    const name = document.querySelector('input[type="text"]').value;
    const email = document.querySelector('input[type="email"]').value;
    const message = document.querySelector('textarea').value;

    const subject = `Portfolio Contact from ${name}`;

    const body =
`Name: ${name}
Email: ${email}

Message:
${message}`;

    window.location.href =
    `mailto:jinkasanthosh718@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    this.reset();
});
function send(){
    window.alert("message sent successfully");
}