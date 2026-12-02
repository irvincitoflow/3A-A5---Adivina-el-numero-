
import express, {Router} from "express";
import cors from "cors";
import adivinarNumeroRouter from "./service/AdivinarNumeroService.js";

const app = express()

app.use(cors());
app.use(express.json())


app.use("/adivinarNumero", adivinarNumeroRouter)

export default app;