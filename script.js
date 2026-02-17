const envelope = document.getElementById("envelope");

envelope.addEventListener("click", () => {

    // Step 1: open flap + rise
    envelope.classList.add("open");

    // Step 2: after rise is complete, bring to front + lay
    setTimeout(() => {
        envelope.classList.add("lay");
    }, 1200);

});