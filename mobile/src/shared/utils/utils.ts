import { UserBiographicsFormDto } from "../../models/forms/user-biographics-form.dto";
import { UserGeographicsFormDto } from "../../models/forms/user-geographics-form.dto";

export const mapUserObject = (userBiographicsForm: UserBiographicsFormDto, userGeographicsForm?: UserGeographicsFormDto) => {
  let result: any = {
    firstName: userBiographicsForm.firstName.value,
    lastName: userBiographicsForm.lastName.value,
    idNumber: userBiographicsForm.idNumber.value,
    contactNumber: userBiographicsForm.contactNumber.value,
    emailAddress: userBiographicsForm.emailAddress.value,
  };
  if (userGeographicsForm) {
    result = {
      ...result,
      addressLine1: userGeographicsForm.addressLine1.value,
      addressLine2: userGeographicsForm.addressLine2.value,
      city: userGeographicsForm.city.value,
      province: userGeographicsForm.province.value,
      postalCode: userGeographicsForm.postalCode.value,
    };
  };
  return result;
};

export const renderDate = (date: string, showTime: boolean = false): string =>
  new Date(date).toDateString() +
  ' ' +
  new Date(date).toTimeString().substring(0, showTime ? 8 : 0);