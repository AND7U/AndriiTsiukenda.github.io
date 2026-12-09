const parameters = new URLSearchParams(window.location.search);
const awardId = parameters.get("id");

async function loadAwardDetails() {
  const awardMessage = document.getElementById("awardMessage");
  if (!awardId) {
    awardMessage.textContent = "No contract selected. Please select a contract in the main page.";
    return;
}
  awardMessage.textContent = "Loading contracts. Please wait...";

  try {
    const apiURL = "https://api.usaspending.gov/api/v2/awards/" + awardId + "/";
    const response = await fetch(apiURL);
    if (!response.ok) {
          throw new Error("Request failed");
    }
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
    const recipientName = document.getElementById("recipientName");
    recipientName.textContent = data.recipient.recipient_name;
  
    const recipientUEI = document.getElementById("recipientUEI");
    recipientUEI.textContent = data.recipient.recipient_uei;
  
    const contractType = document.getElementById("contractType");
    contractType.textContent = data.type_description;
  
    const awardingOffice = document.getElementById("awardingOffice");
    awardingOffice.textContent = data.awarding_agency.office_agency_name;
  
    const dateSigned = document.getElementById("dateSigned");
    dateSigned.textContent = data.date_signed;
  
    const description = document.getElementById("description");
    description.textContent = data.description;
  
    const startDate = document.getElementById("startDate");
    startDate.textContent = data.period_of_performance.start_date;
  
    const endDate = document.getElementById("endDate");
    endDate.textContent = data.period_of_performance.end_date;
  
    const placePerformance = document.getElementById("placePerformance");
    placePerformance.textContent = data.place_of_performance.country_name;
    awardMessage.textContent = "";
  } catch (error) {
        console.log(error);
        awardMessage.textContent = "Unable to retrieve contracts. Please try again.";
    }

}
loadAwardDetails();
