const EquipmentSearch = require('../src/EquipmentSearch');

describe('EquipmentSearch', () => {
    let equipmentSearch;

    beforeEach(() => {
        equipmentSearch = new EquipmentSearch();
    });

    test('FR-01: Searches equipment by ID', () => {
        // Arrange
        const criteria = 'P-101';

        // Act
        const results = equipmentSearch.search(criteria);

        // Assert
        expect(results).toHaveLength(1);
        expect(results[0].equipmentId).toBe('P-101');
    });

    test('FR-02: Searches equipment by name', () => {
        // Arrange
        const criteria = 'cooling tower';

        // Act
        const results = equipmentSearch.search(criteria);

        // Assert
        expect(results).toHaveLength(2);
    });

    test('FR-03: Notifies user when no equipment matches', () => {
        // Arrange
        const criteria = 'XYZ-999';

        // Act
        const results = equipmentSearch.search(criteria);
        const message = equipmentSearch.getSearchMessage(results);

        // Assert
        expect(results).toHaveLength(0);
        expect(message).toBe('No matching equipment was found.');
    });

    test('FR-04: Returns identifying information', () => {
        // Arrange
        const criteria = 'P-101';

        // Act
        const results = equipmentSearch.search(criteria);

        // Assert
        expect(results[0]).toEqual({
            equipmentId: 'P-101',
            equipmentName: 'Cooling Tower Supply Pump',
            location: 'Utilities - Cooling Tower Area'
        });
    });

    test('FR-05: Returns selected equipment details', () => {
        // Arrange
        const equipmentId = 'P-101';

        // Act
        const result =
            equipmentSearch.getEquipmentDetails(equipmentId);

        // Assert
        expect(result).toEqual({
            equipmentId: 'P-101',
            equipmentName: 'Cooling Tower Supply Pump',
            location: 'Utilities - Cooling Tower Area',
            equipmentType: 'Centrifugal Pump'
        });
    });

    test('Returns no results for an empty search', () => {
        // Arrange
        const criteria = '';

        // Act
        const results = equipmentSearch.search(criteria);

        // Assert
        expect(results).toHaveLength(0);
    });

    test('Returns null for an invalid equipment ID', () => {
        // Arrange
        const equipmentId = 'XYZ-999';

        // Act
        const result =
            equipmentSearch.getEquipmentDetails(equipmentId);

        // Assert
        expect(result).toBeNull();
    });

    test('Returns no notification when equipment matches', () => {
        // Arrange
        const results = equipmentSearch.search('P-101');

        // Act
        const message = equipmentSearch.getSearchMessage(results);

        // Assert
        expect(message).toBeNull();
    });
});
