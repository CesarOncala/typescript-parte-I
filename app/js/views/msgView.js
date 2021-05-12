var Views;
(function (Views) {
    class msgView extends Views.View {
        getTemplate(obj) {
            return `<p class='alert alert-info'>${obj}</p>`;
        }
    }
    Views.msgView = msgView;
})(Views || (Views = {}));
