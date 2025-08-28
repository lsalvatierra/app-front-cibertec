import { Routes } from '@angular/router';
import { Dashboard } from './dashboard/dashboard';
import { CategoryList } from './dashboard/category/category-list/category-list';
import { CategoryDetails } from './dashboard/category/category-details/category-details';
import { PageNotFound } from './page-not-found/page-not-found';

export const routes: Routes = [
    {path: "dashboard", component: Dashboard,
        children: [
            {path: "category", component: CategoryList},
            {path: "category/:id", component: CategoryDetails}
        ]
    },
    {path: "", redirectTo: "dashboard", pathMatch: "full"},
    {path: "**", component: PageNotFound}
];
