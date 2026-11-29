
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface Member {
  id: number;
  name: string;
  email: string;
  phone: string;
  membershipId: string;
}

@Component({
  selector: 'app-members',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './members.html',
  styleUrl: './members.css'
})
export class Members {

  showForm = false;
  searchText = '';

  isEditing = false;
  editingMemberId: number | null = null;

  newMember = {
    name: '',
    email: '',
    phone: '',
    membershipId: ''
  };

  members: Member[] = [
    { id: 1, name: 'Rahul Sharma', email: 'rahul@gmail.com', phone: '9876543210', membershipId: 'LIB001' },
    { id: 2, name: 'Ananya Rao', email: 'ananya@gmail.com', phone: '9876543211', membershipId: 'LIB002' },
    { id: 3, name: 'Arjun Nair', email: 'arjun@gmail.com', phone: '9876543212', membershipId: 'LIB003' },
    { id: 4, name: 'Priya Shetty', email: 'priya@gmail.com', phone: '9876543213', membershipId: 'LIB004' }
  ];

  get filteredMembers(): Member[] {
    const search = this.searchText.toLowerCase().trim();

    return this.members.filter(member =>
      member.name.toLowerCase().includes(search) ||
      member.email.toLowerCase().includes(search) ||
      member.phone.includes(search) ||
      member.membershipId.toLowerCase().includes(search)
    );
  }

  addMember() {
    if (!this.validateMember()) return;

    const member: Member = {
      id: Date.now(),
      name: this.newMember.name.trim(),
      email: this.newMember.email.trim(),
      phone: this.newMember.phone.trim(),
      membershipId: this.newMember.membershipId.trim()
    };

    this.members.unshift(member);
    this.resetForm();
  }

  editMember(member: Member) {
    this.isEditing = true;
    this.editingMemberId = member.id;

    this.newMember = {
      name: member.name,
      email: member.email,
      phone: member.phone,
      membershipId: member.membershipId
    };

    this.showForm = true;
  }

  updateMember() {
    if (!this.validateMember() || this.editingMemberId === null) return;

    this.members = this.members.map(member =>
      member.id === this.editingMemberId
        ? {
            ...member,
            name: this.newMember.name.trim(),
            email: this.newMember.email.trim(),
            phone: this.newMember.phone.trim(),
            membershipId: this.newMember.membershipId.trim()
          }
        : member
    );

    this.resetForm();
  }

  validateMember(): boolean {
    if (
      !this.newMember.name.trim() ||
      !this.newMember.email.trim() ||
      !this.newMember.phone.trim() ||
      !this.newMember.membershipId.trim()
    ) {
      alert('Please fill in all fields.');
      return false;
    }

    return true;
  }

  resetForm() {
    this.newMember = {
      name: '',
      email: '',
      phone: '',
      membershipId: ''
    };

    this.isEditing = false;
    this.editingMemberId = null;
    this.showForm = false;
  }

  deleteMember(id: number) {
    this.members = this.members.filter(member => member.id !== id);
  }
}
