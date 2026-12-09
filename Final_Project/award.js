const parameters = new URLSearchParams(window.location.search);
const awardId = parameters.get("id");

async function loadAwardDetails() {
  const apiURL = "https://api.usaspending.gov/api/v2/awards/" + awardId + "/";
  const response = await fetch(apiURL);
  const data = await response.json();
  console.log(data);
  const details = document.getElementById("awardDetails");
  details.textContent = data.piid;
}
loadAwardDetails();
