
// Select filter buttons and menu cards
const filterButtons = document.querySelectorAll(".filter-btn");
const menuCards = document.querySelectorAll(".menu-card");

// Add click event to each filter button
filterButtons.forEach((button) => {
    button.addEventListener("click", () => {

        // Get the selected category
        const selectedCategory = button.dataset.filter;

        // Show matching menu cards
        menuCards.forEach((card) => {
            const cardCategory = card.dataset.category;

            card.hidden =
                selectedCategory !== "all" &&
                selectedCategory !== cardCategory;
        });

        // Update active button and accessibility state
        filterButtons.forEach((filterButton) => {
            const isActive = filterButton === button;

            filterButton.classList.toggle("active", isActive);

            filterButton.setAttribute(
                "aria-pressed",
                String(isActive)
            );
        });

    });
});
