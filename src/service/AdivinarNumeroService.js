import { Router } from "express";

const adivinarNumeroRouter = Router();

const partidas = [
    {
        id: 1,
        jugador: "Carlos",
        numeroSecreto: 7,
        intentos: 0,
        estado: "EN_CURSO",
        ganado: false
    },
    {
        id: 2,
        jugador: "Ana",
        numeroSecreto: 3,
        intentos: 2,
        estado: "FINALIZADA",
        ganado: true
    }
];

// 2. Consultar todas las partidas
adivinarNumeroRouter.get("/", (req, res) => {
    res.status(200).json(partidas);
});

// 1. Registrar una nueva partida
adivinarNumeroRouter.post("/", (req, res) => {
    const { jugador } = req.body;

    // Validar que envíen el nombre del jugador
    if (!jugador) {
        return res.status(400).json({ mensaje: "El campo 'jugador' es obligatorio" });
    }

    // Generar ID consecutivo (si el arreglo está vacío empieza en 1)
    const siguienteId = partidas.length > 0
        ? Math.max(...partidas.map(p => p.id)) + 1
        : 1;

    // Generar número aleatorio entre 1 y 10
    const numeroSecreto = Math.floor(Math.random() * 10) + 1;

    const nuevaPartida = {
        id: siguienteId,
        jugador,
        numeroSecreto,
        intentos: 0,
        estado: "EN_CURSO",
        ganado: false
    };

    partidas.push(nuevaPartida);
    res.status(201).json(nuevaPartida);
});

// 3. Adivinar número (recibe el ID de la partida en la URL)
adivinarNumeroRouter.post("/:id/adivinar", (req, res) => {
    const id = parseInt(req.params.id);
    const { numero } = req.body;

    // Buscar la partida por ID
    const partida = partidas.find(p => p.id === id);

    if (!partida) {
        return res.status(404).json({ mensaje: "Partida no encontrada" });
    }

    // No permitir jugar en partidas finalizadas
    if (partida.estado === "FINALIZADA") {
        return res.status(400).json({ mensaje: "Esta partida ya ha finalizado" });
    }

    // Validar que envíen un número
    if (numero === undefined || typeof numero !== "number") {
        return res.status(400).json({ mensaje: "Debes enviar un 'numero' válido" });
    }

    // Incrementar contador de intentos
    partida.intentos += 1;

    // Comparar el número enviado con el número secreto
    if (numero < partida.numeroSecreto) {
        return res.status(200).json({
            mensaje: "El número secreto es mayor",
            intentos: partida.intentos
        });
    }

    if (numero > partida.numeroSecreto) {
        return res.status(200).json({
            mensaje: "El número secreto es menor",
            intentos: partida.intentos
        });
    }

    // Si acierta
    partida.estado = "FINALIZADA";
    partida.ganado = true;

    return res.status(200).json({
        mensaje: "¡Felicidades! Adivinaste el número secreto",
        partida
    });
});

export default adivinarNumeroRouter;