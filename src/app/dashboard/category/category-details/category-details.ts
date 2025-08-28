import { Component } from '@angular/core';
import { FormControl, FormGroup, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MaterialModule } from '../../../angular-material/material/material-module';
import { Categoryservice } from '../categoryservice';
import { ActivatedRoute } from '@angular/router';
import { Category } from '../../../model/Category';

enum FormType{
  Crear = 0,
  Actualizar = 1
}

@Component({
  selector: 'app-category-details',
  imports: [FormsModule, MaterialModule, ReactiveFormsModule],
  templateUrl: './category-details.html',
  styleUrl: './category-details.css'
})
export class CategoryDetails {
  categoryId: string | null = ''
  categoryForm!: FormGroup 
  titleForm!: string 
  formType!: FormType

  constructor(private categoryService: Categoryservice,
    private router: ActivatedRoute){

  }
  ngOnInit(): void{
    this.categoryId = this.router.snapshot.paramMap.get('id')
    this.categoryForm = this.createForm()
    if(this.categoryId !== 'nuevo'){
      this.titleForm = "Update Category"
      this.formType = FormType.Actualizar
      this.loadCategory(Number(this.categoryId))
    }else{
      this.titleForm = "New Category"
      this.formType = FormType.Crear
    }
  }

  createForm(): FormGroup{
    return new FormGroup({
      nombre: new FormControl(''), 
      descripcion: new FormControl('')
    })
  }

  loadCategory(id:number){
    this.categoryService.getCategoryById(id).subscribe((data) => {
      const {nombre, descripcion} = data
      this.categoryForm.setValue({nombre, descripcion})
    })
  }
  saveCategory(){
    if(this.formType == FormType.Crear){
      this.createCategory(this.categoryForm.value)
    }else{
      const categoryValue = {...this.categoryForm.value, id: this.categoryId}
      this.updateCategory(categoryValue)
    }
  }
  createCategory(category: Category){
    this.categoryService.createCategory(category).subscribe((data) => {
      console.log(data)
    })
  }
  updateCategory(category: Category){
    this.categoryService.updateCategory(category).subscribe((data) => {
      console.log(data)
    })
  }
}
