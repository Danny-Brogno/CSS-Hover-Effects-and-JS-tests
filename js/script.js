// FUNWITH JS START
function funWithJS() {
  
  let age = prompt("Please enter your age:");
  
  if (age >= 18) {
    alert(`YOU ARE AN ADULT 😁 -> ${age}`);
  } else {
    alert(`YOU ARE A MINOR 😥 -> ${age}`);
  }
  
  let favouriteCar = prompt("Please insert your favourite car:");
  let favouriteCarToUppercase = favouriteCar.toUpperCase();
  
  switch (favouriteCar) {
    case "ford":
      alert(`Your favoirite car is ${favouriteCarToUppercase}`);
      break;
    
    case "mercedes":
      alert(`Your favoirite car is ${favouriteCarToUppercase}`);
      break;
      
    case "toyota":
      alert(`Your favoirite car is ${favouriteCarToUppercase}`);
      break;
      
    case "vw":
      alert(`Your favoirite car is ${favouriteCarToUppercase}`);
      break;
  }
}
// FUNWITHJS END

// NAMELISTING START
function namesListing() {
  
  let nameList = ["Danny", "Buffy"];
  // Use jQuery to attach a click handler to the button with the ID 'submit'
  $('#submit').on('click', function(event) {
    
    // Prevent the default action (which is to try and submit a form)
    event.preventDefault(); 
    
    // Get the value from the input with the ID 'nameInput'
    // .val() is the jQuery method to get the value of an input
    let newName = $('#nameInput').val().trim();
    
    // Check if the input is not empty
    if (newName !== "") {
      // Push the value into the array
      nameList.push(newName);
      
      // Clear the input field
      $('#nameInput').val('');
      
      // Optional: Log the array to the console to verify
      console.log(`Name added: ${newName}`);
      console.log('Current Name List:', nameList);
      $("header").append(`<h1>${newName}</h1>`);
    } else {
      alert("Please enter a name before sending!");
    }
  });
}
// NAMELISTING END

// CHECK IF J QUERY IS LOADED PROPERLY START
function isjQueryLoaded() {
  if (typeof jQuery != 'undefined') {
    console.log("jQuery is loaded and ready!");
    return true;
  } else {
    console.log("jQuery is NOT loaded.");
    return false;
  }
}
// CHECK IF J QUERY IS LOADED PROPERLY END

// CREATEBOXES START
function createBoxes() {
  for (var i = 1; i <= 3200; i++) {
    $(".container").append('<div class="box"></div>');
  }
}
// CREATEBOXES END

// ----------------------------

/* INIT */
function init () {
  funWithJS();
  isjQueryLoaded();
  createBoxes();
  namesListing();
};

$(document).ready(init);