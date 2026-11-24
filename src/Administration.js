const ToolAssociation = require('./ToolAssociation');

class Administration {
    constructor(authContext) {
        this.authContext = authContext;
    }

    updateToolAssociation(association, classification) {
        if (this.authContext.isAdmin !== true) {
            return false;
        }

        const updatedAssociation =
            new ToolAssociation(classification);

        association.classification =
            updatedAssociation.getClassification();

        return true;
    }
}

module.exports = Administration;
