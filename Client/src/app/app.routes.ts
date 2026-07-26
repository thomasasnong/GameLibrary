import { Routes } from '@angular/router';

import { Dashboard } from './dashboard/dashboard';
import { GameLibrary } from './game-library/game-library';
import { GameDetails } from './game-details/game-details';
import { GameForm } from './game-form/game-form';
import { Statistics } from './statistics/statistics';

export const routes: Routes = [
    {path: "", redirectTo: "dashboard", pathMatch: "full"},
    {path: "dashboard", component: Dashboard},
    {path: "games", component: GameLibrary},
    {path: "games/new", component: GameForm},
    {path: "games/:id/edit", component: GameForm},
    {path: "games/:id", component: GameDetails},
    {path: "statistics", component: Statistics},
    {path: "**", redirectTo: "dashboard"}
];
