export function ContactSubmit(e) {
  e.preventDefault();

  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const subject = document.getElementById("subject").value;
  const message = document.getElementById("message").value;

  if (name === "" || email === "" || subject === "" || message === "") {
    return "Please fill all fields";
  } else {
    return "Message sent successfully!";
  }
}
