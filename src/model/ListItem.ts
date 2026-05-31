export interface Item {
  id: string;
  item: string;
  checked: boolean;
}

export default class ListItem implements Item {
  #id: string;
  #item: string;
  #checked: boolean;

  constructor(id: string, item: string, checked: boolean) {
    this.#id = id;
    this.#item = item;
    this.#checked = checked;
  }

  get id(): string {
    return this.#id;
  }

  get item(): string {
    return this.#item;
  }

  get checked(): boolean {
    return this.#checked;
  }

  set id(id: string) {
    this.#id = id;
  }

  set item(item: string) {
    this.#item = item;
  }

  set checked(checked: boolean) {
    this.#checked = checked;
  }

}