class negociacoes {
    constructor() {
        this._dataArray = [];
    }
    addNegociacao(obj) {
        this._dataArray.push(obj);
    }
    getNegociacoes() {
        return [...this._dataArray];
    }
}
