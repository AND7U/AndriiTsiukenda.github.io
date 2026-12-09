const parameters = new URLSearchParams(window.location.search);
const awardId = parameters.get("id");

async function loadAwardDetails() {
  const awardMessage = document.getElementById("awardMessage");
  if (!awardId) {
    awardMessage.textContent = "No contract selected. Please select a contract in the main page.";
    awardMessage.className = "alert alert-warning";
    return;
}
  awardMessage.textContent = "Loading contracts. Please wait...";
  awardMessage.className = "alert alert-info";

  try {
    const apiURL = "https://api.usaspending.gov/api/v2/awards/" + awardId + "/";
    const response = await fetch(apiURL);
    if (!response.ok) {
          throw new Error("Request failed");
    }
    const data = await response.json();
    console.log(data);
    const details = document.getElementById("awardDetails");
    details.textContent = data.piid ?? "N/A";
    const obligation = document.getElementById("totalObligation");
    obligation.textContent = data.total_obligation?.toLocaleString("en-US", {
              style: "currency",
              currency: "USD"
          }) ?? "N/A";
    const potential = document.getElementById("potentialValue");
    potential.textContent = data.base_and_all_options?.toLocaleString("en-US", {
              style: "currency",
              currency: "USD"
          }) ?? "N/A";
    const recipientName = document.getElementById("recipientName");
    recipientName.textContent = data.recipient?.recipient_name ?? "N/A";
  
    const recipientUEI = document.getElementById("recipientUEI");
    recipientUEI.textContent = data.recipient?.recipient_uei ?? "N/A";
  
    const contractType = document.getElementById("contractType");
    contractType.textContent = data.type_description ?? "N/A";
  
    const awardingOffice = document.getElementById("awardingOffice");
    awardingOffice.textContent = data.awarding_agency?.office_agency_name ?? "N/A";
  
    const dateSigned = document.getElementById("dateSigned");
    dateSigned.textContent = data.date_signed ?? "N/A";
  
    const description = document.getElementById("description");
    description.textContent = data.description ?? "N/A";
  
    const startDate = document.getElementById("startDate");
    startDate.textContent = data.period_of_performance?.start_date ?? "N/A";
  
    const endDate = document.getElementById("endDate");
    endDate.textContent = data.period_of_performance?.end_date ?? "N/A";
  
    const placePerformance = document.getElementById("placePerformance");
    placePerformance.textContent = data.place_of_performance?.country_name ?? "N/A";
    awardMessage.textContent = "";
    awardMessage.className = "";
  } catch (error) {
        console.log(error);
        awardMessage.textContent = "Unable to retrieve contracts. Please try again.";
        awardMessage.className = "alert alert-danger";
    }

}
loadAwardDetails();
