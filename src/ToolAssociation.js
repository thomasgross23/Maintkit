class ToolAssociation {

    constructor(classification) {
        if (classification !== 'required' &&
            classification !== 'recommended') {
            throw new Error('Invalid tool classification');
        }

        this.classification = classification;
    }

    getClassification() {
        return this.classification;
    }
}

module.exports = ToolAssociation;
