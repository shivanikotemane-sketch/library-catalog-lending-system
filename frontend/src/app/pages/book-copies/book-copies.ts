
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface BookCopy {
  id: number;
  copyId: string;
  bookTitle: string;
  status: string;
  shelfLocation: string;
}

@Component({
  selector: 'app-book-copies',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './book-copies.html',
  styleUrl: './book-copies.css'
})
export class BookCopies {

  showForm = false;
  searchText = '';

  isEditing = false;
  editingCopyId: number | null = null;

  newCopy = {
    copyId: '',
    bookTitle: '',
    status: 'Available',
    shelfLocation: ''
  };

  copies: BookCopy[] = [
    { id: 1, copyId: 'CP001', bookTitle: 'Clean Code', status: 'Available', shelfLocation: 'A-01' },
    { id: 2, copyId: 'CP002', bookTitle: 'Clean Code', status: 'Borrowed', shelfLocation: 'A-01' },
    { id: 3, copyId: 'CP003', bookTitle: 'Atomic Habits', status: 'Available', shelfLocation: 'B-02' },
    { id: 4, copyId: 'CP004', bookTitle: 'Atomic Habits', status: 'Reserved', shelfLocation: 'B-02' },
    { id: 5, copyId: 'CP005', bookTitle: 'Python Crash Course', status: 'Available', shelfLocation: 'A-03' },
    { id: 6, copyId: 'CP006', bookTitle: 'The Alchemist', status: 'Borrowed', shelfLocation: 'C-01' }
  ];

  get filteredCopies(): BookCopy[] {
    const search = this.searchText.toLowerCase().trim();

    return this.copies.filter(copy =>
      copy.copyId.toLowerCase().includes(search) ||
      copy.bookTitle.toLowerCase().includes(search) ||
      copy.status.toLowerCase().includes(search) ||
      copy.shelfLocation.toLowerCase().includes(search)
    );
  }

  addCopy() {
    if (!this.validateCopy()) return;

    const copy: BookCopy = {
      id: Date.now(),
      copyId: this.newCopy.copyId.trim(),
      bookTitle: this.newCopy.bookTitle.trim(),
      status: this.newCopy.status,
      shelfLocation: this.newCopy.shelfLocation.trim()
    };

    this.copies.unshift(copy);
    this.resetForm();
  }

  editCopy(copy: BookCopy) {
    this.isEditing = true;
    this.editingCopyId = copy.id;

    this.newCopy = {
      copyId: copy.copyId,
      bookTitle: copy.bookTitle,
      status: copy.status,
      shelfLocation: copy.shelfLocation
    };

    this.showForm = true;
  }

  updateCopy() {
    if (!this.validateCopy() || this.editingCopyId === null) return;

    this.copies = this.copies.map(copy =>
      copy.id === this.editingCopyId
        ? {
            ...copy,
            copyId: this.newCopy.copyId.trim(),
            bookTitle: this.newCopy.bookTitle.trim(),
            status: this.newCopy.status,
            shelfLocation: this.newCopy.shelfLocation.trim()
          }
        : copy
    );

    this.resetForm();
  }

  validateCopy(): boolean {
    if (
      !this.newCopy.copyId.trim() ||
      !this.newCopy.bookTitle.trim() ||
      !this.newCopy.shelfLocation.trim()
    ) {
      alert('Please fill in all fields.');
      return false;
    }

    const duplicate = this.copies.some(copy =>
      copy.copyId.toLowerCase() === this.newCopy.copyId.trim().toLowerCase() &&
      copy.id !== this.editingCopyId
    );

    if (duplicate) {
      alert('This Copy ID already exists.');
      return false;
    }

    return true;
  }

  resetForm() {
    this.newCopy = {
      copyId: '',
      bookTitle: '',
      status: 'Available',
      shelfLocation: ''
    };

    this.isEditing = false;
    this.editingCopyId = null;
    this.showForm = false;
  }

  deleteCopy(id: number) {
    this.copies = this.copies.filter(copy => copy.id !== id);
  }
}
