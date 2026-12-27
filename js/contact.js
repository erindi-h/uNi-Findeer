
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
    // Official websites table: every university in the finder (same list as the dropdown above)
    KU.universities.forEach(function (university) {
        const row = $("<tr>");
        // On phones the City column is hidden and the city is shown under the name instead (see contact.css)
        row.append($("<td>").text(university.name).append($("<span>", { "class": "uni-city", text: university.city })));
        row.append($("<td>", { "class": "col-city" }).text(university.city));

        const cell = $("<td>");
        if (university.website) {
            // show the address (e.g. rit.edu/kosovo) so the link says where it goes
            const shown = university.website.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");
            cell.append(
                $("<a>", { href: university.website, target: "_blank", rel: "noopener noreferrer" })
                    .text(shown)
                    .append($("<span>", { "class": "sr-only", text: " (official website of " + university.name + ", opens in a new tab)" }))
            );
        } else {
            cell.append($("<span>", { "class": "is-unknown", text: "Not published" }));
        }
        row.append(cell);
        $("#universityContacts").append(row);
    });

    // Character counter
    $("#message").on("input", function () {
        const count = $(this).val().length;
        $("#charCounter").text(count + " / 500 characters");
    });
    // Reset form (the Reset button, or the automatic reset after a successful send)
    let keepMessage = false;   // true only while a successful send is resetting the form
    form.on("reset", function () {
        setTimeout(function () {
            $("#charCounter").text("0 / 500 characters");
            form.find("[aria-invalid]").attr("aria-invalid", "false");
            $(".error").text("");
            if (!keepMessage) $("#formMessage").text("");   // clearing it here is what used to erase the success message
            keepMessage = false;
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

    if (topic === "correction" || url !== "") {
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

    // Today as YYYY-MM-DD in the visitor's own time zone
    function todayLocal() {
        const now = new Date();
        return now.getFullYear() + "-" + String(now.getMonth() + 1).padStart(2, "0") + "-" + String(now.getDate()).padStart(2, "0");
    }
    $("#preferredDate").attr("min", todayLocal());

    // Validate date
    function validateDate() {
        const date = $("#preferredDate").val();
        const today = todayLocal();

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

    // Live validation: a field is checked when the visitor leaves it. Once it shows an error it is
    // re-checked on every change, so the message disappears as soon as the problem is fixed.
    const liveRules = {
        "#name": validateName,
        "#email": validateEmail,
        "#topic": validateTopic,
        "#university": validateUniversity,
        "#sourceUrl": validateSourceUrl,
        "#preferredDate": validateDate,
        "#message": validateMessage,
        "#consent": validateConsent
    };
    $.each(liveRules, function (selector, validate) {
        const field = $(selector);
        field.on("blur", validate);
        field.on("input change", function () {
            if (field.attr("aria-invalid") === "true") validate();
        });
    });
    // The source-link rule depends on the topic ("correction" makes the link required)
    $("#topic").on("change", function () {
        if ($("#sourceUrl").attr("aria-invalid") === "true") validateSourceUrl();
    });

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
            keepMessage = true;
            form[0].reset();
            $("#charCounter").text("0 / 500 characters");
            form.find("[aria-invalid]").attr("aria-invalid", "false");
            $(".error").text("");
            $("#formMessage").text(
                "Your message has been submitted successfully! (Demo only — no data was sent or stored.)"
            );

            submitButton.prop("disabled", false).text("Send Message");
        }, 1000);
    });

});
