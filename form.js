document.getElementById("exerciseForm").addEventListener("submit", function(event) {
  event.preventDefault();
  var age = document.getElementById("age").value;
  var frequency = document.getElementById("frequency").value;
  var favorite = document.getElementById("favorite").value;
  var minutes = document.getElementById("minutes").value;
  var enjoy = document.getElementById("enjoy").value;
  document.getElementById("result").textContent = "Thank you for filling out my form! Age: " + age + ". How often: " + frequency + ". Favorite exercise: " + favorite + ". Minutes: " + minutes + ". Enjoy exercise: " + enjoy + ".";
});
