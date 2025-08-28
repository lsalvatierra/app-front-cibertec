import { Component } from '@angular/core';
import { Category } from '../../../model/Category';
import { Categoryservice } from '../categoryservice';
import { MaterialModule } from '../../../angular-material/material/material-module';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-category-list',
  imports: [MaterialModule],
  templateUrl: './category-list.html',
  styleUrl: './category-list.css'
})
export class CategoryList {
  categoryList: Category[] = []
  displayedColumns: string[] = ['id', 'nombre', 'descripcion']
  errorMessage: string | null = null

  constructor(private categoryService: Categoryservice, 
    private route: ActivatedRoute,
    private router: Router){    
  }

  ngOnInit(){
    this.categoryService.getCategories().subscribe({
      next: (res) => this.categoryList = res,
      error: (err) => this.errorMessage = err.message || 'Error desconocido'
    })
  }

  goNewCategory(){
    this.router.navigate(["nuevo"], {relativeTo: this.route})
  }

  goDetailCategory(id: string){
    this.router.navigate([id], {relativeTo: this.route})
  }


}
