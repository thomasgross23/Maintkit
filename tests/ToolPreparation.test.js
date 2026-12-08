const ToolPreparation = require('../src/ToolPreparation');

describe('ToolPreparation', () => {
    let preparation;

    beforeEach(() => {
        preparation = new ToolPreparation();
    });

    test('FR-09: Retrieves tools for selected task', () => {
        // Arrange
        const taskId = 'MT-001';

        // Act
        const tools = preparation.getTools(taskId);

        // Assert
        expect(tools).toHaveLength(4);
    });

    test('FR-10: Identifies required and recommended tools', () => {
        // Arrange
        const taskId = 'MT-001';

        // Act
        const tools = preparation.getTools(taskId);

        // Assert
        expect(tools.filter(tool =>
            tool.classification === 'required'
        )).toHaveLength(3);

        expect(tools.filter(tool =>
            tool.classification === 'recommended'
        )).toHaveLength(1);
    });

    test('FR-11: Prepares checklist for selected task', () => {
        // Arrange
        const taskId = 'MT-001';

        // Act
        preparation.prepareChecklist(taskId);

        // Assert
        expect(preparation.getChecklistStatus()).toEqual({
            'T-001': false,
            'T-002': false,
            'T-003': false,
            'T-004': false
        });
    });

    test('FR-12: Marks a selected tool as gathered', () => {
        // Arrange
        preparation.prepareChecklist('MT-001');

        // Act
        const result = preparation.markGathered(
            'T-001', true
        );

        // Assert
        expect(result).toBe(true);
        expect(
            preparation.getChecklistStatus()['T-001']
        ).toBe(true);
    });

    test('FR-13: Generates notification for task without tools', () => {
        // Arrange
        const taskId = 'MT-008';

        // Act
        const tools = preparation.prepareChecklist(taskId);

        // Assert
        expect(tools).toHaveLength(0);
        expect(preparation.getToolMessage()).toBe(
            'No tool information is available for the selected task.'
        );
    });

    test('Resets checklist when another task is selected', () => {
        // Arrange
        preparation.prepareChecklist('MT-001');
        preparation.markGathered('T-001', true);

        // Act
        preparation.prepareChecklist('MT-002');

        // Assert
        expect(preparation.getChecklistStatus()).toEqual({
            'T-005': false,
            'T-001': false
        });
    });
});
