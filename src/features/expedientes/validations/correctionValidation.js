const ACCEPTED_EXTENSIONS = ['pdf'];
const MAX_FILE_SIZE_MB = 10;

function getFileExtension(fileName) {
  return fileName.split('.').pop().toLowerCase();
}

export function validateCorrectionForm(values) {
  const errors = {};

  if (!values.summary.trim()) {
    errors.summary = 'Describe brevemente las correcciones realizadas.';
  } else if (values.summary.trim().length < 20) {
    errors.summary = 'La descripcion debe tener al menos 20 caracteres.';
  }

  if (!values.file) {
    errors.file = 'Adjunta el informe corregido en formato PDF.';
  } else {
    const extension = getFileExtension(values.file.name);
    const sizeInMb = values.file.size / (1024 * 1024);

    if (!ACCEPTED_EXTENSIONS.includes(extension)) {
      errors.file = 'Solo se acepta archivo PDF.';
    }

    if (sizeInMb > MAX_FILE_SIZE_MB) {
      errors.file = 'El archivo no debe superar los 10 MB.';
    }
  }

  if (!values.acceptDeclaration) {
    errors.acceptDeclaration = 'Confirma que revisaste las observaciones.';
  }

  return errors;
}
