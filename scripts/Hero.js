import { GameObject } from './gameObject.js';
import { UP , DOWN , RIGHT , LEFT } from './input.js';
export class Hero extends GameObject {
    constructor ({game ,sprite ,position ,scale}) {
        super({game ,sprite ,position ,scale});
    }
    update() {
        if(this.game.input.lastkey === UP){
            console.log("moving to up");
            this.position.y--;
        }else if(this.game.input.lastkey === DOWN){
            console.log("moving down");
            this.position.y++;
        }else if(this.game.input.lastkey === LEFT){
            console.log("moving left");
            this.position.x--;
        }else if(this.game.input.lastkey === RIGHT){
            console.log("moving right");
            this.position.x++;
        }
    }
}