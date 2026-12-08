const equipmentData = require('../data/equipment.json');

class EquipmentSearch {
    constructor(equipment = equipmentData) {
        this.equipment = equipment;
    }

    search(criteria) {
        const query = criteria.trim().toLowerCase();

        if (query === '') {
            return [];
        }

        return this.equipment.filter(equipment =>
            equipment.equipmentId.toLowerCase().includes(query) ||
            equipment.equipmentName.toLowerCase().includes(query)
        ).map(equipment => ({
            equipmentId: equipment.equipmentId,
            equipmentName: equipment.equipmentName,
            location: equipment.location
        }));
    }

    getEquipmentDetails(equipmentId) {
        return this.equipment.find(equipment =>
            equipment.equipmentId === equipmentId
        ) || null;
    }

    getSearchMessage(results) {
        if (results.length === 0) {
            return 'No matching equipment was found.';
        }

        return null;
    }
}

module.exports = EquipmentSearch;
