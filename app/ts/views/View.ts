//declare var $: any;
// private _content: any;

namespace Views {
   export abstract class View<T> {

        private _content: JQuery;

        constructor(selector: string) {
            this._content = $(selector);
        }

        setTemplate(obj: T): void {
            this._content.html(this.getTemplate(obj));
        }

        abstract getTemplate(obj: T): string;



    } 
} 