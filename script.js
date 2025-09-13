class Animal {
    constructor(name, age) {
        this.name = name;
        this.age = age;
    }
    makeSound() {
        return "...";
    }
}

class Dog extends Animal {
    makeSound() {
        return "Гав!";
    }
}

class Cat extends Animal {
    makeSound() {
        return "Мяу!";
    }
}

class Parrot extends Animal {
    makeSound() {
        return "Halo!";
    }
}

class Zoo {
    constructor() {
        this.animals = [];
    }

    addAnimal(animal) {
        if (!(animal instanceof Animal)) throw new Error("Error");
        this.animals.push(animal);
        this.render();
    }

    makeAllSounds() {
        return this.animals.map(animal => `${animal.name}: ${animal.makeSound()}`);
    }

    feedAnimals() {
        return this.animals.map(animal => {
            if (animal instanceof Dog) return `${animal.name}: Dog eats meat`;
            if (animal instanceof Cat) return `${animal.name}: Cat eats fish`;
            if (animal instanceof Parrot) return `${animal.name}: Parrot eats grain`;
        });
    }

    render() {
        const zooDiv = document.getElementById("zoo");
        zooDiv.innerHTML = "";
        this.animals.forEach(animal => {
            let img = "";
            if (animal instanceof Dog) img = "./img/dog.jpg";
            if (animal instanceof Cat) img = "./img/cat.jpg";
            if (animal instanceof Parrot) img = "./img/parrot.jpg";

            const card = `
          <div class="animal-card">
            <img src="${img}" alt="${animal.constructor.name}">
            <h3>${animal.name}</h3>
            <p>Type: ${animal.constructor.name}</p>
            <p>Age: ${animal.age}</p>
          </div>
        `;
            zooDiv.innerHTML += card;
        });
    }

    log(messages) {
        const logDiv = document.getElementById("log");
        logDiv.innerHTML = messages.join("<br>");
    }

    makeAllSoundsUI() {
        this.log(this.makeAllSounds());
    }

    feedAnimalsUI() {
        this.log(this.feedAnimals());
    }
}

const zoo = new Zoo();

function addDog() {
    const name = prompt("Dog name:");
    const age = prompt("Dog age:");
    zoo.addAnimal(new Dog(name, age));
}

function addCat() {
    const name = prompt("Cat name:");
    const age = prompt("Cat age:");
    zoo.addAnimal(new Cat(name, age));
}

function addParrot() {
    const name = prompt("Parrot name:");
    const age = prompt("Parrot age:");
    zoo.addAnimal(new Parrot(name, age));
}