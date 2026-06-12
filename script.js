const clicker_button = document.createElement('button');
const click_label = document.createElement('label');
const upgrade_button = document.createElement('button');
const upgradeCost_label = document.createElement('label');
const passiveClicker_button = document.createElement('button');

let click_score = 0;
let upgrade_cost = 10;
let click_power = 1;
let passive_power = 1;
let interval = 3;
let passive_upgrade = 100;

function update() {
    click_label.textContent = click_score.toFixed(1);
    upgradeCost_label.textContent = upgrade_cost.toFixed(1);
};


clicker_button.textContent = "Click";
click_label.textContent = click_score;
upgrade_button.textContent = "Upgrade";
upgradeCost_label.textContent = upgrade_cost;
passiveClicker_button.textContent = 'Passive Clicker';

clicker_button.addEventListener('click', () => {
    click_label.textContent = (click_score += click_power).toFixed(1);
});

upgrade_button.addEventListener('click', () => {
    if(click_score < upgrade_cost){
        alert("upgrade:"+upgrade_cost +"clicku:"+ click_score);
    }
    else{
        click_power = (click_power + 1);
        click_score -= upgrade_cost;
        (upgrade_cost *= 1.6).toFixed(1)
        update();
    }
});



const clicker_game = document.getElementById('clicker');
clicker_game.appendChild(clicker_button);
clicker_game.appendChild(click_label);
clicker_game.appendChild(upgrade_button);
clicker_game.appendChild(upgradeCost_label);
clicker_game.appendChild(passiveClicker_button);

