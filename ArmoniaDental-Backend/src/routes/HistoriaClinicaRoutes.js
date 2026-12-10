import { verifyToken } from "../middlewares/VerifyToken.js";
import { autorizarRoles } from "../middlewares/AutorizarRoles.js";
import {
  crearHistoriaClinica,
  obtenerHistoriaClinicaPorPaciente,
} from "../controllers/HistoriaClinicaController.js";

const autorizarHistorial = autorizarRoles("Admin", "Dentista", "Asistente Dental");

export const HistoriaClinicaRoutes = (app) => {
  const version = process.env.VERSION || "v1";

  app.post(
    `/${version}/pacientes/:paciente_id/historia-clinica`,
    verifyToken,
    autorizarHistorial,
    crearHistoriaClinica
  );
  app.get(
    `/${version}/pacientes/:paciente_id/historia-clinica`,
    verifyToken,
    autorizarHistorial,
    obtenerHistoriaClinicaPorPaciente
  );
};
