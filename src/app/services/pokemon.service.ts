import { Injectable } from "@angular/core";
import { LoggingService } from "./logging.service";

export interface Pokemon {
    id: number;
    name: string;
}

@Injectable()
export class PokemonService {
    pokemons: Pokemon[] = [];

constructor(private loggingService: LoggingService){

}

    addpokemon(pokemonName: string){
        this.loggingService.log('Ajout du pokémon: ' + pokemonName);
        this.pokemons.push({
            id: this.pokemons.length,
            name: pokemonName
        });

    }

    deletePokemon(index:number){
        this.pokemons.splice(index,1);
    }
}