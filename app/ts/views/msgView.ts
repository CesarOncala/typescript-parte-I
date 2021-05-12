
namespace Views {
  export class msgView extends Views.View <string> {

    getTemplate(obj: string): string {
      return `<p class='alert alert-info'>${obj}</p>`;
    }

  }
}
 