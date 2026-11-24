const ToolAssociation = require('../src/ToolAssociation');

describe('ToolAssociation', () => {

    test('TC-03: Identifies a required tool', () => {
        // Arrange
        const classification = 'required';

        // Act
        const association = new ToolAssociation(classification);

        // Assert
        expect(association.getClassification()).toBe('required');
    });

    test('TC-03: Identifies a recommended tool', () => {
        // Arrange
        const classification = 'recommended';

        // Act
        const association = new ToolAssociation(classification);

        // Assert
        expect(association.getClassification()).toBe('recommended');
    });

    test('TC-04: Rejects an invalid tool classification', () => {
        // Arrange
        const classification = 'Optional';

        // Act and Assert
        expect(() => new ToolAssociation(classification))
            .toThrow('Invalid tool classification');
    });

});
