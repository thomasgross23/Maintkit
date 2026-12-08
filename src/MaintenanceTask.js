const maintenanceData = require('../data/maintenanceTasks.json');

class MaintenanceTask {
    constructor(tasks = maintenanceData) {
        this.tasks = tasks;
    }

    getTasks(equipmentId) {
        return this.tasks.filter(task =>
            task.equipmentId === equipmentId
        );
    }

    selectTask(equipmentId, taskId) {
        return this.tasks.find(task =>
            task.equipmentId === equipmentId &&
            task.taskId === taskId
        ) || null;
    }

    getTaskMessage(tasks) {
        if (tasks.length === 0) {
            return 'No maintenance tasks are available for the selected equipment.';
        }

        return null;
    }
}

module.exports = MaintenanceTask;
