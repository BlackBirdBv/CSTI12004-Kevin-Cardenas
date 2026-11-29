const modeloGrupo = new Grupo("Masa madre");
const vistaGrupo = new VistaGrupo();
const controladorGrupo = new ControladorGrupo(modeloGrupo, vistaGrupo);

controladorGrupo.inscribir("Marta Solís", 3);
controladorGrupo.inscribir("Jorge Vega", 4);
controladorGrupo.inscribir("Elena Ruiz", 2);

controladorGrupo.actualizar();

