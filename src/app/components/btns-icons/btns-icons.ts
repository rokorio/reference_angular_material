import { Component, ChangeDetectionStrategy, signal } from '@angular/core';
import {
  FormControl,
  FormBuilder,
  FormsModule,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { MatButton, MatIconButton, MatFabButton, MatMiniFabButton } from '@angular/material/button';
import { MatDivider } from '@angular/material/divider';
import { MatIcon } from '@angular/material/icon';
import {
  MatError,
  MatFormField,
  MatHint,
  MatInput,
  MatLabel,
  MatSuffix,
} from '@angular/material/input';
import { MatOption, MatSelect } from '@angular/material/select';
import { takeUntilDestroyed, toSignal } from '@angular/core/rxjs-interop';
import { inject } from '@angular/core';
import { map } from 'rxjs/operators';
import { FloatLabelType, MatFormFieldModule } from '@angular/material/form-field';
import { MatRadioButton } from '@angular/material/radio';
import { merge } from 'rxjs';

@Component({
  selector: 'app-btns-icons',
  imports: [
    MatButton,
    MatRadioButton,
    MatError,
    MatHint,
    MatSuffix,
    FormsModule,
    ReactiveFormsModule,
    MatDivider,
    MatLabel,
    MatOption,
    MatSelect,
    MatInput,
    MatFormField,
    MatIcon,
    MatIconButton,
    MatFabButton,
    MatMiniFabButton,
  ],
  templateUrl: './btns-icons.html',
  styleUrl: './btns-icons.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BtnsIcons {
  protected readonly value = signal('');
  readonly hideRequiredControl = new FormControl(false);
  readonly floatLabelControl = new FormControl('auto' as FloatLabelType);
  readonly options = inject(FormBuilder).group({
    hideRequired: this.hideRequiredControl,
    floatLabel: this.floatLabelControl,
  });
  protected readonly hideRequired = toSignal(this.hideRequiredControl.valueChanges);
  protected readonly floatLabel = toSignal(
    this.floatLabelControl.valueChanges.pipe(map((v) => v || 'auto')),
    { initialValue: 'auto' }
  );
  protected onInput(event: Event) {
    this.value.set((event.target as HTMLInputElement).value);
  }
  readonly email = new FormControl('', [Validators.required, Validators.email]);

  errorMessage = signal('');

  constructor() {
    merge(this.email.statusChanges, this.email.valueChanges)
      .pipe(takeUntilDestroyed())
      .subscribe(() => this.updateErrorMessage());
  }

  updateErrorMessage() {
    if (this.email.hasError('required')) {
      this.errorMessage.set('You must enter a value');
    } else if (this.email.hasError('email')) {
      this.errorMessage.set('Not a valid email');
    } else {
      this.errorMessage.set('');
    }
  }
  hide = signal(true);
  clickEvent(event: MouseEvent) {
    this.hide.set(!this.hide());
    event.stopPropagation();
  }
}
