
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface Reservation {
  id: number;
  memberName: string;
  bookTitle: string;
  reservationDate: string;
  status: 'Pending' | 'Fulfilled' | 'Cancelled';
}

@Component({
  selector: 'app-reservations',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './reservations.html',
  styleUrl: './reservations.css'
})
export class Reservations {

  showForm = false;
  searchText = '';

  isEditing = false;
  editingReservationId: number | null = null;

  members = [
    'Rahul Sharma',
    'Ananya Rao',
    'Arjun Nair',
    'Priya Shetty'
  ];

  newReservation = {
    memberName: '',
    bookTitle: '',
    reservationDate: ''
  };

  reservations: Reservation[] = [
    {
      id: 1,
      memberName: 'Rahul Sharma',
      bookTitle: 'Atomic Habits',
      reservationDate: '2026-11-25',
      status: 'Pending'
    },
    {
      id: 2,
      memberName: 'Priya Shetty',
      bookTitle: 'Clean Code',
      reservationDate: '2026-11-24',
      status: 'Fulfilled'
    },
    {
      id: 3,
      memberName: 'Arjun Nair',
      bookTitle: 'The Alchemist',
      reservationDate: '2026-11-22',
      status: 'Cancelled'
    }
  ];

  get filteredReservations(): Reservation[] {
    const search = this.searchText.toLowerCase().trim();

    return this.reservations.filter(reservation =>
      reservation.memberName.toLowerCase().includes(search) ||
      reservation.bookTitle.toLowerCase().includes(search) ||
      reservation.status.toLowerCase().includes(search)
    );
  }

  addReservation() {
    if (!this.validateReservation()) return;

    const reservation: Reservation = {
      id: Date.now(),
      memberName: this.newReservation.memberName,
      bookTitle: this.newReservation.bookTitle.trim(),
      reservationDate: this.newReservation.reservationDate,
      status: 'Pending'
    };

    this.reservations.unshift(reservation);
    this.resetForm();
  }

  editReservation(reservation: Reservation) {
    if (reservation.status !== 'Pending') {
      alert('Only pending reservations can be edited.');
      return;
    }

    this.isEditing = true;
    this.editingReservationId = reservation.id;

    this.newReservation = {
      memberName: reservation.memberName,
      bookTitle: reservation.bookTitle,
      reservationDate: reservation.reservationDate
    };

    this.showForm = true;
  }

  updateReservation() {
    if (!this.validateReservation() || this.editingReservationId === null) return;

    this.reservations = this.reservations.map(reservation =>
      reservation.id === this.editingReservationId
        ? {
            ...reservation,
            memberName: this.newReservation.memberName,
            bookTitle: this.newReservation.bookTitle.trim(),
            reservationDate: this.newReservation.reservationDate
          }
        : reservation
    );

    this.resetForm();
  }

  fulfillReservation(reservation: Reservation) {
    if (reservation.status !== 'Pending') return;
    reservation.status = 'Fulfilled';
  }

  cancelReservation(reservation: Reservation) {
    if (reservation.status !== 'Pending') return;
    reservation.status = 'Cancelled';
  }

  validateReservation(): boolean {
    if (
      !this.newReservation.memberName ||
      !this.newReservation.bookTitle.trim() ||
      !this.newReservation.reservationDate
    ) {
      alert('Please fill in all fields.');
      return false;
    }

    return true;
  }

  resetForm() {
    this.newReservation = {
      memberName: '',
      bookTitle: '',
      reservationDate: ''
    };

    this.isEditing = false;
    this.editingReservationId = null;
    this.showForm = false;
  }

  deleteReservation(id: number) {
    this.reservations = this.reservations.filter(
      reservation => reservation.id !== id
    );
  }
}
