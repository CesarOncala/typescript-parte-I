
namespace Views {

    export class negociacoesView extends Views.View <negociacoes> {

        getTemplate(ngcoes: negociacoes): string {
            return `
        <table class="table table-hover table-bordered">
            <thead>
                <tr>
                    <th>DATA</th>
                    <th>QUANTIDADE</th>
                    <th>VALOR</th>
                    <th>VOLUME</th>
                </tr>
            </thead>

            <tbody> 
                ${ngcoes.getNegociacoes().map(o =>
                `
                    <tr>
                        <td>${o.date.getDate()}/${o.date.getMonth() + 1}/${o.date.getFullYear()}</td>
                        <td>${o.quantity}</td>
                        <td>${o.value}</td>
                        <td>${o.volume}</td>
                    </tr>                        
                `
            ).join("")}
            </tbody>

            <tfoot>
            </tfoot>
        </table>          
        `
        }

    }
}