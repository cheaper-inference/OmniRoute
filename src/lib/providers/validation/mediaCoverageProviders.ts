// Follow the unsupported-validation path for OCR APIs whose only probe would submit work.
export function validateOcrWithoutKeyProbe() {
  return { valid: false, error: "Provider validation not supported", unsupported: true };
}
