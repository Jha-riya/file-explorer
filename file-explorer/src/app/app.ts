import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import fileData from '../data.json';
import { List } from './list/list';
import { F } from '@angular/cdk/keycodes';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, List],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly title = signal('file-explorer');
  data: any = fileData;
  constructor() {
    console.log('jsonData ', this.data);
  }
  mapResult(result: any) {
    console.log('result in parent', result);
    const newEntry = {
      id: result.id,
      name: result.name,
      isFolder: result.isFolder,
      children: result.isFolder ? [] : undefined,
    };
    const isAdded = this.addItem(this.data, result?.parentId, newEntry,);
    if(isAdded)
    this.data =[...this.data];
  }
  addItem(data: any,  parentId: string,newEntry: any,) {
    for (let i = 0; i <data.length; i++) {
      console.log('id ', data[i]?.id);
      if (parentId === data[i]?.id) {
        data[i]?.children?.push(newEntry);
        return true;
      }
      if (this.data[i]?.children && this.data[i]?.children.length > 0) {
        const found = this.addItem(data[i]?.children, parentId, newEntry);
        if (found) return true;
      }
    }
    return false;
  }
}
