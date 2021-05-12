class negociacoes{
private _dataArray : negociacao[] = []

addNegociacao(obj: negociacao): void{
    this._dataArray.push(obj);
}

getNegociacoes(): negociacao[] {
    return  [...this._dataArray];
}


} 