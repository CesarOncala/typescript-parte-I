var Views;
(function (Views) {
    class View {
        constructor(selector) {
            this._content = $(selector);
        }
        setTemplate(obj) {
            this._content.html(this.getTemplate(obj));
        }
    }
    Views.View = View;
})(Views || (Views = {}));
