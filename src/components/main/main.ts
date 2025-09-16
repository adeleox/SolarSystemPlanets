import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-main',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './main.html',
  styleUrls: ['./main.css'],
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

  searchTerm: string = '';
  selectedPlanet: string | null = null;

  selectPlanet(planet: string) {
    this.selectedPlanet = planet;
  }

  get filteredPlanets() {
    if (!this.searchTerm) return this.planets;
    return this.planets.filter((p) => p.name.toLowerCase().includes(this.searchTerm.toLowerCase()));
  }
}
