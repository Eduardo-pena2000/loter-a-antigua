"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
Object.defineProperty(exports, "__esModule", { value: true });
const encuestas_1 = require("../controllers/encuestas");
var xl = require('excel4node');
class Excel {
    constructor() {
    }
    generarReporte(idEncuesta, res) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                var wb = new xl.Workbook();
                const rojo = wb.createStyle({
                    font: { color: "#a2282a", size: 12 },
                });
                const verde = wb.createStyle({
                    font: { color: "#009245", size: 12 },
                });
                var ws = wb.addWorksheet('Resumen');
                ws.cell(1, 1).string('Resumen por preguntas');
                let respuestas = yield encuestas_1.getRespuestasEncuesta(idEncuesta);
                let x = 2;
                let y = 1;
                respuestas.respuestas.forEach((respuesta) => {
                    y = 1;
                    ws.cell(x++, y).string(respuesta.pregunta);
                    respuesta.respuestas.forEach((texto) => {
                        ws.cell(x, y++).string(texto);
                    });
                    y = 1;
                    ws.cell(x++, respuesta.correcta + 1).style(verde);
                    respuesta.resultados.forEach((texto) => {
                        ws.cell(x, y++).string("" + texto);
                    });
                    y = 1;
                    ws.cell(x++, respuesta.correcta + 1).style(verde);
                });
                var ws2 = wb.addWorksheet('Totales');
                ws2.cell(1, 1).string('Sumatoria por jugadores');
                x = 2;
                y = 1;
                ws2.cell(x, y++).string("ID");
                ws2.cell(x, y++).string("Nombre");
                ws2.cell(x, y++).string("Edad");
                ws2.cell(x, y++).string("Genero");
                ws2.cell(x, y++).string("Estado");
                ws2.cell(x, y++).string("Nivel escolar");
                ws2.cell(x, y++).string("Carrera informática");
                ws2.cell(x, y++).string("Correctas");
                ws2.cell(x, y++).string("Incorrectas");
                ws2.cell(x, y++).string("Sin contestar");
                ws2.cell(x, y++).string("Porcentaje acierto");
                x++;
                y = 1;
                let usuarios = yield encuestas_1.getParticipantesEncuesta(idEncuesta);
                for (let i = 0; i < usuarios.usuarios.length; i++) {
                    y = 1;
                    ws2.cell(x + i, y++).string("" + usuarios.usuarios[i]._id);
                    ws2.cell(x + i, y++).string("" + usuarios.usuarios[i].nombre);
                    ws2.cell(x + i, y++).string("" + usuarios.usuarios[i].edad);
                    ws2.cell(x + i, y++).string("" + usuarios.usuarios[i].genero);
                    ws2.cell(x + i, y++).string("" + usuarios.usuarios[i].estado);
                    ws2.cell(x + i, y++).string("" + usuarios.usuarios[i].escolaridad);
                    ws2.cell(x + i, y++).string("" + usuarios.usuarios[i].carrera);
                    usuarios.usuarios[i].correctos = 0;
                    usuarios.usuarios[i].incorrectos = 0;
                    usuarios.usuarios[i].sc = respuestas.respuestas.length; // - 1
                    ws2.cell(x + i, y++).string("" + usuarios.usuarios[i].correctos);
                    ws2.cell(x + i, y++).string("" + usuarios.usuarios[i].incorrectos);
                    ws2.cell(x + i, y++).string("" + usuarios.usuarios[i].sc);
                }
                var ws3 = wb.addWorksheet('Respuestas');
                ws3.cell(1, 1).string('Total de respuestas por jugador');
                x = 3;
                y = 1;
                for (let i = 0; i < usuarios.usuarios.length; i++) {
                    y = 1;
                    let idUsuarioLocal = usuarios.usuarios[i]._id;
                    let nombreLocal = usuarios.usuarios[i].nombre;
                    ws3.cell(x + i, y++).string("" + idUsuarioLocal);
                    ws3.cell(x + i, y++).string("" + nombreLocal);
                    for (let j = 0; j < respuestas.respuestas.length; j++) {
                        let respuestaLocal = "S/C";
                        //let respuestaLocal = respuestas.respuestas[j].pregunta;
                        respuestas.respuestas[j].respuestasUsuario.forEach((valor) => {
                            if (valor.idUsuario == idUsuarioLocal) {
                                respuestaLocal = respuestas.respuestas[j].respuestas[parseInt(valor.respuesta)];
                                if (parseInt(valor.respuesta) == parseInt(respuestas.respuestas[j].correcta)) {
                                    usuarios.usuarios[i].correctos++;
                                    ws3.cell(x + i, y + j).style(verde);
                                }
                                else {
                                    usuarios.usuarios[i].incorrectos++;
                                    ws3.cell(x + i, y + j).style(rojo);
                                }
                                usuarios.usuarios[i].sc--;
                            }
                        });
                        ws3.cell(x + i, y + j).string("" + respuestaLocal);
                    }
                }
                x = 2;
                y = 3;
                for (let i = 0; i < respuestas.respuestas.length; i++) {
                    ws3.cell(x, y++).string("" + respuestas.respuestas[i].pregunta);
                }
                x = 3;
                for (let i = 0; i < usuarios.usuarios.length; i++) {
                    y = 8;
                    ws2.cell(x + i, y++).string("" + usuarios.usuarios[i].correctos);
                    ws2.cell(x + i, y++).string("" + usuarios.usuarios[i].incorrectos);
                    ws2.cell(x + i, y++).string("" + usuarios.usuarios[i].sc);
                    let porcentaje = parseFloat("" + (parseInt(usuarios.usuarios[i].correctos) / (parseInt(usuarios.usuarios[i].sc) + parseInt(usuarios.usuarios[i].incorrectos) + parseInt(usuarios.usuarios[i].correctos))) * 100).toFixed(3);
                    ws2.cell(x + i, y++).string("" + porcentaje);
                }
                wb.write(`ReporteEncuesta.xlsx`, res);
            }
            catch (excepcion) {
            }
        });
    }
}
exports.default = Excel;
