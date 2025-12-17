var today = new Date();
document.getElementById("today").innerHTML = today.toDateString();
function showMenu() {
document.getElementById("info").innerHTML =
"Today's menu: Espresso, Cappuccino, Latte, and Hot Chocolate.";
}
function showHours() {
document.getElementById("info").innerHTML =
"Opening hours: Monday to Saturday, 8:00 AM - 8:00 PM.";
}
