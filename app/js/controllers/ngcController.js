class ngcController {
    constructor() {
        this._ngcoes = new negociacoes();
        this._msgs = new Views.msgView("[data-content='mensagemView']");
        this._template = new Views.negociacoesView("[data-content='tableContent']");
        this._date = document.querySelector('#data');
        this._qtd = document.querySelector('#quantidade');
        this._value = document.querySelector('#valor');
    }
    AddObj(e) {
        event.preventDefault();
        const x = new negociacao(new Date(this._date.value.replace(/-/g, ',')), parseFloat(this._value.value), parseInt(this._qtd.value));
        this._ngcoes.addNegociacao(x);
        this._template.setTemplate(this._ngcoes);
        this._msgs.setTemplate("Delicia");
    }
}
