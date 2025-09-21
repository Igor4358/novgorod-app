import { Component } from '@angular/core';

interface Landmark {
  name: string;
  description: string;
  year: number;
  isFavorite: boolean;
}

@Component({
  selector: 'app-city-info',
  templateUrl: './city-info.component.html',
  styleUrls: ['./city-info.component.css']
})
export class CityInfoComponent {
  cityName: string = 'Великий Новгород';
  foundationYear: number = 859;
  population: number = 222594;
  currentDate: Date = new Date();

  searchText: string = '';

  landmarks: Landmark[] = [
    {
      name: 'Новгородский Кремль',
      description: 'Древнейший кремль России, основанный в 1044 году',
      year: 1044,
      isFavorite: true
    },
    {
      name: 'Ярославово Дворище',
      description: 'Исторический архитектурный комплекс на берегу Волхова',
      year: 11,
      isFavorite: false
    },
    {
      name: 'Софийский Собор',
      description: 'Один из древнейших храмов Руси, построенный в 1045-1050 годах',
      year: 1050,
      isFavorite: true
    },
    {
      name: 'Музей деревянного зодчества Витославлицы',
      description: 'Музей под открытым небом с памятниками деревянной архитектуры',
      year: 1964,
      isFavorite: false
    }
  ];

  toggleFavorite(landmark: Landmark): void {
    landmark.isFavorite = !landmark.isFavorite;
  }

  get filteredLandmarks(): Landmark[] {
    if (!this.searchText) {
      return this.landmarks;
    }
    return this.landmarks.filter(landmark =>
      landmark.name.toLowerCase().includes(this.searchText.toLowerCase()) ||
      landmark.description.toLowerCase().includes(this.searchText.toLowerCase())
    );
  }

  get cityInfo(): string {
    return `Город: ${this.cityName}, Основан: ${this.foundationYear}, Население: ${this.population}`;
  }
}
