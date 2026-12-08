const toolData = require('../data/toolAssociations.json');
const ToolAssociation = require('./ToolAssociation');
const ToolChecklistController = require('./ToolChecklistController');

class ToolPreparation {
    constructor(associations = toolData) {
        this.associations = associations;
        this.checklist = new ToolChecklistController();
    }

    getTools(taskId) {
        return this.associations
            .filter(tool => tool.taskId === taskId)
            .map(tool => {
                const association =
                    new ToolAssociation(tool.classification);

                return {
                    toolId: tool.toolId,
                    toolName: tool.toolName,
                    classification:
                        association.getClassification()
                };
            });
    }

    prepareChecklist(taskId) {
        const tools = this.getTools(taskId);
        return this.checklist.loadTools(tools);
    }

    markGathered(toolId, gathered) {
        return this.checklist.markGathered(toolId, gathered);
    }

    getChecklistStatus() {
        return this.checklist.getChecklistStatus();
    }

    getToolMessage() {
        return this.checklist.getToolMessage();
    }
}

module.exports = ToolPreparation;
