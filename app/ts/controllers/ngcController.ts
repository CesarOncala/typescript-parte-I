// import msgView = Views.msgView
// import negociacoesView = Views.negociacoesView

class ngcController {
 

    private _date: HTMLInputElement;
    private _qtd: HTMLInputElement;
    private _value: HTMLInputElement;
    private _ngcoes = new negociacoes();
    private _msgs = new Views.msgView("[data-content='mensagemView']");
    private _template = new Views.negociacoesView("[data-content='tableContent']");


    constructor() {
        this._date = <HTMLInputElement>document.querySelector('#data');
        this._qtd = <HTMLInputElement>document.querySelector('#quantidade');
        this._value = <HTMLInputElement>document.querySelector('#valor');
    }

    AddObj(e: Event) {
        event.preventDefault();

        const x = new negociacao(
            new Date(this._date.value.replace(/-/g, ',')),
            parseFloat(this._value.value),
            parseInt(this._qtd.value)
        );

        this._ngcoes.addNegociacao(x);
        this._template.setTemplate(this._ngcoes);
        this._msgs.setTemplate("Delicia");
        

    }

}
