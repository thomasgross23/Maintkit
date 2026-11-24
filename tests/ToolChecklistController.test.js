const ToolChecklistController = require('../src/ToolChecklistController');

describe('ToolChecklistController', () => {

    let controller;
    let tools;

    beforeEach(() => {
        // Arrange
        tools = [
            { toolId: 'T01', toolName: 'Wrench' },
            { toolId: 'T02', toolName: 'Socket' },
            { toolId: 'T03', toolName: 'Screwdriver' },
            { toolId: 'T04', toolName: 'Pliers' }
        ];

        controller = new ToolChecklistController();
    });

    test.each([
        ['TC-08', 0],
        ['TC-02', 1],
        ['TC-01', 4]
    ])('%s: Retrieves %i associated tools', (testId, count) => {
        // Arrange
        const selectedTools = tools.slice(0, count);

        // Act
        const result = controller.loadTools(selectedTools);

        // Assert
        expect(result).toHaveLength(count);
    });

    test('TC-05: Creates a checklist containing all tools', () => {
        // Arrange
        controller.loadTools(tools);

        // Act
        const checklist = controller.getChecklistStatus();

        // Assert
        expect(checklist).toEqual({
            T01: false,
            T02: false,
            T03: false,
            T04: false
        });
    });

    test('TC-06: Marks a tool as gathered', () => {
        // Arrange
        controller.loadTools(tools);

        // Act
        const result = controller.markGathered('T01', true);

        // Assert
        expect(result).toBe(true);
        expect(controller.getChecklistStatus().T01).toBe(true);
    });


    test('TC-07: Rejects a nonexistent tool ID', () => {
        // Arrange
        controller.loadTools(tools);
        const originalStatus = controller.getChecklistStatus();

        // Act
        const result = controller.markGathered('T99', true);

        // Assert
        expect(result).toBe(false);
        expect(controller.getChecklistStatus()).toEqual(originalStatus);
    });

    test('TC-08: Generates a notification when no tools are associated', () => {
        // Arrange
        const selectedTools = [];

        // Act
        controller.loadTools(selectedTools);

        // Assert
        expect(controller.getToolMessage()).toBe(
            'No tool information is available for the selected task.'
        );
    });

    test('TC-08: Clears notification when tools are available', () => {
        // Arrange
        controller.loadTools([]);

        // Act
        controller.loadTools(tools);

        // Assert
        expect(controller.getToolMessage()).toBeNull();
    });

});
