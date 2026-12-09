const button = document.getElementById("searchButton");

button.addEventListener("click", async function() {
    const contractor = document.getElementById("userInput").value.trim();
    if (contractor === "") {
        alert("Please enter contractor name.");
        return;
    }
    console.log(contractor);
    const searchResult = document.getElementById("searchMessage");
    searchResult.textContent = "Loading contracts. Please wait...";
    searchResult.className = "alert alert-info";
    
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
    try {    
            const response = await fetch("https://api.usaspending.gov/api/v2/search/spending_by_award/", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(requestBody)
        });
         if (!response.ok) {
            throw new Error("Request failed");
        }
        const data = await response.json();
        console.log(data);
        const table = document.getElementById("resultsTable");
        table.innerHTML = "";
        
        searchResult.textContent = "";
        searchResult.className = "";
        if (data.results.length === 0) {
            searchResult.textContent = ("No contracts Found. Please enter a differenct contractor name");
            searchResult.className = "alert alert-warning";
            return;
        }
        for (const award of data.results) {
            const row = table.insertRow();
    
            const idCell = row.insertCell();
            idCell.textContent = award["Award ID"]?? "N/A";
            const recipientCell = row.insertCell();
            recipientCell.textContent = award["Recipient Name"]?? "N/A";
            const agencyCell = row.insertCell();
            agencyCell.textContent = award["Awarding Agency"]?? "N/A";
            const amountCell = row.insertCell();
            amountCell.textContent = award["Award Amount"]?.toLocaleString("en-US", {
                style: "currency",
                currency: "USD"
            })?? "N/A";
            const detailsCell = row.insertCell();
            const link = document.createElement("a");
            link.textContent = "View Details";
            link.href = "award.html?id=" + encodeURIComponent(award.generated_internal_id);
    
            detailsCell.appendChild(link);
        }
        
    } catch (error) {
        console.log(error);
        searchResult.textContent = "Unable to retrieve contracts. Please try again.";
        searchResult.className = "alert alert-danger";
    }
    
});
