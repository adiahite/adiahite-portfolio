const copyButton = document.getElementById("copy-email");
const email = document.querySelector(".my-email");
const message = document.getElementById("copyMessage");
copyButton.addEventListener("click", function () {
    navigator.clipboard.writeText(email.textContent);
    message.textContent = "Email copied: " + email.textContent;
});