class ToolChecklistController {
    constructor() {
        this.checklistStatus = {};
        this.toolMessage = null;
    }

    loadTools(tools) {
        this.checklistStatus = {};

        for (const tool of tools) {
            this.checklistStatus[tool.toolId] = false;
        }

        if (tools.length === 0) {
            this.toolMessage =
                'No tool information is available for the selected task.';
        } else {
            this.toolMessage = null;
        }

        return tools;
    }

    getToolMessage() {
        return this.toolMessage;
    }

    markGathered(toolId, gathered) {
        if (!Object.hasOwn(this.checklistStatus, toolId)) {
            // B1: Tool does not exist
            return false;
        }

        // B2: Tool exists
        this.checklistStatus[toolId] = gathered;
        return true;
    }

    getChecklistStatus() {
        return { ...this.checklistStatus };
    }
}

module.exports = ToolChecklistController;
