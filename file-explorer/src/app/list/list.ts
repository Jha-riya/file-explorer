import { Component, EventEmitter, Input, Output } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { CreateDialog } from '../create-dialog/create-dialog';
import { DataModel } from '../common/data.model';
import { Data } from '@angular/router';

@Component({
  selector: 'app-list',
  imports: [],
  templateUrl: './list.html',
  styleUrl: './list.css',
})
export class List {
  @Input() data: any;
  @Output() result = new EventEmitter<any>();

  expandedIds = new Set<string | number>();
  constructor(private dialog: MatDialog) {}
  toggleItem(id: string | number) {
    if (this.expandedIds.has(id)) {
      this.expandedIds.delete(id);
    } else {
      this.expandedIds.add(id);
    }
  }

  isItemExpanded(id: string | number): boolean {
    return this.expandedIds.has(id);
  }
  openPopUp(id: string) {
    const dialogRef = this.dialog.open(CreateDialog, {
      width: '400px',
      height: '200px',
      data: {},
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result) {
        console.log('Dialog result:', result);
        // this.result.emit(result);
        this.result.emit({
        ...result,
        parentId: id, 
        id: Math.random().toString(36).substring(2, 9)
      });
      }
    });
  }
}
