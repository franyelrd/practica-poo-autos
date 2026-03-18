// ===============================
// 1. OBJETO LITERAL
// ===============================

const autoPrincipal = {
    marca: "Toyota",
    modelo: "Corolla",
    ruedas: 4,

    arrancar: function () {
        console.log(`${this.marca}: Arrancó`);
    },

    frenar: function () {
        console.log(`${this.marca}: Frenó`);
    }
};

// Mostrar antes
console.log(autoPrincipal);

// ===============================
// 2. MODIFICAR PROPIEDAD
// ===============================

autoPrincipal.marca = "Honda";

// Mostrar después
console.log(autoPrincipal);

// ===============================
// 3. FUNCIÓN CONSTRUCTORA
// ===============================

function Auto(a, b, c, d) {
    this.marca = a;
    this.modelo = b;
    this.ruedas = c;
    this.year = d;

    this.arrancar = function () {
        console.log(`${this.marca}: Arrancó`);
    };

    this.frenar = function () {
        console.log(`${this.marca}: Frenó`);
    };
}

// ===============================
// 4. CREAR OBJETOS
// ===============================

const auto1 = new Auto("Toyota", "Corolla", 4, 2020);
const auto2 = new Auto("Honda", "Civic", 4, 2021);
const auto3 = new Auto("Ford", "Mustang", 4, 2022);

// ===============================
// 5. ARREGLO DE OBJETOS
// ===============================

const autos = [auto1, auto2, auto3];

// ===============================
// 6. USAR MÉTODOS
// ===============================

auto1.arrancar();
auto1.frenar();

auto2.arrancar();
auto2.frenar();

// ===============================
// 7. MOSTRAR ARREGLO COMPLETO
// ===============================

console.log(autos);

// ===============================
// EXTRA (BUCLE + CONDICIONAL)
// ===============================

for (let i = 0; i < autos.length; i++) {

    if (autos[i].ruedas === 4) {
        console.log(`${autos[i].marca} ${autos[i].modelo} es un auto válido`);
    } else {
        console.log("Auto no válido");
    }

}
