import { ReferenceEnum } from "../enums/reference.enum";

export const toBoolean = (value: string): boolean => {
  value = ('' + value).toLowerCase();
  return value === 'true' || value === '1';
};

export const binaryToArrayBuffer = (data: string): ArrayBuffer => {
  const buffer: ArrayBuffer = new ArrayBuffer(data.length);
  const view: Uint8Array = new Uint8Array(buffer);
  for (let i = 0; i < data.length; i++) {
    view[i] = data.charCodeAt(i) & 0xff;
  };
  return buffer;
};

export const generateReference = (
  referenceType: ReferenceEnum,
  previousReference?: string
): string => {
  const today: string = new Date().toISOString().substring(0, 10);

  if (!previousReference) {
    return `${referenceType}-${today}#001`;
  }

  const previousReferenceDate: string = previousReference.substring(
    referenceType.length + 1,
    referenceType.length + 11
  );

  if (today !== previousReferenceDate) {
    return `${referenceType}-${today}#001`;
  }

  const referenceIntNum: number = parseInt(previousReference.split('#')[1]) + 1;
  const paddedNumber = referenceIntNum.toString().padStart(3, '0');

  return `${referenceType}-${today}#${paddedNumber}`;
};
