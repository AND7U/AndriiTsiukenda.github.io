const button = document.getElementById("searchButton");

button.addEventListener("click", async function() {
    const contractor = document.getElementById("userInput").value;
    console.log(contractor);
    const requestBody = {
        filters: {
            recipient_search_text: [contractor],
            award_type_codes: ["A", "B", "C", "D"]
        },
        fields: ["Award ID", "Recipient Name", "Awarding Agency", "Award Amount"],
        limit: 25,
        page: 1,
        sort: "Award Amount",
        order: "desc"
    };
    console.log(requestBody);
    const response = await fetch("https://api.usaspending.gov/api/v2/search/spending_by_award/", {
    method: "POST",
    headers: {
        "Content-Type": "application/json"
    },
    body: JSON.stringify(requestBody)
    });
    const data = await response.json();
    console.log(data);
});
