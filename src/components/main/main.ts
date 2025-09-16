import { Component } from '@angular/core';

@Component({
  selector: 'app-main',
  imports: [],
  templateUrl: './main.html',
  styleUrl: './main.css',
})
export class Main {
  planets = [
    { name: 'Mercury', img: '/mercury.png' },
    { name: 'Venus', img: '/venus.webp' },
    { name: 'Earth', img: '/earth.webp' },
    { name: 'Mars', img: '/mars.webp' },
    { name: 'Jupiter', img: '/jupiter.webp' },
    { name: 'Saturn', img: '/saturn.jpg' },
    { name: 'Uranus', img: '/uranus.jpg' },
    { name: 'Neptune', img: '/neptune.webp' },
  ];

  selectedPlanet: string | null = null;

  selectPlanet(planet: string) {
    this.selectedPlanet = planet;
  }
}

