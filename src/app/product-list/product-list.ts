import { Component, inject, signal, computed } from '@angular/core';
import { ProductService } from '../services/product-service';
import { ProductModels } from '../models/product-models';
import { Product } from '../product/product';
import { SearchServices } from '../services/search-services';

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [Product],
  templateUrl: './product-list.html',
  styleUrl: './product-list.css',
})
export class ProductList {

  private service = inject(ProductService);
  private searchService = inject(SearchServices);

  products = signal<ProductModels[]>([]);
  categories = signal<string[]>([]);

  selectedCategory = signal<string>('all');

  filteredProducts = computed(() => {

  const category = this.selectedCategory();
  const keyword = this.searchService.keyword().toLowerCase();

  let list = this.products();

  // filtre catégorie
  if (category !== 'all') {
    list = list.filter(p => p.category === category);
  }

  // filtre recherche (titre)
  if (keyword.trim() !== '') {
    list = list.filter(p =>
      p.title.toLowerCase().includes(keyword)
    );
  }

  return list;
});

  ngOnInit() {
    this.service.getAll().subscribe(rep => {
      this.products.set(rep);

      // extraire les catégories uniques
      const cats = [...new Set(rep.map(p => p.category))];
      this.categories.set(cats);
    });
  }

  onCategoryChange(event: Event) {
    const value = (event.target as HTMLSelectElement).value;
    this.selectedCategory.set(value);
  }
}