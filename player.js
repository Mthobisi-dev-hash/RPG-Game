let player;

class Player {
  constructor(classType, health, mana, strength, agility, speed) {
    this.classType = classType;
    this.health = health;
    this.mana = mana;
    this.strength = strength;
    this.agility = agility;
    this.speed = speed;
  }
}

let PlayerMoves = {
  calcAttack: function () {
    // Who attacks first?
    let getPlayerSpeed = player.speed;
    let getEnemySpeed = enemy.speed;

    // Get player/enemy health elements
    let getPlayerHealth = document.querySelector(".health-player");
    let getEnemyHealth = document.querySelector(".health-enemy");

    // Player goes first
    if (getPlayerSpeed >= getEnemySpeed) {
      const playerAttackValues = this.playerAttack();
      let totalDamage = playerAttackValues[0] * playerAttackValues[1];
      enemy.health -= totalDamage;
      alert(
        "You Hit " +
          playerAttackValues[0] +
          " damage " +
          playerAttackValues[1] +
          " times."
      );

      if (enemy.health <= 0) {
        alert("You Win! Refresh browser to play again.");
        getPlayerHealth.innerHTML = "Health: " + player.health;
        getEnemyHealth.innerHTML = "Health: 0";
        return;
      } else {
        getEnemyHealth.innerHTML = "Health: " + enemy.health;
      }

      // Enemy counterattacks
      const enemyAttackValues = this.enemyAttack();
      totalDamage = enemyAttackValues[0] * enemyAttackValues[1];
      player.health -= totalDamage;
      alert(
        "Enemy Hit " +
          enemyAttackValues[0] +
          " damage " +
          enemyAttackValues[1] +
          " times."
      );

      if (player.health <= 0) {
        alert("You Lose! Refresh browser to play again.");
        getPlayerHealth.innerHTML = "Health: 0";
        getEnemyHealth.innerHTML = "Health: " + enemy.health;
        return;
      } else {
        getPlayerHealth.innerHTML = "Health: " + player.health;
      }
    } else {
      // Enemy goes first
      const enemyAttackValues = this.enemyAttack();
      let totalDamage = enemyAttackValues[0] * enemyAttackValues[1];
      player.health -= totalDamage;
      alert(
        "Enemy Hit " +
          enemyAttackValues[0] +
          " damage " +
          enemyAttackValues[1] +
          " times."
      );

      if (player.health <= 0) {
        alert("You Lose! Refresh browser to play again.");
        getEnemyHealth.innerHTML = "Health: " + enemy.health;
        getPlayerHealth.innerHTML = "Health: 0";
        return;
      } else {
        getPlayerHealth.innerHTML = "Health: " + player.health;
      }

      // Player counterattacks
      const playerAttackValues = this.playerAttack();
      totalDamage = playerAttackValues[0] * playerAttackValues[1];
      enemy.health -= totalDamage;
      alert(
        "You Hit " +
          playerAttackValues[0] +
          " damage " +
          playerAttackValues[1] +
          " times."
      );

      if (enemy.health <= 0) {
        alert("You Win! Refresh browser to play again.");
        getEnemyHealth.innerHTML = "Health: 0";
        getPlayerHealth.innerHTML = "Health: " + player.health;
        return;
      } else {
        getEnemyHealth.innerHTML = "Health: " + enemy.health;
      }
    }
  },

  // When player attacks!!
  playerAttack: function () {
    let calcBaseDamage;
    if (player.mana > 0) {
      calcBaseDamage = (player.strength * player.mana) / 1000;
    } else {
      calcBaseDamage = (player.strength * player.agility) / 1000;
    }
    let offsetDamage = Math.floor(Math.random() * Math.floor(10));
    let calcOuputDamage = calcBaseDamage + offsetDamage;
    // Number of hits
    let numberOfHits =
      Math.floor((Math.random() * Math.floor(player.agility / 10)) / 2) + 1;
    return [calcOuputDamage, numberOfHits];
  },

  // When enemy attacks!!
  enemyAttack: function () {
    let calcBaseDamage;
    if (enemy.mana > 0) {
      calcBaseDamage = (enemy.strength * enemy.mana) / 1000;
    } else {
      calcBaseDamage = (enemy.strength * enemy.agility) / 1000;
    }
    let offsetDamage = Math.floor(Math.random() * Math.floor(10));
    let calcOuputDamage = calcBaseDamage + offsetDamage;
    // Number of hits
    let numberOfHits =
      Math.floor((Math.random() * Math.floor(enemy.agility / 10)) / 2) + 1;
    return [calcOuputDamage, numberOfHits];
  },
};

// Get player/enemy health to change later!!
let getPlayerHealth = document.querySelector(".health-player");
let getEnemyHealth = document.querySelector(".health-enemy");
// Initiate attacks!
if (getPlayerSpeed >= getEnemySpeed) {
  let playerAttackValues = playerAttack();
  let totalDamage = playerAttackValues[0] * playerAttackValues[1];
  enemy.health = enemy.health - totalDamage;
  alert(
    "You Hit " +
      playerAttackValues[0] +
      "damage " +
      playerAttackValues[1] +
      "times."
  );
  if (enemy.health <= 0) {
    alert("You Win! Refresh browser to play again.");
    getPlayerHealth.innerHTML = "Health: " + player.health;
    getEnemyHealth.innerHTML = "Health: 0";
  } else {
    getEnemyHealth.innerHTML = "Health: " + enemy.health;
    // Enemy Attacks!!
    let enemyAttackValues = enemyAttack();
    let totalDamage = enemyAttackValues[0] * enemyAttackValues[1];
    player.health = player.health - totalDamage;
    alert(
      "Enemy Hit " +
        enemyAttackValues[0] +
        "damage " +
        enemyAttackValues[1] +
        "times."
    );
    if (player.health <= 0) {
      alert("You Loose! Refresh browser to play again.");
      getPlayerHealth.innerHTML = "Health: 0";
      getEnemyHealth.innerHTML = "Health: " + enemy.health;
    } else {
      getPlayerHealth.innerHTML = "Health: " + player.health;
    }
  }
} else if (getEnemySpeed >= getPlayerSpeed) {
  let enemyAttackValues = enemyAttack();
  let totalDamage = enemyAttackValues[0] * enemyAttackValues[1];
  player.health = player.health - totalDamage;
  alert(
    "Enemy Hit " +
      enemyAttackValues[0] +
      "damage " +
      enemyAttackValues[1] +
      "times."
  );
  if (player.health <= 0) {
    alert("You Loose! Refresh browser to play again.");
    getEnemyHealth.innerHTML = "Health: " + enemy.health;
    getPlayerHealth.innerHTML = "Health: 0";
  } else {
    getPlayerHealth.innerHTML = "Health: " + player.health;
    // Player Attacks!!
    let playerAttackValues = playerAttack();
    let totalDamage = playerAttackValues[0] * playerAttackValues[1];
    enemy.health = enemy.health - totalDamage;
    alert(
      "You Hit " +
        playerAttackValues[0] +
        "damage " +
        playerAttackValues[1] +
        "times."
    );
    if (enemy.health <= 0) {
      alert("You Win! Refresh browser to play again.");
      getEnemyHealth.innerHTML = "Health: 0";
      getPlayerHealth.innerHTML = "Health: " + player.health;
    } else {
      getEnemyHealth.innerHTML = "Health: " + enemy.health;
    }
  }
}
