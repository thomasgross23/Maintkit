const Administration = require('../src/Administration');
const ToolAssociation = require('../src/ToolAssociation');

describe('Administration', () => {

    test('TC-10: Rejects unauthorized tool association modification', () => {
        // Arrange
        const administration = new Administration({
            isAdmin: false
        });
        const association = new ToolAssociation('required');

        // Act
        const result = administration.updateToolAssociation(
            association, 'recommended'
        );

        // Assert
        expect(result).toBe(false);
        expect(association.getClassification()).toBe('required');
    });

    test('TC-10: Allows authorized tool association modification', () => {
        // Arrange
        const administration = new Administration({
            isAdmin: true
        });
        const association = new ToolAssociation('required');

        // Act
        const result = administration.updateToolAssociation(
            association, 'recommended'
        );

        // Assert
        expect(result).toBe(true);
        expect(association.getClassification()).toBe('recommended');
    });

});
