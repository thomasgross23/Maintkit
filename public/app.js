// MaintKit - Frontend Application

const searchForm = document.getElementById('search-form');
const searchInput = document.getElementById('equipment-search');
const searchResults = document.getElementById('search-results');
const searchMessage = document.getElementById('search-message');

const equipmentDetailsSection =
    document.getElementById('equipment-details-section');
const equipmentDetails =
    document.getElementById('equipment-details');

const taskList = document.getElementById('task-list');
const taskMessage = document.getElementById('task-message');

const toolList = document.getElementById('tool-list');
const toolMessage = document.getElementById('tool-message');

const checklistProgress =
    document.getElementById('checklist-progress');
const progressText = document.getElementById('progress-text');
const progressBar = document.getElementById('progress-bar');
const completionMessage =
    document.getElementById('completion-message');

let selectedEquipment = null;
let currentTools = [];
let gatheredTools = new Set();
let requestVersion = 0;

// Retrieve information from the backend
async function fetchData(url, options = {}) {
    const response = await fetch(url, options);

    if (!response.ok) {
        throw new Error('Unable to complete the request.');
    }

    return response.json();
}
// Synchronize checklist with the backend
function syncChecklist(status) {
    gatheredTools = new Set(
        Object.keys(status).filter(
            toolId => status[toolId] === true
        )
    );
}
// Display notifications
function showMessage(element, message, isError = false) {
    element.textContent = message || '';
    element.classList.toggle('error-message', isError);
}

// Reset tool checklist
function resetTools() {
    currentTools = [];
    gatheredTools.clear();

    toolList.replaceChildren();
    checklistProgress.hidden = true;
    completionMessage.textContent = '';

    showMessage(
        toolMessage,
        'Select a maintenance task to view associated tools.'
    );
}

// Reset equipment and task selection
function resetSelection() {
    selectedEquipment = null;

    equipmentDetailsSection.hidden = true;
    equipmentDetails.replaceChildren();
    taskList.replaceChildren();

    showMessage(
        taskMessage,
        'Select equipment to view available maintenance tasks.'
    );

    resetTools();
}

// Create a selectable result card
function createCard(title, details, className, onClick) {
    const card = document.createElement('button');
    card.type = 'button';
    card.className = className;

    const heading = document.createElement('h3');
    heading.textContent = title;
    card.appendChild(heading);

    details.forEach(detail => {
        const paragraph = document.createElement('p');
        paragraph.textContent = detail;
        card.appendChild(paragraph);
    });

    card.addEventListener('click', onClick);

    return card;
}

// UC-01: Equipment Search
searchForm.addEventListener('submit', async event => {
    event.preventDefault();

    const version = ++requestVersion;
    const criteria = searchInput.value.trim();

    searchResults.replaceChildren();
    resetSelection();

    if (!criteria) {
        showMessage(
            searchMessage,
            'Please enter an equipment ID or name.',
            true
        );
        return;
    }

    showMessage(searchMessage, 'Searching...');

    try {
        const data = await fetchData(
            `/api/equipment?search=${encodeURIComponent(criteria)}`
        );

        if (version !== requestVersion) return;

        showMessage(searchMessage, data.message);

        data.results.forEach(equipment => {
            const card = createCard(
                equipment.equipmentName,
                [
                    `Equipment ID: ${equipment.equipmentId}`,
                    `Location: ${equipment.location}`
                ],
                'result-card',
                () => selectEquipment(equipment.equipmentId, card)
            );

            searchResults.appendChild(card);
        });

    } catch (error) {
        if (version !== requestVersion) return;
        showMessage(searchMessage, error.message, true);
    }
});

// FR-05: Display selected equipment
async function selectEquipment(equipmentId, card) {
    const version = ++requestVersion;

    resetSelection();

    document.querySelectorAll('.result-card').forEach(item => {
        item.classList.remove('selected');
    });

    card.classList.add('selected');

    showMessage(taskMessage, 'Loading maintenance tasks...');

    try {
        const id = encodeURIComponent(equipmentId);

        const equipment = await fetchData(
            `/api/equipment/${id}`
        );

        if (version !== requestVersion) return;

        selectedEquipment = equipment;

        const details = [
            `Equipment ID: ${equipment.equipmentId}`,
            `Equipment Name: ${equipment.equipmentName}`,
            `Location: ${equipment.location}`,
            `Equipment Type: ${equipment.equipmentType}`
        ];

        details.forEach(detail => {
            const paragraph = document.createElement('p');
            paragraph.textContent = detail;
            equipmentDetails.appendChild(paragraph);
        });

        equipmentDetailsSection.hidden = false;

        await loadTasks(equipmentId, version);

    } catch (error) {
        if (version !== requestVersion) return;
        showMessage(taskMessage, error.message, true);
    }
}

// UC-02: Retrieve maintenance tasks
async function loadTasks(equipmentId, version) {
    const data = await fetchData(
        `/api/equipment/${encodeURIComponent(equipmentId)}/tasks`
    );

    if (version !== requestVersion) return;

    showMessage(
        taskMessage,
        data.message || 'Select a maintenance task.'
    );

    data.tasks.forEach(task => {
        const card = createCard(
            task.taskName,
            [`Task ID: ${task.taskId}`],
            'task-card',
            () => selectTask(task, card)
        );

        taskList.appendChild(card);
    });
}

// UC-03: Retrieve associated tools
async function selectTask(task, card) {
    if (!selectedEquipment) return;

    const version = ++requestVersion;
    const equipmentId = selectedEquipment.equipmentId;

    resetTools();

    document.querySelectorAll('.task-card').forEach(item => {
        item.classList.remove('selected');
    });

    card.classList.add('selected');

    showMessage(toolMessage, 'Loading associated tools...');

    try {
        const data = await fetchData(
            `/api/equipment/${encodeURIComponent(equipmentId)}` +
            `/tasks/${encodeURIComponent(task.taskId)}/tools`
        );

        if (version !== requestVersion) return;

        currentTools = data.tools;
        syncChecklist(data.checklistStatus);

        showMessage(
            toolMessage,
            data.message || `Selected task: ${task.taskName}`
        );

        displayTools();

    } catch (error) {
        if (version !== requestVersion) return;
        showMessage(toolMessage, error.message, true);
    }
}

// FR-09, FR-10, FR-11: Display tool checklist
function displayTools() {
    toolList.replaceChildren();

    if (currentTools.length === 0) {
        checklistProgress.hidden = true;
        return;
    }

    currentTools.forEach(tool => {
        const row = document.createElement('div');
        row.className = 'tool-row';

        const label = document.createElement('label');

        const checkbox = document.createElement('input');
        checkbox.type = 'checkbox';
        checkbox.checked = gatheredTools.has(tool.toolId);

        const name = document.createElement('span');
        name.textContent = tool.toolName;

        const classification = document.createElement('span');
        classification.className =
            tool.classification === 'required'
                ? 'required'
                : 'recommended';

        classification.textContent = tool.classification;

        label.appendChild(checkbox);
        label.appendChild(name);

        row.appendChild(label);
        row.appendChild(classification);

        
// FR-12: Mark individual tools as gathered
checkbox.addEventListener('change', async () => {
    const version = requestVersion;
    const gathered = checkbox.checked;

    // Prevent overlapping checklist updates
    const checkboxes =
        toolList.querySelectorAll('input[type="checkbox"]');

    checkboxes.forEach(input => {
        input.disabled = true;
    });

    try {
        const data = await fetchData(
            `/api/checklist/tools/${encodeURIComponent(tool.toolId)}`,
            {
                method: 'PATCH',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    gathered: gathered
                })
            }
        );

        if (version !== requestVersion) return;

        syncChecklist(data.checklistStatus);

        displayTools();

    } catch (error) {
        if (version !== requestVersion) return;

        displayTools();

        showMessage(
            toolMessage,
            'Unable to update tool status.',
            true
        );
    }
});


        row.classList.toggle('gathered', checkbox.checked);
        toolList.appendChild(row);
    });

    checklistProgress.hidden = false;

    updateProgress();
}

// Track required tool completion
function updateProgress() {
    const requiredTools = currentTools.filter(
        tool => tool.classification === 'required'
    );

    const requiredGathered = requiredTools.filter(
        tool => gatheredTools.has(tool.toolId)
    ).length;

    const totalRequired = requiredTools.length;

    const percentage = totalRequired === 0
        ? 100
        : Math.round(
            (requiredGathered / totalRequired) * 100
        );

    progressText.textContent =
        `${requiredGathered} of ${totalRequired} required tools gathered`;

    progressBar.value = percentage;

    if (totalRequired > 0 &&
        requiredGathered === totalRequired) {

        completionMessage.textContent =
            'All required tools gathered.';

    } else if (totalRequired === 0) {

        completionMessage.textContent =
            'No required tools for this task.';

    } else {
        completionMessage.textContent = '';
    }
}
