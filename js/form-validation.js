document.addEventListener("DOMContentLoaded", function () {
    // CONTACT PAGE FORM VALIDATION
    if (document.querySelector('.contact_form_container')) {z

        $("form").each(function (e) {
            $.validator.addMethod("letters", function (value, element) {
                return this.optional(element) || value == value.match(/^[a-zA-Z\s]*$/);
            });
            $.validator.addMethod("customEmail", function (value, element) {
                return (
                    this.optional(element) || /^[^\s@]+@[^\s@]+\.[a-zA-Z]{2,}$/.test(value)
                );
            });
            $.validator.addMethod("numericPhone", function (value, element) {
                return this.optional(element) || /^[0-9\-\s\(\)]+$/.test(value);
            }, "Please enter a valid phone number");
            $(this).validate({
                onkeyup: false,
                rules: {
                    "Business-email": {
                        required: true,
                        email: true,
                        customEmail: true, // Add the customEmail validation
                    },
                    "Phone-number": {
                        required: true,
                        numericPhone: true
                    }
                },
                messages: {
                    "Business-email":
                        "Please specify a valid email address.",
                    "Phone-number": "Please enter a valid phone number."
                },
                errorPlacement: function (error, element) {
                    error.insertAfter(element); // Ensures errors appear below the correct field
                    setTimeout(() => {
                        error[0].classList.add("show");
                    }, 80);

                    document.querySelector('.form_message_input_container').classList.toggle('extra-margin');
                },
            });
        });
    }
});