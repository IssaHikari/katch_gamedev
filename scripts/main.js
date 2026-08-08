import { World } from './world.js';
import { Hero } from './Hero.js';
import { Input } from './input.js';
export const TILE_SIZE = 32;
export const COLS = 15;
export const ROWS = 20;

const GAME_WIDTH = COLS * TILE_SIZE;
const GAME_HEIGHT = ROWS * TILE_SIZE;


window.addEventListener('load' , () => {
    const canvas = document.getElementById('canvas1');
    const ctx = canvas.getContext('2d');
    canvas.width = GAME_WIDTH;
    canvas.height = GAME_HEIGHT;

    class Game {
        constructor () {
            this.world = new World();

            this.hero = new Hero(
                {
                    game: this ,
                    position: {x: 5 , y: 5}
                }
            );
            this.input = new Input();
        }
        render(ctx) {
            this.hero.update();
            this.world.drawGrid(ctx);
            this.hero.draw(ctx);
        }
    }

    const game = new Game();

    function animate(){
        requestAnimationFrame(animate);
        ctx.clearRect(0 , 0 , GAME_WIDTH , GAME_HEIGHT);
        game.render(ctx);
    }
    requestAnimationFrame(animate);
});