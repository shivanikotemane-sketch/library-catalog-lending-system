
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface Loan {
  id: number;
  memberName: string;
  copyId: string;
  bookTitle: string;
  borrowDate: string;
  dueDate: string;
  status: 'Active' | 'Returned';
}

@Component({
  selector: 'app-loans',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './loans.html',
  styleUrl: './loans.css'
})
export class Loans {

  showForm = false;
  searchText = '';
  isEditing = false;
  editingLoanId: number | null = null;

  members = [
    'Rahul Sharma',
    'Ananya Rao',
    'Arjun Nair',
    'Priya Shetty'
  ];

  availableCopies = [
    { copyId: 'CP001', bookTitle: 'Clean Code' },
    { copyId: 'CP003', bookTitle: 'Atomic Habits' },
    { copyId: 'CP005', bookTitle: 'Python Crash Course' }
  ];

  newLoan = {
    memberName: '',
    copyId: '',
    bookTitle: '',
    borrowDate: '',
    dueDate: ''
  };

  loans: Loan[] = [
    {
      id: 1,
      memberName: 'Rahul Sharma',
      copyId: 'CP002',
      bookTitle: 'Clean Code',
      borrowDate: '2026-11-20',
      dueDate: '2026-12-04',
      status: 'Active'
    },
    {
      id: 2,
      memberName: 'Ananya Rao',
      copyId: 'CP006',
      bookTitle: 'The Alchemist',
      borrowDate: '2026-11-18',
      dueDate: '2026-12-02',
      status: 'Active'
    },
    {
      id: 3,
      memberName: 'Arjun Nair',
      copyId: 'CP004',
      bookTitle: 'Atomic Habits',
      borrowDate: '2026-11-10',
      dueDate: '2026-11-24',
      status: 'Returned'
    }
  ];

  get filteredLoans(): Loan[] {
    const search = this.searchText.toLowerCase().trim();

    return this.loans.filter(loan =>
      loan.memberName.toLowerCase().includes(search) ||
      loan.bookTitle.toLowerCase().includes(search) ||
      loan.copyId.toLowerCase().includes(search) ||
      loan.status.toLowerCase().includes(search)
    );
  }

  getLoanStatus(loan: Loan): string {
    if (loan.status === 'Returned') return 'Returned';

    const today = new Date().toISOString().split('T')[0];

    if (loan.dueDate < today) return 'Overdue';

    return 'Active';
  }

  onCopySelected() {
    const selected = this.availableCopies.find(
      copy => copy.copyId === this.newLoan.copyId
    );

    if (selected) {
      this.newLoan.bookTitle = selected.bookTitle;
    }
  }

  addLoan() {
    if (!this.validateLoan()) return;

    const loan: Loan = {
      id: Date.now(),
      memberName: this.newLoan.memberName,
      copyId: this.newLoan.copyId,
      bookTitle: this.newLoan.bookTitle,
      borrowDate: this.newLoan.borrowDate,
      dueDate: this.newLoan.dueDate,
      status: 'Active'
    };

    this.loans.unshift(loan);

    this.availableCopies = this.availableCopies.filter(
      copy => copy.copyId !== loan.copyId
    );

    this.resetForm();
  }

  editLoan(loan: Loan) {
    if (loan.status === 'Returned') {
      alert('Returned loans cannot be edited.');
      return;
    }

    this.isEditing = true;
    this.editingLoanId = loan.id;

    this.newLoan = {
      memberName: loan.memberName,
      copyId: loan.copyId,
      bookTitle: loan.bookTitle,
      borrowDate: loan.borrowDate,
      dueDate: loan.dueDate
    };

    this.showForm = true;
  }

  updateLoan() {
    if (!this.validateLoan() || this.editingLoanId === null) return;

    this.loans = this.loans.map(loan =>
      loan.id === this.editingLoanId
        ? {
            ...loan,
            memberName: this.newLoan.memberName,
            copyId: this.newLoan.copyId,
            bookTitle: this.newLoan.bookTitle,
            borrowDate: this.newLoan.borrowDate,
            dueDate: this.newLoan.dueDate
          }
        : loan
    );

    this.resetForm();
  }

  returnLoan(loan: Loan) {
    if (loan.status === 'Returned') return;

    loan.status = 'Returned';

    this.availableCopies.push({
      copyId: loan.copyId,
      bookTitle: loan.bookTitle
    });
  }

  validateLoan(): boolean {
    if (
      !this.newLoan.memberName ||
      !this.newLoan.copyId ||
      !this.newLoan.borrowDate ||
      !this.newLoan.dueDate
    ) {
      alert('Please fill in all fields.');
      return false;
    }

    if (this.newLoan.dueDate < this.newLoan.borrowDate) {
      alert('Due date cannot be earlier than borrow date.');
      return false;
    }

    return true;
  }

  resetForm() {
    this.newLoan = {
      memberName: '',
      copyId: '',
      bookTitle: '',
      borrowDate: '',
      dueDate: ''
    };

    this.isEditing = false;
    this.editingLoanId = null;
    this.showForm = false;
  }

  deleteLoan(id: number) {
    const loan = this.loans.find(item => item.id === id);

    if (loan && loan.status === 'Active') {
      this.availableCopies.push({
        copyId: loan.copyId,
        bookTitle: loan.bookTitle
      });
    }

    this.loans = this.loans.filter(item => item.id !== id);
  }
}
