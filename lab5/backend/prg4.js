import express from 'express'
import{porduct} from "./data.js";
const app=express();

const urlPath=fileURLToPath(import.meta.url);
const frootFolder=path.dirname(urlPath);

app.use(express.static(path.join(rootFolder,"pages")))

app.listen(4444, () => console.log("prg3 is runing at 4444"));

app.get/("app/products/:pid")
