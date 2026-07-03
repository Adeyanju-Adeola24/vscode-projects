<?php
// Check if the form is submitted
if ($_SERVER["REQUEST_METHOD"] == "POST") {
    // Retrieve form data
    $name = $_POST['name'];
    $visitor_email = $_POST['email'];
    $subject = $_POST['subject'];
    $message = $_POST['message'];

    // Sender email
    $email_from = 'yemiadeyanju20@gmail.com';

    // Email subject
    $email_subject = 'New Form Submission';

    // Email body
    $email_body = "User Name: $name.\n".
                  "User Email: $visitor_email.\n".
                  "Subject: $subject.\n".
                  "User Message: $message.\n";

    // Recipient email
    $to = 'yemiadeyanju20@gmail.com';

    // Email headers
    $headers = "From: $email_from \r\n";
    $headers .= "Reply-To: $visitor_email \r\n";

    // Send email
    if (mail($to, $email_subject, $email_body, $headers)) {
        // Redirect to a thank you page
        header("Location: contact.html");
        exit;
    } else {
        // Email sending failed
        echo "Failed to send email. Please try again later.";
    }
} else {
    // Form not submitted
    echo "Form submission error.";
}
?>
