
// Get billing buttons
const monthlyBtn = document.getElementById("monthlyBtn");
const yearlyBtn = document.getElementById("yearlyBtn");

// Get all price elements
const amounts = document.querySelectorAll(".amount");

// Get all billing notes
const billingNotes = document.querySelectorAll(".billing-note");

// Get all pricing cards
const pricingCards = document.querySelectorAll(".pricing-card");

// Function to update prices
function updatePricing(billingType) {

    amounts.forEach((amount, index) => {

        const monthlyPrice = amount.dataset.monthly;
        const yearlyPrice = amount.dataset.yearly;

        if (billingType === "yearly") {

            amount.textContent = yearlyPrice;

            billingNotes[index].textContent =
                "Billed annually (" + "$" +
                (Number(yearlyPrice) * 12) + " / year)";

        } else {

            amount.textContent = monthlyPrice;

            billingNotes[index].textContent =
                "Billed monthly";
        }

    });

    // Update active button
    monthlyBtn.classList.toggle(
        "active",
        billingType === "monthly"
    );

    yearlyBtn.classList.toggle(
        "active",
        billingType === "yearly"
    );
}

// Monthly button event
monthlyBtn.addEventListener("click", function() {
    updatePricing("monthly");
});

// Yearly button event
yearlyBtn.addEventListener("click", function() {
    updatePricing("yearly");
});

// Default billing option
updatePricing("monthly");
