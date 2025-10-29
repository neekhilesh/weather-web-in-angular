import { Routes } from '@angular/router';
import { SamacharComponent } from './samachar/samachar';
import { Weather } from './weather/weather';

export const routes: Routes = [
  { path: '', component: Weather },
  { path: 'samachar', component: SamacharComponent }
];
