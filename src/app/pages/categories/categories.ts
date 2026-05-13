import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatRippleModule } from '@angular/material/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-categories',
  standalone: true,
  imports: [CommonModule, MatCardModule, MatIconModule, MatRippleModule, RouterLink],
  templateUrl: './categories.html',
  styleUrl: './categories.css',
})
export class Categories {
  allCategories = [
    { name: 'Fiction', icon: 'auto_stories', color: '#3f51b5', description: 'Explore imaginative worlds and compelling stories.' },
    { name: 'Science', icon: 'science', color: '#009688', description: 'Discover the wonders of the universe and technology.' },
    { name: 'History', icon: 'history_edu', color: '#795548', description: 'Journey through time and learn from the past.' },
    { name: 'Programming', icon: 'code', color: '#607d8b', description: 'Master coding, algorithms, and software development.' },
    { name: 'Romance', icon: 'favorite', color: '#e91e63', description: 'Heartwarming stories of love and relationships.' },
    { name: 'Mystery', icon: 'search', color: '#9c27b0', description: 'Thrilling whodunits and suspenseful plots.' },
    { name: 'Biography', icon: 'person', color: '#ff9800', description: 'Inspiring life stories of remarkable people.' },
    { name: 'Fantasy', icon: 'auto_awesome', color: '#673ab7', description: 'Magic, mythical creatures, and epic adventures.' },
  ];
}
