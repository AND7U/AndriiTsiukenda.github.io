const parameters = new URLSearchParams(window.location.search);
const awardId = parameters.get("id");

console.log(awardId);
