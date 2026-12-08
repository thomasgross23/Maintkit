const express = require('express');
const path = require('path');

const EquipmentSearch = require('./src/EquipmentSearch');
const MaintenanceTask = require('./src/MaintenanceTask');
const ToolPreparation = require('./src/ToolPreparation');
const ToolChecklistController = require('./src/ToolChecklistController');

const app = express();
const PORT = 3000;

const equipmentSearch = new EquipmentSearch();
const maintenanceTask = new MaintenanceTask();
const toolPreparation = new ToolPreparation();
const checklistController = new ToolChecklistController();

app.use(express.json());

app.use(express.static(
    path.join(__dirname, 'public')
));

// UC-01: Search for equipment
app.get('/api/equipment', (req, res) => {
    const criteria = req.query.search;

    if (typeof criteria !== 'string') {
        return res.status(400).json({
            message: 'Search criteria is required.'
        });
    }

    const results = equipmentSearch.search(criteria);

    res.json({
        results: results,
        message: equipmentSearch.getSearchMessage(results)
    });
});

// UC-01: View selected equipment details
app.get('/api/equipment/:equipmentId', (req, res) => {
    const equipment = equipmentSearch.getEquipmentDetails(
        req.params.equipmentId
    );

    if (!equipment) {
        return res.status(404).json({
            message: 'Equipment not found.'
        });
    }

    res.json(equipment);
});

// UC-02: Retrieve maintenance tasks
app.get('/api/equipment/:equipmentId/tasks', (req, res) => {
    const equipment = equipmentSearch.getEquipmentDetails(
        req.params.equipmentId
    );

    if (!equipment) {
        return res.status(404).json({
            message: 'Equipment not found.'
        });
    }

    const tasks = maintenanceTask.getTasks(
        req.params.equipmentId
    );

    res.json({
        tasks: tasks,
        message: maintenanceTask.getTaskMessage(tasks)
    });
});


// UC-03: Retrieve associated tools
app.get('/api/equipment/:equipmentId/tasks/:taskId/tools',
    (req, res) => {
        const task = maintenanceTask.selectTask(
            req.params.equipmentId,
            req.params.taskId
        );

        if (!task) {
            return res.status(404).json({
                message: 'Maintenance task not found.'
            });
        }

        const tools = toolPreparation.getTools(task.taskId);

        checklistController.loadTools(tools);

        res.json({
            tools: tools,
            message: checklistController.getToolMessage(),
            checklistStatus: checklistController.getChecklistStatus()
        });
    }
);

// FR-12: Update individual tool status
app.patch('/api/checklist/tools/:toolId', (req, res) => {
    const { gathered } = req.body;

    if (typeof gathered !== 'boolean') {
        return res.status(400).json({
            message: 'Gathered status must be true or false.'
        });
    }

    const updated = checklistController.markGathered(
        req.params.toolId,
        gathered
    );

    if (!updated) {
        return res.status(404).json({
            message: 'Tool not found in the checklist.'
        });
    }

    res.json({
        checklistStatus: checklistController.getChecklistStatus()
    });
});

// Retrieve current checklist status
app.get('/api/checklist', (req, res) => {
    res.json({
        checklistStatus: checklistController.getChecklistStatus()
    });
});


// Start local server
app.listen(PORT, '127.0.0.1', () => {
    console.log(
        `MaintKit is running at http://localhost:${PORT}`
    );
});
