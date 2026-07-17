import { CommonModule } from "@angular/common";
import { Component, Input, Output, output, EventEmitter, NgModule, OnInit, OnChanges, SimpleChanges, OnDestroy } from "@angular/core";
import { PokemonList } from "./pokemon-list/pokemon-list";
import { HighlightBackgroundColor } from "../directives/highlight-background-color";
import { LoggingService } from "../services/logging.service";
import { Pokemon, PokemonService } from "../services/pokemon.service";

@Component({
    selector: 'app-pokemon-item',
    imports: [CommonModule, HighlightBackgroundColor],
    templateUrl: './pokemon-item.component.html',
    styleUrl: './pokemon-item.component.scss',
    providers: [LoggingService]

})
export class PokemonItemComponent {
    @Input() pokemon?: Pokemon; 
    
    private _level?: number | undefined;
    public get level(): number | undefined {
        return this._level;
    }

    @Input()
    public set level(value: number | undefined) {
        this._level = value;
    }
    sex = Math.random()> 0.5 ? 'male' : 'female';

    constructor(private loggingService: LoggingService, private pokemonService: PokemonService){
        this.loggingService.log('pokemon item constructor');
    }

    // ngOnDestroy(): void {
    //     throw new Error("Method not implemented.");
    // }
    
    // ngOnChanges(changes: SimpleChanges): void {
    //     console.log(changes);
    // }


    //on doit envoyer à notre pokemon-list qu'il faut supp quelque chose de la liste 
    onDeletePokemon(){
        if(!this.pokemon)return;
        this.pokemonService.deletePokemon(this.pokemon.id - 1);
    }

    // ngOnInit(): void {
    //     throw new Error("Method not implemented.");
    // }

    // ngOnInit(): void {
    //     console.log('onInit');
    // }

    // ngDoCheck(){
    //     console.log('check');
    // }

    // OnDestroy(){
    //     console.log('destroy');
    // }
}
