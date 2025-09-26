class Pokemon {
  constructor(name, emoji, health, attacks) {
    this.name = name;
    this.emoji = emoji;
    this.health = health;
    this.maximalHealth = this.health;
    this.attacks = attacks;
  }

  randomAttack() {
    return this.attacks(Math.floor(Math.random() * this.attacks.length));
  }

  logAttack() {
    for (let i = 0; i < this.attacks.length; i++) {
      const element = this.attacks[i];
      console.log(`${i + 1} ${element}`);
    }
  }

  logPokemon() {
    console.log(
      `Pokemon : ${this.name} ${this.emoji}
  Health: ${this.health}
  Attacks: `
    );
  }

  getHealth() {
    let health = "";
    let copyHealth = this.health;

    for (let i = 0; i < 10; i++) {
      health += copyHealth > 0 ? "🟩" : "🟥";
      copyHealth -= this.maximalHealth / 10;
    }

    return health;
  }
}
