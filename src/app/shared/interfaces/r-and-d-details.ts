export interface RAndDDetails {
  research_code: number|undefined;
  investment: number|undefined;
  development_details: DevelopmentDetails[];
}

export interface DevelopmentDetails {
  specification_code: string;
  technology_code: number|undefined;
  budget: number|undefined;
  1: number|undefined;
  2: number|undefined;
  3: number|undefined;
  4: number|undefined;
  base_cost: number|undefined;
}

export const EMPTY_DEVELOPMENT_DETAILS =  {
  specification_code: '',
  technology_code: undefined,
  budget: undefined,
  1: undefined,
  2: undefined,
  3: undefined,
  4: undefined,
  base_cost: undefined,
};
export const EMPTY_R_AND_D_DETAILS: RAndDDetails = {
  research_code: undefined,
  investment: undefined,
  development_details: [EMPTY_DEVELOPMENT_DETAILS],
};

export  const DUMMY_DEVELOPMENT_DETAILS: DevelopmentDetails[] = [
  {
    specification_code: 'PKE01',
    technology_code: 1,
    budget: 2,
    1: 678,
    2: 76,
    3: 34,
    4: 890,
    base_cost: 249,
  },
  {
    specification_code: 'PKE02',
    technology_code: 2,
    budget: 4,
    1: 560,
    2: 45,
    3: 74,
    4: 879,
    base_cost: 304,
  }
]

export const DUMMY_R_AND_D_DETAILS: RAndDDetails = {
  research_code: 2,
  investment: 2,
  development_details: DUMMY_DEVELOPMENT_DETAILS,
};



