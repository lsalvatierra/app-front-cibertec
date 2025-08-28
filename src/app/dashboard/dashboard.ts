import { Component } from '@angular/core';
import { ActivatedRoute, Router, RouterOutlet } from '@angular/router';
import { MaterialModule } from '../angular-material/material/material-module';

@Component({
  selector: 'app-dashboard',
  imports: [RouterOutlet, MaterialModule],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class Dashboard {

  constructor(private router: Router,
    private route: ActivatedRoute){

    }
  
  goCategory(){
    this.router.navigate(["category"], {relativeTo: this.route})
  }

  goDashboard(){
    this.router.navigateByUrl("/dashboard")
  }

}
