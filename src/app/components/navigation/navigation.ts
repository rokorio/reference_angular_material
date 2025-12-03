import { materialModuleSpecifier } from '@angular/cdk/schematics';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatButton } from '@angular/material/button';
import { MatCard, MatCardContent, MatCardTitle } from '@angular/material/card';
import { MatCheckboxModule } from '@angular/material/checkbox';
import {
  MatDrawer,
  MatDrawerContainer,
  MatDrawerContent,
  MatSidenav,
  MatSidenavContainer,
  MatSidenavContent,
} from '@angular/material/sidenav';

@Component({
  selector: 'app-navigation',
  imports: [
    MatSidenav,
    MatSidenavContainer,
    MatSidenavContent,
    MatDrawer,
    MatDrawerContainer,
    MatDrawerContent,
    FormsModule,
    MatButton,
    MatCheckboxModule,
    MatCard,
    MatCardTitle,
    MatCardContent
    
  ],
  templateUrl: './navigation.html',
  styleUrl: './navigation.css',
})
export class Navigation {
  events: string[] = [];
  opened: boolean = false;
  shouldRun = true;
}
