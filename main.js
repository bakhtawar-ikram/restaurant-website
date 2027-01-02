
// =================================
// THE GOLDEN SPOON
// DAY 8 - ACCESSIBILITY & PERFORMANCE
// =================================


// =================================
// 1. INTERACTIVE MENU FILTER
// =================================

const filterButtons = document.querySelectorAll(".filter-btn");
const menuCards = document.querySelectorAll(".menu-card");
const menuStatus = document.querySelector("#menu-status");

filterButtons.forEach((button) => {

    button.addEventListener("click", () => {

        const selectedCategory = button.dataset.filter;
        let visibleCount = 0;

        // Show matching menu cards
        menuCards.forEach((card) => {

            const cardCategory = card.dataset.category;

            const shouldShow =
                selectedCategory === "all" ||
                selectedCategory === cardCategory;

            card.hidden = !shouldShow;

            if (shouldShow) {
                visibleCount++;
            }
        });

        // Update active filter button
        filterButtons.forEach((filterButton) => {

            const isActive = filterButton === button;

            filterButton.classList.toggle("active", isActive);

            filterButton.setAttribute(
                "aria-pressed",
                String(isActive)
            );
        });

        // Announce results for screen-reader users
        if (menuStatus) {

            const categoryName =
                selectedCategory === "all"
                    ? "all categories"
                    : selectedCategory;

            menuStatus.textContent =
                `Showing ${visibleCount} menu item(s) in ${categoryName}.`;
        }

    });

});


// =================================
// 2. TABLE BOOKING FORM ELEMENTS
// =================================

const bookingForm = document.querySelector("#booking-form");

const nameInput = document.querySelector("#customer-name");
const phoneInput = document.querySelector("#customer-phone");
const dateInput = document.querySelector("#booking-date");
const guestsInput = document.querySelector("#guest-count");
const noteInput = document.querySelector("#special-note");

const successMessage = document.querySelector("#booking-success");


// =================================
// 3. SET MINIMUM BOOKING DATE
// =================================

function getTodayDate() {

    const today = new Date();

    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, "0");
    const day = String(today.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
}

// Prevent selecting a past date
dateInput.min = getTodayDate();


// =================================
// 4. ERROR MESSAGE IDs
// =================================

const errorIds = {
    "customer-name": "name-error",
    "customer-phone": "phone-error",
    "booking-date": "date-error",
    "guest-count": "guests-error"
};


// =================================
// 5. SHOW ERROR MESSAGE
// =================================

function showError(input, message) {

    const errorElement = document.querySelector(
        `#${errorIds[input.id]}`
    );

    if (!errorElement) {
        return;
    }

    errorElement.textContent = message;

    input.setAttribute("aria-invalid", "true");
}


// =================================
// 6. CLEAR ERROR MESSAGE
// =================================

function clearError(input) {

    const errorElement = document.querySelector(
        `#${errorIds[input.id]}`
    );

    if (!errorElement) {
        return;
    }

    errorElement.textContent = "";

    input.removeAttribute("aria-invalid");
}


// =================================
// 7. VALIDATE BOOKING FORM
// =================================

function validateBookingForm() {

    let isValid = true;

    // Validate customer name
    const customerName = nameInput.value.trim();

    if (customerName === "") {

        showError(
            nameInput,
            "Please enter your full name."
        );

        isValid = false;

    } else if (customerName.length < 2) {

        showError(
            nameInput,
            "Please enter a name with at least 2 characters."
        );

        isValid = false;

    } else {

        clearError(nameInput);
    }


    // Validate phone number
    const phoneNumber = phoneInput.value.trim();

    const phoneDigits = phoneNumber.replace(/\D/g, "");

    const validPhoneFormat = /^[0-9+\s()-]+$/.test(phoneNumber);

    if (phoneNumber === "") {

        showError(
            phoneInput,
            "Please enter your phone number."
        );

        isValid = false;

    } else if (
        !validPhoneFormat ||
        phoneDigits.length < 10 ||
        phoneDigits.length > 15
    ) {

        showError(
            phoneInput,
            "Please enter a valid phone number with 10 to 15 digits."
        );

        isValid = false;

    } else {

        clearError(phoneInput);
    }


    // Validate booking date
    const bookingDate = dateInput.value;

    if (bookingDate === "") {

        showError(
            dateInput,
            "Please select a booking date."
        );

        isValid = false;

    } else if (bookingDate < getTodayDate()) {

        showError(
            dateInput,
            "Please select today or a future date."
        );

        isValid = false;

    } else {

        clearError(dateInput);
    }


    // Validate number of guests
    const guestCount = guestsInput.value;

    if (guestCount === "") {

        showError(
            guestsInput,
            "Please enter the number of guests."
        );

        isValid = false;

    } else if (
        !Number.isInteger(Number(guestCount)) ||
        Number(guestCount) < 1 ||
        Number(guestCount) > 12
    ) {

        showError(
            guestsInput,
            "Please select between 1 and 12 guests."
        );

        isValid = false;

    } else {

        clearError(guestsInput);
    }

    return isValid;
}


// =================================
// 8. CLEAR ERRORS WHILE TYPING
// =================================

[nameInput, phoneInput, dateInput, guestsInput].forEach((input) => {

    input.addEventListener("input", () => {

        clearError(input);

        // Hide old confirmation when user edits the form
        successMessage.hidden = true;

    });

});


// =================================
// 9. HANDLE BOOKING SUBMISSION
// =================================

bookingForm.addEventListener("submit", (event) => {

    // Prevent page reload
    event.preventDefault();

    // Hide previous confirmation
    successMessage.hidden = true;

    // Validate all required fields
    if (!validateBookingForm()) {

        const firstInvalidField = bookingForm.querySelector(
            '[aria-invalid="true"]'
        );

        // Move keyboard focus to first invalid field
        if (firstInvalidField) {
            firstInvalidField.focus();
        }

        return;
    }


    // Get booking information
    const customerName = nameInput.value.trim();
    const phoneNumber = phoneInput.value.trim();
    const bookingDate = dateInput.value;
    const guestCount = guestsInput.value;
    const specialNote = noteInput.value.trim();


    // Format booking date
    const formattedDate = new Date(
        bookingDate + "T12:00:00"
    ).toLocaleDateString("en-GB", {
        day: "numeric",
        month: "long",
        year: "numeric"
    });


    // Create confirmation heading
    const heading = document.createElement("h3");

    heading.textContent = "Booking Confirmation";


    // Create confirmation details
    const confirmationText = document.createElement("p");

    confirmationText.textContent =
        `Thank you, ${customerName}! Your table booking request is confirmed for ${guestCount} guest(s) on ${formattedDate}.`;


    // Create phone details
    const phoneText = document.createElement("p");

    phoneText.textContent = `Phone: ${phoneNumber}`;


    // Add confirmation content safely
    successMessage.replaceChildren(
        heading,
        confirmationText,
        phoneText
    );


    // Add optional note only if provided
    if (specialNote !== "") {

        const noteText = document.createElement("p");

        noteText.textContent = `Special Note: ${specialNote}`;

        successMessage.appendChild(noteText);
    }


    // Show confirmation message
    successMessage.hidden = false;

    // Move focus to confirmation for keyboard users
    successMessage.focus();


    // Reset form after successful booking
    bookingForm.reset();

    // Restore minimum booking date
    dateInput.min = getTodayDate();

});
