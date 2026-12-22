import { Component } from '@angular/core';
import { AboutMe } from '../../sections/about-me/about-me';
import { Hero } from '../../sections/hero/hero';

@Component({
  selector: 'app-home',
  imports: [Hero, AboutMe],
  templateUrl: './home.html',
})
export class Home { }
