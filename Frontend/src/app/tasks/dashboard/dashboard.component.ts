import { Component, OnInit , ChangeDetectorRef } from '@angular/core';
import { Router } from '@angular/router';
import { MatSnackBar } from '@angular/material/snack-bar';
import { TaskService, Task } from '../task.service';
import { AuthService } from '../../auth/auth.service';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent implements OnInit {

  tasks: Task[] = [];
  title = '';
  description = '';
  editingTaskId: number | null = null;

  constructor(
    private taskService: TaskService,
    private authService: AuthService,
    private snackBar: MatSnackBar,
    private router: Router,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit() {
    this.taskService.getTasks().subscribe({
      next: (res) => this.tasks = res
    });
  }

  // ADD / UPDATE TASK
 
  saveTask() {
    if (!this.title.trim() || !this.description.trim()) {
      this.snackBar.open('⚠️ Title & Description required', 'Close', { duration: 2500 });
      return;
    }

    // 🔄 UPDATE
    if (this.editingTaskId) {
      this.taskService.updateTask(this.editingTaskId, this.title, this.description)
        .subscribe(updated => {
          const index = this.tasks.findIndex(t => t.id === updated.id);
          if (index !== -1) this.tasks[index] = updated;

          this.snackBar.open('✅ Task updated', 'Close', { duration: 2000 });
          this.resetForm();
        });
      return;
    }

    // CREATE (OPTIMISTIC)
    const tempTask: Task = {
      id: Date.now(),           // temporary ID
      title: this.title,
      description: this.description
    };

    // INSTANT UI
    this.tasks.unshift(tempTask);
    this.resetForm();

    this.cdr.detectChanges();

    //  BACKEND SYNC
    this.taskService.addTask(tempTask.title, tempTask.description)
      .subscribe({
        next: (savedTask) => {
          const index = this.tasks.findIndex(t => t.id === tempTask.id);
          if (index !== -1) this.tasks[index] = savedTask;
          this.snackBar.open('✅ Task added', 'Close', { duration: 2000 });
        },
        error: () => {
          // rollback
          this.tasks = this.tasks.filter(t => t.id !== tempTask.id);
          this.snackBar.open('❌ Failed to add task', 'Close', { duration: 2500 });
        }
      });
  }

  // Edit Task Ke Liye
  editTask(task: Task) {
    this.editingTaskId = task.id;
    this.title = task.title;
    this.description = task.description;
  }

  
  // Delete Kar dena (OPTIMISTIC)
  
  deleteTask(id: number) {
    const backup = [...this.tasks];

    //  INSTANT UI REMOVE
    this.tasks = this.tasks.filter(t => t.id !== id);

    this.taskService.deleteTask(id).subscribe({
      next: () => {
        this.snackBar.open('🗑️ Task deleted', 'Close', { duration: 2000 });
      },
      error: () => {
        // rollback
        this.tasks = backup;
        this.snackBar.open('❌ Delete failed', 'Close', { duration: 2500 });
      }
    });
  }

  // After Entring the Data User Can logOut Okay
  resetForm() {
    this.title = '';
    this.description = '';
    this.editingTaskId = null;
    
  }

  // User Can LogOut
  logout() {
    this.authService.logout();
    this.router.navigate(['/login']);
  }

  trackById(index: number, task: Task) {
    return task.id;
  }
}
