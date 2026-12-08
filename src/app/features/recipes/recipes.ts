import { Component } from '@angular/core';


export interface IRecipe
{
  id: number;
  name: string;
  tags: string[];
  picture: string;
}

@Component({
  imports: [],
  selector: 'app-recipes',
  styleUrl: './recipes.css',
  templateUrl: './recipes.html',
})
export class Recipes {
  recipes: IRecipe[] = [
    {
      id: 1,
      name: 'Lorem Ipsum',
      tags: ['Lorem Ipsum', 'Lorem Ipsum', 'Lorem Ipsum', 'Lorem Ipsum'],
      picture:
        'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSDpgoc77RtVS7rlvodNq3QzWvfe3x50Q1b26ufPFDNhTe3w0aVurNCT60&s=10',
    },

    {
      id: 2,
      name: 'Lorem Ipsum',
      tags: ['Lorem Ipsum', 'Lorem Ipsum', 'Lorem Ipsum', 'Lorem Ipsum'],
      picture:
        'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSDpgoc77RtVS7rlvodNq3QzWvfe3x50Q1b26ufPFDNhTe3w0aVurNCT60&s=10',
    },

    {
      id: 3,
      name: 'Lorem Ipsum',
      tags: ['Lorem Ipsum', 'Lorem Ipsum', 'Lorem Ipsum', 'Lorem Ipsum'],
      picture:
        'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSDpgoc77RtVS7rlvodNq3QzWvfe3x50Q1b26ufPFDNhTe3w0aVurNCT60&s=10',
    },

    {
      id: 4,
      name: 'Lorem Ipsum',
      tags: ['Lorem Ipsum', 'Lorem Ipsum', 'Lorem Ipsum', 'Lorem Ipsum'],
      picture:
        'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSDpgoc77RtVS7rlvodNq3QzWvfe3x50Q1b26ufPFDNhTe3w0aVurNCT60&s=10',
    },
  ];
}
