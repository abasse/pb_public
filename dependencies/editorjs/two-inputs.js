class TwoInputsTool {
  constructor({ data, config, api}) {
    this.data = data || { first: '', second: '' };
    this.openDrawer = config?.openDrawer; // Save reference
    this.wrapper = undefined;
    this.api = api;

     this.formschema = {
            "type": "form",
            "body": [
                   {
                    "type": "input-text",
                    "name": "id",
                    "label": "ID",
                    "visible": false
                },
                {
                    "type": "input-text",
                    "name": "first",
                    "label": "First"
                },
                {
                    "type": "input-text",
                    "name": "second",
                    "label": "Second"
                }
            ]
        };
  }





  static get toolbox() {
    return {
      title: 'Two Inputs',
      icon: `<svg width="20" height="20" viewBox="0 0 20 20"><rect x="3" y="6" width="14" height="2" rx="1" fill="#ccc"/><rect x="3" y="12" width="14" height="2" rx="1" fill="#ccc"/></svg>`
    };
  }

  render() {
    this.wrapper = document.createElement('div');

    this.firstInput = document.createElement('input');
    this.firstInput.type = 'text';
    this.firstInput.placeholder = 'First input';
    this.firstInput.value = this.data.first || '';
    this.firstInput.addEventListener('input', () => {
      this.data.first = this.firstInput.value;
    });

    this.secondInput = document.createElement('input');
    this.secondInput.type = 'text';
    this.secondInput.placeholder = 'Second input';
    this.secondInput.value = this.data.second || '';
    this.secondInput.addEventListener('input', () => {
      this.data.second = this.secondInput.value;
    });

    this.wrapper.appendChild(this.firstInput);
    this.wrapper.appendChild(document.createElement('br'));
    this.wrapper.appendChild(this.secondInput);

    //add a button at the end and set the class to 'btn btn-primary'
    const button = document.createElement('button');
    button.textContent = 'Settings';

    button.addEventListener('click', (event) => {
      event.preventDefault();

      const currentIndex = this.api.blocks.getCurrentBlockIndex();
      const block = this.api.blocks.getBlockByIndex(currentIndex);
    
      if (this.openDrawer) {
        this.openDrawer(this.formschema, { id: block.id, first: this.firstInput.value, second: this.secondInput.value });
      }
    });

    this.wrapper.appendChild(button);
    return this.wrapper;
  }

  save(blockContent) {
    return {
      first: this.firstInput.value,
      second: this.secondInput.value,
    };
  }
}
