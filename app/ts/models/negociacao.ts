class negociacao{
    private _date: Date;
    private _value: number;
    private _quantity: number;
    
    constructor(date: Date,value: number,quantity: number) {
        this._date = date;
        this._value = value;
        this._quantity = quantity;
    }
    
 // Versão mais resumida
    // constructor(
    //     private _data: Date, 
    //     private _quantidade: number,   
    //     private _valor: number) {}

 
    get date() {
        return this._date;
    }

    get value(){
        return this._value;
    }

    get quantity(){
        return this._quantity;
    }

    get volume(){
            return this._quantity * this.value;
    }

    

}