
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface Book {
  id: number;
  title: string;
  author: string;
  isbn: string;
  category: string;
}

@Component({
  selector: 'app-books',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './books.html',
  styleUrl: './books.css'
})
export class Books {

  showForm = false;
  searchText = '';

  isEditing = false;
  editingBookId: number | null = null;

  newBook = {
    title: '',
    author: '',
    isbn: '',
    category: ''
  };

  books: Book[] = [
    { id: 1, title: 'Clean Code', author: 'Robert C. Martin', isbn: '9780132350884', category: 'Programming' },
    { id: 2, title: 'Atomic Habits', author: 'James Clear', isbn: '9780735211292', category: 'Self Help' },
    { id: 3, title: 'Python Crash Course', author: 'Eric Matthes', isbn: '9781718502703', category: 'Programming' },
    { id: 4, title: 'The Alchemist', author: 'Paulo Coelho', isbn: '9780062315007', category: 'Fiction' }
  ];

  get filteredBooks(): Book[] {
    const search = this.searchText.toLowerCase().trim();

    return this.books.filter(book =>
      book.title.toLowerCase().includes(search) ||
      book.author.toLowerCase().includes(search) ||
      book.isbn.includes(search) ||
      book.category.toLowerCase().includes(search)
    );
  }

  addBook() {
    if (!this.validateBook()) return;

    const book: Book = {
      id: Date.now(),
      title: this.newBook.title.trim(),
      author: this.newBook.author.trim(),
      isbn: this.newBook.isbn.trim(),
      category: this.newBook.category.trim()
    };

    this.books.unshift(book);
    this.resetForm();
  }

  editBook(book: Book) {
    this.isEditing = true;
    this.editingBookId = book.id;

    this.newBook = {
      title: book.title,
      author: book.author,
      isbn: book.isbn,
      category: book.category
    };

    this.showForm = true;
  }

  updateBook() {
    if (!this.validateBook() || this.editingBookId === null) return;

    this.books = this.books.map(book =>
      book.id === this.editingBookId
        ? {
            ...book,
            title: this.newBook.title.trim(),
            author: this.newBook.author.trim(),
            isbn: this.newBook.isbn.trim(),
            category: this.newBook.category.trim()
          }
        : book
    );

    this.resetForm();
  }

  validateBook(): boolean {
    if (
      !this.newBook.title.trim() ||
      !this.newBook.author.trim() ||
      !this.newBook.isbn.trim() ||
      !this.newBook.category.trim()
    ) {
      alert('Please fill in all fields.');
      return false;
    }

    return true;
  }

  resetForm() {
    this.newBook = {
      title: '',
      author: '',
      isbn: '',
      category: ''
    };

    this.isEditing = false;
    this.editingBookId = null;
    this.showForm = false;
  }

  deleteBook(id: number) {
    this.books = this.books.filter(book => book.id !== id);
  }
}
