var contactForm = document.getElementById("ContactForm");
var closeFormBtn = document.getElementById("formClose");
var openFormBtn = document.getElementById("openFormBtn");
//Form Inputs
var cancelBtn = document.getElementById("cancelBtn");
var savelBtn = document.getElementById("savelBtn");
var userN = document.getElementById("userN");
var userNumber = document.getElementById("userNumber");
var userEmail = document.getElementById("userEmail");
var userAddress = document.getElementById("userAddress");
var selectGroup = document.getElementById("selectGroup");
var notes = document.getElementById("notes");
var EmergencyCheck = document.getElementById("EmergencyCheck");
var FavoriteCheck = document.getElementById("FavoriteCheck");
var updateBtn = document.getElementById("updateBtn");
var avatarInput = document.getElementById("avatarInput");
var cardsWrapper = document.getElementById("cardsWrapper");
var EmergencyContacts = document.getElementById("EmergencyContacts");
var FavoritesContacts = document.getElementById("FavoritesContacts");
var contactsArray = JSON.parse(localStorage.getItem("contact")) || [];
//Regex Validation
var allInputsRegex = {
  userN: /^[A-Za-z ]{2,50}$/i,
  userNumber: /^\+?(2)?01(1|0|2|5)[0-9]{8}$/,
  userEmail: /^[a-zA-Z0-9._]{2,}@[a-zA-Z]{4,}\.[a-zA-Z]{3,}$/,
};

displayProduct(contactsArray);
updateFavoritesList();
updateEmergencyList();
function OpenForm() {
  contactForm.classList.remove("d-none");
}
function clearFormInputs() {
  userAddress.value = "";
  selectGroup.selectedIndex = 0;
  EmergencyCheck.checked = false;
  FavoriteCheck.checked = false;
  userN.value = "";
  userNumber.value = "";
  userEmail.value = "";
  notes.value = "";
  avatarInput.value = "";
}
function closeForm() {
  contactForm.classList.add("d-none");
  clearFormInputs();
}
function addNewContact() {
  for (var i = 0; i < contactsArray.length; i++) {
    if (userNumber.value === contactsArray[i].userNumber) {
      return Swal.fire({
        icon: "error",
        title: "Duplicate Phone Number",
        text: `A contact with this phone number already exists: ${contactsArray[i].userN}`,
      });
    }
  }

  if (userN.value.trim() === "") {
    Swal.fire({
      icon: "error",
      title: "Missing Name",
      text: `Please enter a name for the contact!`,
    });
  } else if (userNumber.value === "") {
    Swal.fire({
      icon: "error",
      title: "Missing Phone",
      text: `Please enter a phone number!`,
    });
  }
  var contact = {};
  if (validateForm() === true) {
    contact.userN = userN.value;
    contact.userNumber = userNumber.value;
    contact.userEmail = userEmail.value;
    contact.userAddress = userAddress.value;
    contact.selectGroup = selectGroup.value;
    contact.notes = notes.value;
    contact.EmergencyCheck = EmergencyCheck.checked;
    contact.FavoriteCheck = FavoriteCheck.checked;
    avatarInput.files[0] !== undefined
      ? (contact.avatarInput = avatarInput.files[0].name)
      : (contact.avatarInput = null);
    contactsArray.push(contact);
    displayProduct(contactsArray);
    updateEmergencyList();
    updateFavoritesList();
    localStorage.setItem("contact", JSON.stringify(contactsArray));
    clearFormInputs();
    var inputs = [userN, userNumber, userEmail, userAddress, notes];
    for (i = 0; i < inputs.length; i++) {
      validationStyleControl(null, inputs[i]);
    }
    Swal.fire({
      icon: "success",
      title: "Added!",
      text: "Your contact has been adedd successfully!",
      showConfirmButton: false,
      timer: 1100,
    });
    closeForm();
  }
}
function validateForm() {
  var isNameValid = formValidation(userN.value, allInputsRegex.userN);
  validationStyleControl(isNameValid, userN);
  var isNumberValid = formValidation(
    userNumber.value,
    allInputsRegex.userNumber
  );
  validationStyleControl(isNumberValid, userNumber);
  var isEmailValid =
    userEmail.value.trim() === ""
      ? null
      : formValidation(userEmail.value, allInputsRegex.userEmail);
  validationStyleControl(isEmailValid, userEmail);
  return isNameValid && isNumberValid && isEmailValid !== false;
}
function validationStyleControl(regexResult, input) {
  if (regexResult == true) {
    input.classList.add("is-valid");
    input.classList.remove("is-invalid");
    input.nextElementSibling.classList.add("d-none");
  } else if (regexResult == false && input.value.trim() !== "") {
    input.classList.remove("is-valid");
    input.classList.add("is-invalid");
    input.nextElementSibling.classList.remove("d-none");
  } else if (input.value.trim() === "") {
    input.classList.remove("is-valid", "is-invalid");
    input.nextElementSibling
      ? input.nextElementSibling.classList.add("d-none")
      : "";
  }
}
function formValidation(value, regex) {
  var isValid = regex.test(value);
  return isValid;
}
function displayProduct(contactsArray) {
  var box = "";
  if (contactsArray.length === 0) {
    document.querySelector(".not-found").classList.remove("d-none");
  } else {
    document.querySelector(".not-found").classList.add("d-none");
  }
  var gradientStyles = [
    "bg-blue-gradient",
    "bg-orange-gradient",
    "bg-purple-gradient",
    "bg-green-gradient",
    "bg-red-gradient",
  ];
  for (i = 0; i < contactsArray.length; i++) {
    var style = gradientStyles[i % gradientStyles.length];
    var categoryHTML = "";
    var emailHtml = "";
    var emailIcon = "";
    var locationHtml = "";
    var userImg = "";
    var letters = contactsArray[i].userN.split(" ");
    var emergancyBadge = `  <div class="emergancy-badge position-absolute rounded-circle d-flex justify-content-center align-items-center border border-2 border-white">
    <i class="fa-solid fa-heart-pulse"></i>
  </div>`;
    var favouriteBadge = `      <div class="favourite-badge position-absolute bg-warning rounded-circle d-flex justify-content-center align-items-center border border-2 border-white">
    <i class="fa-solid fa-star"></i>
  </div>`;
    var firstLetters =
      letters[0].charAt(0) + (letters[1] ? letters[1].charAt(0) : "");
    if (contactsArray[i].avatarInput !== null) {
      userImg = `<div class="my-icon position-relative text-white rounded-3 d-flex justify-content-center align-items-center me-2 me-md-3" style="width: 3.5rem; height: 3.5rem">
                       <img src="Images/${
                         contactsArray[i].avatarInput
                       }" class="w-100 h-100 object-fit-cover rounded-3" alt="">
  ${contactsArray[i].FavoriteCheck ? favouriteBadge : ""}
                       `;
    } else {
      userImg = `<div class="my-icon position-relative ${style} text-white rounded-3 d-flex justify-content-center align-items-center me-2 me-md-3" style="width: 3.5rem; height: 3.5rem">
                      <span class="fw-semibold fs-4">${firstLetters}</span>
                      ${contactsArray[i].FavoriteCheck ? favouriteBadge : ""}`;
    }
    switch (contactsArray[i].selectGroup) {
      case "other":
        categoryHTML =
          '<span class="category-span d-inline-block bg-secondary bg-opacity-10 rounded-2 fw-medium">Other</span>';
        break;
      case "Emergency":
        categoryHTML = ` <span class="category-span d-inline-block red-icon rounded-2 fw-medium"><span><i class="fa-solid fa fa-heart-pulse fa-sm"></i></span>Emergency</span>`;
        break;
      case "school":
        categoryHTML = ` <span class="category-span d-inline-block yellow-icon rounded-2 fw-medium">School</span>`;
        break;
      case "family":
        categoryHTML = `<span class="category-span d-inline-block blue-icon rounded-2 fw-medium">Family</span>`;
        break;
      case "work":
        categoryHTML = `<span class="category-span d-inline-block purple-icon rounded-2 fw-medium">Work</span>`;
        break;
      case "friend":
        categoryHTML = `<span class="category-span d-inline-block green-icon rounded-2 fw-medium">Friend</span>`;
        break;
    }
    if (contactsArray[i].userEmail.trim() !== "") {
      emailHtml = ` <div class="mt-3 d-flex align-items-center">
                     <div class="purple-icon d-flex justify-content-center align-items-center rounded-2 me-2" style="width: 1.75rem; height: 1.75rem">
                       <span><i class="fa-solid fa-envelope fa-2xs"></i></span>
                     </div>
                     <p class="m-0 lh-sm text-secondary fw-medium" style="font-size: 0.875rem">
                       ${contactsArray[i].userEmail}
                     </p>
                   </div>`;
      emailIcon = ` <a href="mailto:${contactsArray[i].userEmail}" class="icon text-decoration-none purple-icon-opacity rounded-3 d-flex justify-content-center align-items-center">
                         <i class="fa-solid fa-envelope fa-sm"></i>
                       </a>`;
    }
    if (contactsArray[i].userAddress.trim() !== "") {
      locationHtml = ` <div class="mt-3 d-flex align-items-center">
                     <div class="green-icon d-flex justify-content-center align-items-center rounded-2 me-2" style="width: 1.75rem; height: 1.75rem">
                       <span><i class="fa-solid fa-location-dot fa-2xs"></i></span>
                     </div>
                     <p class="m-0 lh-sm text-secondary fw-medium" style="font-size: 0.875rem">
                       ${contactsArray[i].userAddress}
                     </p>
                   </div>`;
    }

    var card = `<div class="col-12 col-md-6">
    <div class="card overflow-hidden rounded-4 my-border my-shadow inner">
                 <div class="wrapper p-3 pb-2">
                   <div class="contact d-flex align-items-center rounded-2">
                    ${userImg}
                      ${contactsArray[i].EmergencyCheck ? emergancyBadge : ""}
                     </div>
                     <div class="ps-1">
                       <p class="lh-base m-0 pb-1 fs-6 fw-semibold card-title">
                         ${contactsArray[i].userN}
                       </p>
                       <div class="d-flex justify-content-center align-items-center">
                         <div class="blue-icon d-flex justify-content-center align-items-center rounded-2" style="width: 24px; height: 24px">
                           <span><i class="fa fa-phone fa-2xs"></i></span>
                         </div>
                         <p class="lh-sm m-0 text-secondary ms-2" style="font-size: 0.875rem">
                           ${contactsArray[i].userNumber}
                         </p>
                       </div>
                     </div>
                   </div>
                  ${emailHtml}
                   ${locationHtml}
                   <div class="d-flex flex-wrap gap-2 mt-3">
                    ${categoryHTML}${
      contactsArray[i].EmergencyCheck
        ? '<span class="category-span d-inline-block red-icon rounded-2 fw-medium">Emergency</span>'
        : ""
    }
                   </div>
                 </div>
                 <div class="card-footer my-card-footer mt-auto">
                   <div class="actions-icons d-flex justify-content-between align-items-center">
                     <div class="d-flex gap-2">
                       <a href="tel:01123882941" class="icon text-decoration-none green-icon-opacity rounded-3 d-flex justify-content-center green-hover align-items-center">
                         <i class="fa fa-phone fa-sm"></i>
                       </a>
                      ${emailIcon}
                     </div>
                     <div class="d-flex control-icons gap-2">
                     <span onClick="toggleFavorite(${i})" class="icon favorites text-decoration-none rounded-3 d-flex justify-content-center align-items-center ${
      contactsArray[i].FavoriteCheck ? "yellow-icon" : ""
    }">
                     <i class="fa-${
                       contactsArray[i].FavoriteCheck ? "solid" : "regular"
                     } fa-star fa-sm"></i>
                   </span>
                   
                   <span onClick="toggleEmergency(${i})" class="icon emergency text-decoration-none rounded-3 d-flex justify-content-center align-items-center ${
      contactsArray[i].EmergencyCheck ? "red-icon" : ""
    }">
                     <i class="fa-${
                       contactsArray[i].EmergencyCheck
                         ? "solid fa-heart-pulse"
                         : "regular fa-heart"
                     } fa-sm"></i>
                   </span>
                   
                       <span onClick="updateContact(${i})" class="icon edit text-decoration-none rounded-3 d-flex justify-content-center align-items-center">
                         <i class="fa-solid fa-pen fa-sm"></i>
                       </span>
                       <span onClick="deleteContact(${i})" class="icon delete text-decoration-none rounded-3 d-flex justify-content-center align-items-center">
                         <i class="fa-solid fa-trash fa-sm"></i>
                       </span>
                     </div>
                   </div>
                 </div>
               </div></div>`;
    box += card;
  }
  cardsWrapper.innerHTML = box;
  document.querySelector(".total-contacts").innerHTML = contactsArray.length;
  document.querySelector(".contactsCount").innerHTML = `Manage and organize your ${contactsArray.length} contacts`;
}
function deleteContact(index) {
  Swal.fire({
    title: "Are you sure?",
    text: "You won't be able to revert this!",
    icon: "warning",
    showCancelButton: true,
    confirmButtonColor: "#3085d6",
    cancelButtonColor: "#d33",
    confirmButtonText: "Yes, delete it!",
  }).then((result) => {
    if (result.isConfirmed) {
      Swal.fire({
        title: "Deleted!",
        text: "Your file has been deleted.",
        icon: "success",
      });
      contactsArray.splice(index, 1);
      displayProduct(contactsArray);
      updateFavoritesList();
      updateEmergencyList();
      window.localStorage.setItem("contact", JSON.stringify(contactsArray));
    }
  });
}
var currentIndex = "";
function updateContact(index) {
  currentIndex = index;
  document.querySelector(".new-contact").classList.add("d-none");
  document.querySelector(".edit-contact").classList.remove("d-none");
  savelBtn.classList.add("d-none");
  updateBtn.classList.remove("d-none");
  userN.value = contactsArray[index].userN;
  userNumber.value = contactsArray[index].userNumber;
  userEmail.value = contactsArray[index].userEmail;
  userAddress.value = contactsArray[index].userAddress;
  selectGroup.value = contactsArray[index].selectGroup;
  notes.value = contactsArray[index].notes;
  EmergencyCheck.checked = contactsArray[index].EmergencyCheck;
  FavoriteCheck.checked = contactsArray[index].FavoriteCheck;
  OpenForm();
}
function updateFavoritesList() {
  FavoritesContacts.innerHTML = "";
  var hasFavorites = false;
  var favoriteCount = 0;
       var gradientStyles = [
    "bg-blue-gradient",
    "bg-orange-gradient",
    "bg-purple-gradient",
    "bg-green-gradient",
    "bg-red-gradient",
  ];
  for (var i = 0; i < contactsArray.length; i++) {
    var style = gradientStyles[i % gradientStyles.length];
    if (contactsArray[i].FavoriteCheck) {
      hasFavorites = true;
      favoriteCount++;
      var letters = contactsArray[i].userN.split(" ");
      var firstLetter =
        letters[0].charAt(0) + (letters[1] ? letters[1].charAt(0) : "");
      var contactHTML = `<div class="col-md-6 col-xl-12">
        <a href="tel:${contactsArray[i].userNumber}" class="text-decoration-none text-reset">
          <div class="contact rounded-2 d-flex p-2 align-items-center flex-row">
            <div class="icon rounded-3 ${style} me-2 me-md-3 text-white d-flex justify-content-center align-items-center">
              <span>${firstLetter}</span>
            </div>
            <div>
              <p class="lh-base m-0 pb-1 fw-semibold card-title" style="font-size: 0.875rem">
                ${contactsArray[i].userN}
              </p>
              <p class="lh-sm m-0 text-secondary" style="font-size: 0.6875rem">
                ${contactsArray[i].userNumber}
              </p>
            </div>
            <div class="call-icon d-flex justify-content-center align-items-center rounded-3 ms-auto">
              <i class="fa fa-phone fa-sm"></i>
            </div>
          </div>
        </a>
      </div>`;
      FavoritesContacts.innerHTML += contactHTML;
    }
  }

  if (!hasFavorites) {
    FavoritesContacts.innerHTML = `<p class="text-secondary text-center mt-3 mb-0 p-0">No favorites yet</p>`;
  }
  document.querySelector(".total-favorites").innerHTML = favoriteCount;
}
function updateEmergencyList() {
  EmergencyContacts.innerHTML = "";
  var hasEmergency = false;
  var EmergencyCount = 0;
     var gradientStyles = [
    "bg-blue-gradient",
    "bg-orange-gradient",
    "bg-purple-gradient",
    "bg-green-gradient",
    "bg-red-gradient",
  ];
  for (var i = 0; i < contactsArray.length; i++) {
    var style = gradientStyles[i % gradientStyles.length];
    if (contactsArray[i].EmergencyCheck) {
      hasEmergency = true;
      EmergencyCount++;

      var letters = contactsArray[i].userN.split(" ");
      var firstLetter =
        letters[0].charAt(0) + (letters[1] ? letters[1].charAt(0) : "");
      var contactHTML = `<div class="col-md-6 col-xl-12">
        <a href="tel:${contactsArray[i].userNumber}" class="text-decoration-none text-reset">
          <div class="contact rounded-2 d-flex p-2 align-items-center flex-row">
            <div class="icon rounded-3 ${style} me-2 me-md-3 text-white d-flex justify-content-center align-items-center">
              <span>${firstLetter}</span>
            </div>
            <div>
              <p class="lh-base m-0 pb-1 fw-semibold card-title" style="font-size: 0.875rem">
                ${contactsArray[i].userN}
              </p>
              <p class="lh-sm m-0 text-secondary" style="font-size: 0.6875rem">
                ${contactsArray[i].userNumber}
              </p>
            </div>
            <div class="call-icon d-flex justify-content-center align-items-center rounded-3 ms-auto">
              <i class="fa fa-phone fa-sm"></i>
            </div>
          </div>
        </a>
      </div>`;
      EmergencyContacts.innerHTML += contactHTML;
    }
  }

  if (!hasEmergency) {
    EmergencyContacts.innerHTML = `<p class="text-secondary text-center mt-3 mb-0 p-0">No emergency contacts</p>`;
  }
  document.querySelector(".total-emergency").innerHTML = EmergencyCount;
}
function toggleFavorite(index) {
  contactsArray[index].FavoriteCheck = !contactsArray[index].FavoriteCheck;
  localStorage.setItem("contact", JSON.stringify(contactsArray));
  updateFavoritesList();
  displayProduct(contactsArray);
}
function toggleEmergency(index) {
  contactsArray[index].EmergencyCheck = !contactsArray[index].EmergencyCheck;
  localStorage.setItem("contact", JSON.stringify(contactsArray));
  updateEmergencyList();
  displayProduct(contactsArray);
}
function searchContacts(e) {
  var v = e.value.toLowerCase();
  var results = [];

  for (var i = 0; i < contactsArray.length; i++) {
    var contact = contactsArray[i];

    if (
      contact.userN.toLowerCase().includes(v) ||
      contact.userAddress.toLowerCase().includes(v) ||
      contact.userNumber.includes(e.value)
    ) {
      results.push(contact);
    }
  }

  displayProduct(results);
}
//EventListeners
openFormBtn.addEventListener("click", function () {
  savelBtn.classList.remove("d-none");
  updateBtn.classList.add("d-none");
  OpenForm();
});
closeFormBtn.addEventListener("click", function () {
  document.querySelector(".new-contact").classList.remove("d-none");
  document.querySelector(".edit-contact").classList.add("d-none");
  savelBtn.classList.remove("d-none");
  closeForm();
});
cancelBtn.addEventListener("click", function () {
  closeForm();
  document.querySelector(".new-contact").classList.remove("d-none");
  document.querySelector(".edit-contact").classList.add("d-none");
  document.querySelector(".edit-contact").classList.add("d-none");
  updateBtn.classList.add("d-none");
  savelBtn.classList.remove("d-none");
});
userN.addEventListener("input", validateForm);
userNumber.addEventListener("input", validateForm);
userEmail.addEventListener("input", validateForm);
updateBtn.addEventListener("click", function () {
  if (validateForm() !== true) return;

  contactsArray[currentIndex].userN = userN.value;
  contactsArray[currentIndex].userNumber = userNumber.value;
  contactsArray[currentIndex].userEmail = userEmail.value;
  contactsArray[currentIndex].userAddress = userAddress.value;
  contactsArray[currentIndex].selectGroup = selectGroup.value;
  contactsArray[currentIndex].notes = notes.value;
  contactsArray[currentIndex].EmergencyCheck = EmergencyCheck.checked;
  contactsArray[currentIndex].FavoriteCheck = FavoriteCheck.checked;
  if (avatarInput.files[0] !== undefined) {
    contactsArray[currentIndex].avatarInput = avatarInput.files[0].name;
  }
  displayProduct(contactsArray);
  window.localStorage.setItem("contact", JSON.stringify(contactsArray));
  Swal.fire({
    icon: "success",
    title: "Updated!",
    text: "Your contact has been updated successfully!",
    showConfirmButton: false,
    timer: 1100,
  });
  closeForm();
});
