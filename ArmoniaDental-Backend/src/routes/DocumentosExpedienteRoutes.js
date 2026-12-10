import { verifyToken } from "../middlewares/VerifyToken.js";
import { autorizarRoles } from "../middlewares/AutorizarRoles.js";
import { subirArchivo } from "../middlewares/uploadMiddleware.js";
import {
  subirDocumento,
  obtenerDocumentosPorExpediente,
  descargarDocumento,
  verDocumento,
  guardarAnotaciones,
  eliminarDocumento,
  descargarDocumentoAnotado,
} from "../controllers/DocumentoExpedienteController.js";

const autorizarHistorial = autorizarRoles("Admin", "Dentista", "Asistente Dental");

export const DocumentosExpedienteRoutes = (app) => {
  const version = process.env.VERSION || "v1";

  app.post(
    `/${version}/expedientes/:id/documentos`,
    verifyToken,
    autorizarHistorial,
    subirArchivo("archivo"),
    subirDocumento
  );
  app.get(
    `/${version}/expedientes/:id/documentos`,
    verifyToken,
    autorizarHistorial,
    obtenerDocumentosPorExpediente
  );
  app.get(
    `/${version}/documentos/:id/descargar`,
    verifyToken,
    autorizarHistorial,
    descargarDocumento
  );
  app.get(
    `/${version}/documentos/:id/ver`,
    verifyToken,
    autorizarHistorial,
    verDocumento
  );
  app.patch(
    `/${version}/documentos/:id/anotaciones`,
    verifyToken,
    autorizarHistorial,
    guardarAnotaciones
  );
  app.delete(
    `/${version}/documentos/:id`,
    verifyToken,
    autorizarHistorial,
    eliminarDocumento
  );
  app.post(
    `/${version}/documentos/:id/descargar-anotado`,
    verifyToken,
    autorizarHistorial,
    descargarDocumentoAnotado
  );
};
