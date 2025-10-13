export type Validation = {
  isValid: boolean;
  error?: string;
};

export function timeValidation(vremeOd: string, vremeDo: string): Validation {
  const regexTime = /^([01]\d|2[0-3]):([0-5]\d)$/;

  if (!regexTime.test(vremeOd)) {
    return {
      isValid: false,
      error: "Invalid format vremeOd, must be HH:mm(24h)",
    };
  }

  if (!regexTime.test(vremeDo)) {
    return {
      isValid: false,
      error: "Invalid format vremeDo, must be HH:mm(24h)",
    };
  }

  const [odH, odM] = vremeOd.split(":").map(Number) as [number, number];
  const [doH, doM] = vremeDo.split(":").map(Number) as [number, number];

  const odUkupno = odH * 60 + odM;
  const doUkupno = doH * 60 + doM;

  if (odUkupno >= doUkupno) {
    return {
      isValid: false,
      error: "Invalid format, vremeOd must be before vremeDo",
    };
  }
  return { isValid: true };
}

export function testRegex(time: string): Validation {
  const regexTime = /^([01]\d|2[0-3]):([0-5]\d)$/;
  if (!regexTime.test(time)) {
    return {
      isValid: false,
      error: "Invalid format vremeOd, must be HH:mm(24h)",
    };
  }
  return { isValid: true };
}

export function testPostanskiBroj(broj: string): Validation {
  const regexBroj = /^\d{5}$/;
  if (!regexBroj.test(broj)) {
    return {
      isValid: false,
      error: "Invalid format, postanski broj must have 5 digits",
    };
  }
  return { isValid: true };
}
