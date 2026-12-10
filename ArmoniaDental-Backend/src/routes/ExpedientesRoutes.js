import { verifyToken } from "../middlewares/VerifyToken.js";
import { autorizarRoles } from "../middlewares/AutorizarRoles.js";
import { obtenerExpedientesPorPaciente } from "../controllers/ExpedienteController.js";

const autorizarHistorial = autorizarRoles("Admin", "Dentista", "Asistente Dental");

export const ExpedientesRoutes = (app) => {
  const version = process.env.VERSION || "v1";

  app.get(
    `/${version}/pacientes/:paciente_id/expedientes`,
    verifyToken,
    autorizarHistorial,
    obtenerExpedientesPorPaciente
  );
};
