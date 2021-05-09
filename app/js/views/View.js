class View {
    constructor(selector) {
        this._content = $(selector);
    }
    setTemplate(obj) {
        this._content.html(this.getTemplate(obj));
    }
}
