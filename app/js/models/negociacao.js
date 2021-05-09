class negociacao {
    constructor(date, value, quantity) {
        this._date = date;
        this._value = value;
        this._quantity = quantity;
    }
    get date() {
        return this._date;
    }
    get value() {
        return this._value;
    }
    get quantity() {
        return this._quantity;
    }
    get volume() {
        return this._quantity * this.value;
    }
}
