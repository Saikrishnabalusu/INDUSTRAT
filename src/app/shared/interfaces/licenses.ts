import {FirmNumber} from "../enums/firm-number";

export interface Licenses {
  outLicenceList: LicenseDetails[]
  inLicenceList: LicenseDetails[]
}

export interface LicenseDetails {
  projectName: string | undefined
  firmNumber: FirmNumber | undefined
  minimumFees: number | undefined
  percentage: number | undefined
}

export const EMPTY_LICENCE_LIST: Licenses = {
  outLicenceList: [],
  inLicenceList: []
}

export const EMPTY_LICENCE_DATA: LicenseDetails = {
  percentage: undefined,
  firmNumber: undefined,
  minimumFees: undefined,
  projectName: undefined
}

export const DUMMY_LICENCE_LIST: Licenses = {
  outLicenceList: [
    {
      projectName: 'PKE12',
      firmNumber: FirmNumber.THREE,
      minimumFees: 6000,
      percentage: 0
    }
  ],
  inLicenceList: [
    {
      projectName: 'PKE34',
      firmNumber: FirmNumber.ONE,
      minimumFees: 8000,
      percentage: 2
    }
  ]
}
