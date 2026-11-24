const ToolChecklistController = require('../src/ToolChecklistController');
const { performance } = require('node:perf_hooks');

describe('MaintKit Performance', () => {

    test('TC-09: Load associated tools within 2 seconds', () => {
        // Arrange
        const controller = new ToolChecklistController();

        const tools = [
            { toolId: 'T01', toolName: 'Wrench' },
            { toolId: 'T02', toolName: 'Socket' },
            { toolId: 'T03', toolName: 'Screwdriver' },
            { toolId: 'T04', toolName: 'Pliers' }
        ];

        // Act
        const startTime = performance.now();

        const result = controller.loadTools(tools);

        const endTime = performance.now();
        const elapsedTime = endTime - startTime;

        console.log(
            `Tool loading time: ${elapsedTime.toFixed(4)} ms`
        );

        // Assert
        expect(result).toHaveLength(4);
        expect(elapsedTime).toBeLessThanOrEqual(2000);
    });

});
