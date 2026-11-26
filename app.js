function generateRoadmap() {
    const stage = document.getElementById('stage').value;
    const budget = document.getElementById('budget').value;
    const key = `${stage}_${budget}`;

    const data = roadmapData[key];

    if (data) {
        // Switch views
        document.getElementById('input-card').classList.add('d-none');
        document.getElementById('result-page').classList.remove('d-none');

        // Populate Data
        document.getElementById('path-title').innerText = data.title;
        document.getElementById('govt-scheme').innerText = data.scheme;
        
        // Risk Badge color logic
        const rb = document.getElementById('risk-badge');
        rb.innerText = `Risk: ${data.risk}`;
        rb.className = `badge p-2 ${data.risk === 'Low' ? 'bg-success' : 'bg-warning text-dark'}`;

        // Build Steps
        const timeline = document.getElementById('timeline-content');
        timeline.innerHTML = ''; // Clear old data
        data.steps.forEach((step, index) => {
            timeline.innerHTML += `
                <div class="step-item">
                    <h4>Step ${index + 1}</h4>
                    <p class="text-light-50">${step}</p>
                </div>
            `;
        });

        // Show any extras if available
        const extrasSection = document.getElementById('extras-section');
        const extrasList = document.getElementById('extras-list');
        if (data.extras && data.extras.length) {
            extrasList.innerHTML = '';
            data.extras.forEach(item => {
                extrasList.innerHTML += `<li>${item}</li>`;
            });
            extrasSection.classList.remove('d-none');
        } else {
            extrasSection.classList.add('d-none');
        }
    } else {
        alert("Path under development! Try combining '10th' or '12th' with a budget level like 'Low' or 'Medium'.");
    }
}
