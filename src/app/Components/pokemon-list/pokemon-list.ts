import { AfterViewInit, Component, ElementRef, signal, ViewChild } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { PokemonItemComponent } from '../pokemon-item.component';
import { CommonModule } from '@angular/common';
import { NgbToastModule } from '@ng-bootstrap/ng-bootstrap';
import { LoggingService } from '../../services/logging.service';
import { PokemonService } from '../../services/pokemon.service';

@Component({
  standalone: true,
  selector: 'app-pokemon-list', 
  imports: [FormsModule, PokemonItemComponent, CommonModule, NgbToastModule],
  templateUrl: './pokemon-list.html', // on peut y mettre direct un composant si c'est court 
  styleUrls: ['./pokemon-list.scss'], // on peut mettre plusieurs fichiers de styles
  providers: [LoggingService, PokemonService],
})

export class PokemonList implements AfterViewInit {
  currentPokemonName='';
  pokemonAdded = false;
  get pokemons() { return this.pokemonService.pokemons; }
  deletedPokemonName?: string;
  pokemonLevel: number = 10;
  @ViewChild('currentPokemonNameInput') currentPokemonNameInput?: ElementRef;
  
  onAddButtonClick(){
    this.pokemonAdded = true;
    this.pokemonService.addpokemon(this.currentPokemonName);
  }

  // onDeletePokemon(name:string, index: number ){
  //   console.log(name)
  //   this.pokemons.splice(index, 1);
  //   this.deletedPokemonName = name;
  // }

  constructor(private loggingService : LoggingService, private pokemonService: PokemonService){
    this.loggingService.log('pokemon list constructor')
  }

  ngAfterViewInit(): void {
    this.loggingService.log('pokemon list after view constructor');

  }

}
