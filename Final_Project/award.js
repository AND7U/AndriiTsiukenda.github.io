const parameters = new URLSearchParams(window.location.search);
const awardId = parameters.get("id");

async function loadAwardDetails() {
  const apiURL = "https://api.usaspending.gov/api/v2/awards/" + awardId + "/";
  const response = await fetch(apiURL);
  const data = await response.json();
  console.log(data);
  const details = document.getElementById("awardDetails");
  details.textContent = data.piid;
  const obligation = document.getElementById("totalObligation");
  obligation.textContent = data.total_obligation.toLocaleString("en-US", {
            style: "currency",
            currency: "USD"
        });
  const potential = document.getElementById("potentialValue");
  potential.textContent = data.base_and_all_options.toLocaleString("en-US", {
            style: "currency",
            currency: "USD"
        });
}
loadAwardDetails();
