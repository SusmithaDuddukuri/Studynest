/**
 * Add shared study group goals
 *
 * Standalone Studynest feature foundation.
 * This module is not automatically connected to the application UI,
 * API, authentication, or database.
 */

export const featureDefinition = Object.freeze({
  name: "study-group-goals",
  title: "Add shared study group goals"
});

export const requiredFields = Object.freeze([
  'groupId', 'goalTitle', 'targetDate', 'createdBy'
]);

export function validateFeatureRecord(value) {
  const errors = [];

  if (value === null || typeof value !== "object" || Array.isArray(value)) {
    return {
      valid: false,
      errors: ["A feature record object is required."]
    };
  }

  for (const field of requiredFields) {
    const fieldValue = value[field];

    if (
      typeof fieldValue !== "string" ||
      fieldValue.trim().length === 0
    ) {
      errors.push(field + " is required and must be a non-empty string.");
    }
  }

  return {
    valid: errors.length === 0,
    errors
  };
}
