// AI Disclosure: This JavaScript was generated with AI
// assistance from ChatGPT, including the AJAX functionality.

document.getElementById("exerciseForm").addEventListener("submit", function(event) {
    event.preventDefault();

    var age = document.getElementById("age").value;
    var frequency = document.getElementById("frequency").value;
    var favorite = document.getElementById("favorite").value;
    var minutes = document.getElementById("minutes").value;
    var enjoy = document.getElementById("enjoy").value;

    var xhr = new XMLHttpRequest();
    xhr.open("GET", "message.txt", true);

    xhr.onload = function() {
        if (xhr.status === 200) {
            document.getElementById("result").textContent =
                xhr.responseText +
                " Age: " + age +
                ". How often: " + frequency +
                ". Favorite exercise: " + favorite +
                ". Minutes: " + minutes +
                ". Enjoy exercise: " + enjoy + ".";
        }
    };

    xhr.send();
});
