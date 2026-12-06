//your JS code here. If required.
let count = 0;
function increment() {
	alert(count);
	count++;
	let num = document.getElementById("counter");
	num.innerHTML = count;
}