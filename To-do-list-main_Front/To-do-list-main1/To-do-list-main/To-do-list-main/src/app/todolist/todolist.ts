import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core'; import { FormsModule, NgForm } from '@angular/forms';
import { NgClass, NgIf } from '@angular/common';
@Component({
  selector: 'app-todolist',
  imports: [FormsModule, NgClass, NgIf],
  templateUrl: './todolist.html',
  styleUrl: './todolist.css'

})
export class Todolist implements OnInit {
  constructor(private http: HttpClient) { }

  protected readonly onsubmit = onsubmit;

  taskArray = [
    { taskName: "cuisine", isComplete: false, isReadOnly: true }
  ]


  onSubmit(form: NgForm) {
    this.taskArray.push({
      taskName: form.controls['newTack'].value,
      isComplete: false, isReadOnly: true,
    })
    form.reset()
  }

  onDelete(index: number) {
    this.taskArray.splice(index, 1);
  }

  onEdit(index: number) {
    this.taskArray[index].isReadOnly = false;
  }

  onSave(index: number, newTackName: string) {
    this.taskArray[index].isReadOnly = true;
    this.taskArray[index].taskName = newTackName;
  }

  onCheck(idx: number) {
    this.taskArray[idx].isComplete = !this.taskArray[idx].isComplete;
    console.log(this.taskArray[idx]);
  }

  taskNbr() {
    return this.taskArray.length;
  }

  ngOnInit() {
    this.http.get('http://localhost:3000/api/todos')  // 👈 كده الصح
      .subscribe({
        next: (res) => console.log('✅ الفرونت شايف الباك:', res),
        error: (err) => console.error('❌ في مشكلة بين الفرونت والباك:', err)
      });
  }
}
