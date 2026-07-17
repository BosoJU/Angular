import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterOutlet } from '@angular/router';
import { PokemonItemComponent } from './Components/pokemon-item.component';
import { PokemonList } from './Components/pokemon-list/pokemon-list';
import { LoggingService } from './services/logging.service';


@Component({
  selector: 'app-root', //ce selecteur va dire à angular "c'est un composant", le app route va ensuite être remplacé par le composant App
  imports: [RouterOutlet, FormsModule, PokemonItemComponent, PokemonList],
  templateUrl: './app.html',
  styleUrl: './app.scss',
  providers: [LoggingService],
})
export class App {
  protected readonly title = signal('mon app');
}
