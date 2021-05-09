class msgView extends View<string> {
  
      getTemplate(obj: string): string{
        return `<p class='alert alert-info'>${obj}</p>`;
    }

}