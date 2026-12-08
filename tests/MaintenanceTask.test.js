const MaintenanceTask = require('../src/MaintenanceTask');

describe('MaintenanceTask', () => {
    let maintenanceTask;

    beforeEach(() => {
        maintenanceTask = new MaintenanceTask();
    });

    test('FR-06: Returns tasks for selected equipment', () => {
        // Arrange
        const equipmentId = 'P-101';

        // Act
        const tasks = maintenanceTask.getTasks(equipmentId);

        // Assert
        expect(tasks).toHaveLength(2);
        expect(tasks.every(task =>
            task.equipmentId === equipmentId
        )).toBe(true);
    });

    test('FR-07: Selects a valid maintenance task', () => {
        // Arrange
        const equipmentId = 'P-101';
        const taskId = 'MT-001';

        // Act
        const task = maintenanceTask.selectTask(
            equipmentId, taskId
        );

        // Assert
        expect(task.taskName).toBe(
            'Mechanical Seal Replacement'
        );
    });

    test('FR-07: Rejects a task belonging to different equipment', () => {
        // Arrange
        const equipmentId = 'P-101';
        const taskId = 'MT-003';

        // Act
        const task = maintenanceTask.selectTask(
            equipmentId, taskId
        );

        // Assert
        expect(task).toBeNull();
    });

    test('Rejects an invalid maintenance task ID', () => {
        // Arrange
        const equipmentId = 'P-101';
        const taskId = 'MT-999';

        // Act
        const task = maintenanceTask.selectTask(
            equipmentId, taskId
        );

        // Assert
        expect(task).toBeNull();
    });

    test('FR-08: Returns notification when no tasks exist', () => {
        // Arrange
        const equipmentId = 'M-501';

        // Act
        const tasks = maintenanceTask.getTasks(equipmentId);
        const message = maintenanceTask.getTaskMessage(tasks);

        // Assert
        expect(tasks).toHaveLength(0);
        expect(message).toBe(
            'No maintenance tasks are available for the selected equipment.'
        );
    });

    test('Returns no notification when tasks are available', () => {
        // Arrange
        const tasks = maintenanceTask.getTasks('P-101');

        // Act
        const message = maintenanceTask.getTaskMessage(tasks);

        // Assert
        expect(message).toBeNull();
    });
});
