import './css/style.css'
import FullList from './model/FullList'
import ListItem from './model/ListItem'
import ListTemplate from './templates/ListTemplate'

const initApp = (): void => {
  const fullList = FullList.instance;
  const template = ListTemplate.instance;

  const itemEntryForm = document.getElementById(
    "itemEntryForm"
  ) as HTMLFormElement;
  itemEntryForm.addEventListener("submit", (event: SubmitEvent): void => {
    event.preventDefault();

    const input = document.getElementById("newItem") as HTMLInputElement;
    const newEntryText: string = input.value.trim();
    if (!newEntryText.length) return;

    const itemId: number = fullList.list.length
      ? fullList.list.reduce((highestId, item) => {
          return Math.max(highestId, Number.parseInt(item.id, 10));
        }, 0) + 1
      : 1;
    
    const newItem = new ListItem(itemId.toString(), newEntryText, false);

    fullList.addItem(newItem);
    template.render(fullList);
    input.value = "";
  });

  const clearItems = document.getElementById("clearItemsButton") as HTMLButtonElement;

  clearItems.addEventListener("click", (): void => {
    fullList.clearList();
    template.clear();
  });

  fullList.load();
  template.render(fullList);
}

document.addEventListener("DOMContentLoaded", initApp)