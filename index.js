const input = document.querySelector('#guess');
const button = document.querySelector('#btn');
const answer = Math.floor(Math.random() * 20) +1;

input.addEventListener('keypress', function(e) {
    if (e.keyCode === 13) {
        play();
    }
})

button.addEventListener('click', play);

function play () {
    const userNumber = document.querySelector('#guess').value;

    if(userNumber < 1 || userNumber > 20) {
            Swal.fire({
                icon: "error",
                title: "Oops...",
                text: "Type a number 1 to 20!",
            });
    }

    else if (isNaN(userNumber)) {
            Swal.fire({
                icon: "error",
                title: "Oops...",
                text: "Type a number!",
            });
        }

    else {
        if(userNumber < answer) {
                Swal.fire({
                    text: "Type a higher number, the robot is still winning!",
                });
        }

        else if (userNumber > answer) {
            Swal.fire({
                text: "Type a lower number, the robot is still winning!",
            });
        }

        else {
            Swal.fire({
                title: "You Won!",
                imageUrl: "Winner.png",
                imageWidth: 600,
                imageHeight: 400,
                imageAlt: "Winner!"
            });
        }
    }
}