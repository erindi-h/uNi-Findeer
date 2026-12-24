
$(document).ready(function () {
     // FAQ Accordion
    $(".faq-answer").hide();

    $(".faq-question").on("click", function () {
        const answer = $(this).next(".faq-answer");
        const isExpanded = $(this).attr("aria-expanded") === "true";

        answer.slideToggle();

        $(this).attr("aria-expanded", !isExpanded);
    });

    const form = $("#contactForm");
    KU.universities.forEach(function (university) {
        $("#university").append(
            $("<option>", {
                value: university.id,
                text: university.name
            })
        );
    });
    // Load detailed university contacts table
universitiesData.forEach(function (university) {
    $("#universityContacts").append(`
        <tr>
            <td>${university.name}</td>
            <td>${university.city}</td>
            <td>
                <a href="${university.contact.website}" target="_blank" rel="noopener noreferrer">
                    Official Website
                </a>
            </td>
        </tr>
    `);
});

    // Character counter
    $("#message").on("input", function () {
        const count = $(this).val().length;
        $("#charCounter").text(count + " / 500 characters");
    });
    // Reset form
form.on("reset", function () {
    setTimeout(function () {
        $("#charCounter").text("0 / 500 characters");
        form.find("[aria-invalid]").attr("aria-invalid", "false");
        $(".error").text("");
        $("#formMessage").text("");
    }, 0);
});

    // Show error
    function showError(field, message) {
        field.attr("aria-invalid", "true");
        const errorId = field.attr("aria-describedby").split(" ")[0];
        $("#" + errorId).text(message);
    }

    // Clear error
    function clearError(field) {
        field.attr("aria-invalid", "false");
        const errorId = field.attr("aria-describedby").split(" ")[0];
        $("#" + errorId).text("");
    }

    // Validate name
    function validateName() {
        const name = $("#name").val().trim();

        if (name.length < 2) {
            showError($("#name"), "Name must contain at least 2 characters.");
            return false;
        }

        clearError($("#name"));
        return true;
    }

    // Validate email
    function validateEmail() {
        const email = $("#email").val().trim();
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(email)) {
            showError($("#email"), "Please enter a valid email address.");
            return false;
        }

        clearError($("#email"));
        return true;
    }

    // Validate topic
    function validateTopic() {
        const topic = $("#topic").val();

        if (topic === "") {
            showError($("#topic"), "Please select a topic.");
            return false;
        }

        clearError($("#topic"));
        return true;
    }

    // Validate university
    function validateUniversity() {
        const university = $("#university").val();

        if (university === "") {
            showError($("#university"), "Please select a university.");
            return false;
        }

        clearError($("#university"));
        return true;
    }

    // Validate source URL
    function validateSourceUrl() {
    const topic = $("#topic").val();
    const url = $("#sourceUrl").val().trim();

    if (topic === "correction") {
        try {
            const validUrl = new URL(url);

            if (validUrl.protocol !== "https:") {
                throw new Error("Invalid URL");
            }
        } catch {
            showError($("#sourceUrl"), "Please enter a valid HTTPS source link.");
            return false;
        }
    }

    clearError($("#sourceUrl"));
    return true;
}

    // Validate date
    function validateDate() {
        const date = $("#preferredDate").val();
        const today = new Date().toISOString().split("T")[0];

        if (date !== "" && date < today) {
            showError($("#preferredDate"), "Date cannot be in the past.");
            return false;
        }

        clearError($("#preferredDate"));
        return true;
    }

    // Validate message
    function validateMessage() {
        const message = $("#message").val().trim();

        if (message.length < 20 || message.length > 500) {
            showError($("#message"), "Message must contain between 20 and 500 characters.");
            return false;
        }

        clearError($("#message"));
        return true;
    }

    // Validate consent
    function validateConsent() {
        const consent = $("#consent").is(":checked");

        if (!consent) {
            showError($("#consent"), "You must agree to the terms.");
            return false;
        }

        clearError($("#consent"));
        return true;
    }

    // Submit form
    form.on("submit", function (event) {
        event.preventDefault();

        const validations = [
    validateName(),
    validateEmail(),
    validateTopic(),
    validateUniversity(),
    validateSourceUrl(),
    validateDate(),
    validateMessage(),
    validateConsent()
];

const isValid = validations.every(Boolean);

        if (!isValid) {
            form.find("[aria-invalid='true']").first().trigger("focus");
            return;
        }

        const submitButton = form.find("button[type='submit']");

        submitButton.prop("disabled", true).text("Sending...");
        $("#formMessage").text("");

        setTimeout(function () {
            $("#formMessage").text(
                "Your message has been submitted successfully! (Demo only — no data was sent or stored.)"
            );

            form[0].reset();
            $("#charCounter").text("0 / 500 characters");
            form.find("[aria-invalid]").attr("aria-invalid", "false");
            $(".error").text("");

            submitButton.prop("disabled", false).text("Send Message");
        }, 1000);
    });

});
