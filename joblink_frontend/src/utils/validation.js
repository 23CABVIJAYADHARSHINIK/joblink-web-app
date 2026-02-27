export const validateEmail = (email) =>
  /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

export const required = (value) => value && value.trim() !== "";

export const minLength = (value, len) => value.length >= len;

export const isNumber = (value) => /^\d+$/.test(value);

export const isFileSelected = (file) => file !== null;

export const isValidCGPA = (value) => {
  const num = parseFloat(value);
  return num >= 0 && num <= 10;
};

export const validateStep6 = (data) => {
  let errors = {};

  if (!data.jobRole || data.jobRole.trim() === "") {
    errors.jobRole = "Job role is required";
  }

  if (!data.preferredLocation || data.preferredLocation.trim() === "") {
    errors.preferredLocation = "Preferred location is required";
  }

  if (!data.expectedSalary || data.expectedSalary <= 0) {
    errors.expectedSalary = "Enter valid salary";
  }

  if (!data.jobType || data.jobType === "") {
    errors.jobType = "Select job type";
  }

  return errors;
};
