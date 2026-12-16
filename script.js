// Internal JavaScript demonstration
function showOffer() {
    alert("Special offer! Enjoy delicious food at Alpha Hotel!");
}


// Wait until the HTML page is loaded
document.addEventListener("DOMContentLoaded", function () {

    // 1. Order Button with confirm() and prompt()

    const orderButtons = document.querySelectorAll(".order-btn");

    const orderMessage = document.getElementById("orderMessage");

    orderButtons.forEach(function (button) {

        button.addEventListener("click", function () {

            const item = button.dataset.item;

            const answer = confirm(
                "Do you want to order " + item + "?"
            );

            if (answer) {

                const name = prompt("Please enter your name:");

                if (name === null) {
                    orderMessage.textContent =
                        "Order cancelled.";
                }

                else if (name.trim() === "") {
                    orderMessage.textContent =
                        "Please enter a valid name.";
                }

                else {
                    orderMessage.textContent =
                        "Thank you " + name.trim() +
                        "! Your " + item +
                        " order enquiry is received.";
                }

            } else {

                orderMessage.textContent =
                    "You cancelled the order.";

            }

        });

    });


    // 2. Customer Name Prompt

    const nameButton = document.getElementById("nameButton");

    const customerMessage =
        document.getElementById("customerMessage");

    nameButton.addEventListener("click", function () {

        const name = prompt("What is your name?");

        if (name === null || name.trim() === "") {

            customerMessage.textContent =
                "Please enter your name to receive a welcome message.";

        } else {

            customerMessage.textContent =
                "Welcome to Alpha Hotel, " + name.trim() + "!";

        }

    });


    // 3. Background Music On / Off

    const music = document.getElementById("backgroundMusic");

    const musicButton = document.getElementById("musicButton");

    musicButton.addEventListener("click", function () {

        if (music.paused) {

            music.play().then(function () {
                musicButton.innerHTML =
                    '<i class="fa-solid fa-volume-xmark"></i> Turn Music Off';
            }).catch(function () {
                alert("Unable to play music. Check your audio file.");
            });

        } else {

            music.pause();

            musicButton.innerHTML =
                '<i class="fa-solid fa-music"></i> Turn Music On';

        }

    });


    // 4. Lottie Animation

    const animationContainer =
        document.getElementById("lottieAnimation");

    if (window.lottie && animationContainer) {

        lottie.loadAnimation({

            container: animationContainer,
            renderer: "svg",
            loop: true,
            autoplay: true,
            path: "count_down.json"

        });

    }


    // 5. Back To Top Button

    const topButton = document.getElementById("topButton");

    topButton.addEventListener("click", function () {

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });

});