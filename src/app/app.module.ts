import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { FormsModule } from '@angular/forms';
import {
  Bell,
  BookOpen,
  House,
  Info,
  Library,
  LucideAngularModule,
  PanelLeftClose,
  PanelLeftOpen,
  Quote,
  Search,
  Settings,
  UserCircle
} from 'lucide-angular';
import { AboutComponent } from './about/about.component';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { HomeComponent } from './home/home.component';
import { LibraryComponent } from './library/library.component';
import { ReaderComponent } from './reader/reader.component';
import { SettingsComponent } from './settings/settings.component';
import { SidebarComponent } from './sidebar/sidebar.component';
import { TopbarComponent } from './topbar/topbar.component';
@NgModule({
  declarations: [
    AppComponent,
    HomeComponent,
    LibraryComponent,
    ReaderComponent,
    AboutComponent,
    SettingsComponent,
    SidebarComponent,
    TopbarComponent,
    
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule,
    LucideAngularModule.pick({
      PanelLeftClose,
      PanelLeftOpen,
      House,
      Library,
      BookOpen,
      Info,
      Settings,
      Quote,
      Search,
      Bell,
      UserCircle
    })
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
