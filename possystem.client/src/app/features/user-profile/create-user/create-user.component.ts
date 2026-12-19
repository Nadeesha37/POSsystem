import { Component, OnDestroy, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { RolesService } from '../../roles-permissions/services/roles.service';
import { LocationsService } from '../../locations/services/locations.service';
import { Role } from '../../roles-permissions/models/role.model';
import { Branch } from '../../locations/models/location.model';
import { UserProfileService } from '../services/user-profile.service';

const PHONE = /^\+?[0-9 ]{9,15}$/;
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const LABELS: Record<string, string> = {
  firstName: 'First name',
  lastName: 'Last name',
  address1: 'Address 1',
  address4: 'City',
  phone1: 'Phone 1',
  email: 'Email',
  postalCode: 'Postal code',
  roleId: 'Role',
  username: 'Username',
  password: 'Temporary password'
};

const PATTERN_MESSAGES: Record<string, string> = {
  phone1: 'Enter a valid phone number',
  phone2: 'Enter a valid phone number',
  email: 'Enter a valid email address',
  postalCode: 'Enter a valid postal code',
  username: 'Use 4-30 letters, numbers, dots, dashes or underscores'
};

@Component({
  selector: 'app-create-user',
  templateUrl: './create-user.component.html',
  styleUrls: ['./create-user.component.css']
})
export class CreateUserComponent implements OnInit, OnDestroy {
  roles: Role[] = [];
  branches: Branch[] = [];          // Active branches vitharai

  form: FormGroup;
  attempted = false;                // Create click karata passe vitharak validation pennana
  saving = false;
  errorMessage = '';
  showPassword = false;

  photoUrl: string | null = null;
  photoError = '';

  message = '';
  private messageTimer?: ReturnType<typeof setTimeout>;
  private navigateTimer?: ReturnType<typeof setTimeout>;
  private selectedLocations = new Set<number>();

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private rolesService: RolesService,
    private locationsService: LocationsService,
    private userProfiles: UserProfileService
  ) {
    this.form = this.fb.group({
      firstName: ['', [Validators.required, Validators.maxLength(40)]],
      lastName: ['', [Validators.required, Validators.maxLength(40)]],
      address1: ['', [Validators.required, Validators.maxLength(60)]],
      address2: ['', Validators.maxLength(60)],
      address3: ['', Validators.maxLength(60)],
      address4: ['', [Validators.required, Validators.maxLength(40)]],
      phone1: ['', [Validators.required, Validators.pattern(PHONE)]],
      phone2: ['', Validators.pattern(PHONE)],
      email: ['', [Validators.required, Validators.pattern(EMAIL)]],
      postalCode: ['', [Validators.required, Validators.pattern(/^[0-9A-Za-z -]{3,10}$/)]],
      designation: ['', Validators.maxLength(40)],
      employeeId: ['', Validators.maxLength(20)],
      roleId: [null, Validators.required],
      username: ['', [Validators.required, Validators.pattern(/^[a-zA-Z0-9._-]{4,30}$/)]],
      password: ['', [Validators.required, Validators.minLength(8)]],
      requireNewPassword: [true],
      emailDetails: [false],
      isActive: [true]
    });
  }

  ngOnInit(): void {
    this.rolesService.getRoles().subscribe(roles => (this.roles = roles));
    this.locationsService
      .getBranches()
      .subscribe(branches => (this.branches = branches.filter(b => b.status === 'Active')));
  }

  ngOnDestroy(): void {
    clearTimeout(this.messageTimer);
    clearTimeout(this.navigateTimer);
  }

  // ---------- Summary (right side) ----------

  get selectedRole(): Role | undefined {
    return this.roles.find(r => r.id === this.form.value.roleId);
  }

  get selectedLocationNames(): string {
    const names = this.branches.filter(b => this.selectedLocations.has(b.id)).map(b => b.name);
    return names.length > 0 ? names.join(', ') : 'Not selected';
  }

  get fullName(): string {
    const { firstName, lastName } = this.form.value;
    return `${firstName || ''} ${lastName || ''}`.trim();
  }

  get initials(): string {
    const { firstName, lastName } = this.form.value;
    const letters = `${(firstName || '').trim().charAt(0)}${(lastName || '').trim().charAt(0)}`;
    return letters ? letters.toUpperCase() : 'NU';
  }

  // ---------- Locations ----------

  isLocationSelected(id: number): boolean {
    return this.selectedLocations.has(id);
  }

  toggleLocation(id: number): void {
    this.selectedLocations.has(id) ? this.selectedLocations.delete(id) : this.selectedLocations.add(id);
    this.form.markAsDirty();
  }

  get showLocationError(): boolean {
    return this.attempted && this.selectedLocations.size === 0;
  }

  // ---------- Form helpers ----------

  showError(field: string): boolean {
    const control = this.form.get(field);
    return !!control && control.invalid && this.attempted;
  }

  errorText(field: string): string {
    const errors = this.form.get(field)?.errors;
    if (!errors) return '';
    if (errors['required']) return `${LABELS[field] ?? 'This field'} is required`;
    if (errors['minlength']) return 'Use at least 8 characters';
    if (errors['maxlength']) return 'This value is too long';
    if (errors['pattern']) return PATTERN_MESSAGES[field] ?? 'Invalid value';
    return 'Invalid value';
  }

  // ---------- Photo ----------

  onPhotoSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];
    this.photoError = '';
    if (!file) return;

    if (!['image/jpeg', 'image/png'].includes(file.type)) {
      this.photoError = 'Photo must be a JPG or PNG';
    } else if (file.size > 2 * 1024 * 1024) {
      this.photoError = 'Photo must be 2 MB or smaller';
    } else {
      const reader = new FileReader();
      reader.onload = () => {
        this.photoUrl = reader.result as string;
        this.form.markAsDirty();
      };
      reader.readAsDataURL(file);
    }
    input.value = '';   // same file eka aye select karanna puluwan wenna
  }

  removePhoto(): void {
    this.photoUrl = null;
    this.photoError = '';
  }

  // ---------- Password ----------

  generatePassword(): void {
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnpqrstuvwxyz23456789!@#$';
    const bytes = new Uint32Array(12);
    window.crypto.getRandomValues(bytes);
    const password = Array.from(bytes, b => chars[b % chars.length]).join('');
    this.form.patchValue({ password });
    this.form.get('password')?.markAsDirty();
    this.showPassword = true;    // generate karapu eka user ta penna ona
  }

  // ---------- Submit / Cancel ----------

  onSubmit(): void {
    if (this.saving) return;

    this.attempted = true;
    this.errorMessage = '';
    if (this.form.invalid || this.selectedLocations.size === 0) return;

    const v = this.form.getRawValue();
    const text = (value: string) => (value ?? '').trim();

    this.saving = true;
    this.userProfiles
      .createUser({
        firstName: text(v.firstName),
        lastName: text(v.lastName),
        address1: text(v.address1),
        address2: text(v.address2),
        address3: text(v.address3),
        address4: text(v.address4),
        phone1: text(v.phone1),
        phone2: text(v.phone2),
        email: text(v.email),
        postalCode: text(v.postalCode),
        designation: text(v.designation),
        employeeId: text(v.employeeId),
        roleId: v.roleId,
        locationIds: [...this.selectedLocations],
        username: text(v.username),
        password: v.password,
        requireNewPassword: v.requireNewPassword,
        emailDetails: v.emailDetails,
        isActive: v.isActive,
        photoUrl: this.photoUrl
      })
      .subscribe({
        next: user => {
          this.form.markAsPristine();
          this.showMessage(`User ${user.firstName} ${user.lastName} created`);
          this.navigateTimer = setTimeout(() => this.router.navigate(['/dashboard']), 1200);
        },
        error: (e: Error) => {
          this.saving = false;
          this.errorMessage = e.message;
        }
      });
  }

  cancel(): void {
    if (this.form.dirty && !confirm('You have unsaved changes. Discard them?')) return;
    this.router.navigate(['/dashboard']);
  }

  private showMessage(text: string): void {
    this.message = text;
    clearTimeout(this.messageTimer);
    this.messageTimer = setTimeout(() => (this.message = ''), 3500);
  }
}
