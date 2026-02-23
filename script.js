const searchBtn = document.getElementById("searchBtn");
const trackingInput = document.getElementById("trackingInput");
const resultsSection = document.getElementById("resultsSection");
const courierNameEl = document.getElementById("courierName");
const trackingStatusEl = document.getElementById("trackingStatus");
const timelineList = document.getElementById("timelineList");

// Example simulated statuses
const exampleTimeline = [
    "Label Created",
    "Package Received at Facility",
    "In Transit",
    "Out for Delivery",
    "Delivered"
];

searchBtn.addEventListener("click", () => {
    const code = trackingInput.value.trim();
    if (!code) {
        alert("Please enter a tracking number.");
        return;
    }

    resultsSection.classList.remove("hidden");

    // ** Simulate courier detection **
    // In a real integration you would detect the carrier based on the code
    const simulatedCourier = "Indian Express Logistics";

    courierNameEl.textContent = `Courier: ${simulatedCourier}`;
    trackingStatusEl.textContent = "Status: Fetching...";

    // Clear existing timeline
    timelineList.innerHTML = "";

    // Animate timeline
    exampleTimeline.forEach((step, index) => {
        setTimeout(() => {
            const li = document.createElement("li");
            li.textContent = step;
            li.classList.add("timeline-item");
            timelineList.appendChild(li);

            // Trigger visible animation
            setTimeout(() => li.classList.add("visible"), 20);

            if (index === exampleTimeline.length - 1) {
                trackingStatusEl.textContent = "Status: Delivered ✔️";
            }
        }, index * 600);
    });
});