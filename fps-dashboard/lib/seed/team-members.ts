export interface SeedTeamMember {
  name: string;
  role: string;
  flow_roles: string[];
}

export const TEAM_MEMBERS: SeedTeamMember[] = [
  { name: 'Santi', role: 'CEO', flow_roles: ['Santi'] },
  {
    name: 'Jonathan',
    role: 'Construction Admin',
    flow_roles: ['Jonathan', 'Cons Admin'],
  },
  { name: 'Rene', role: 'Field', flow_roles: ['Rene'] },
  { name: 'Andrea', role: 'EA / TC', flow_roles: ['Andrea', 'TC'] },
  { name: 'Jenni', role: 'Finance', flow_roles: ['Jenni', 'Funding Admin'] },
  { name: 'John', role: 'Funding Admin', flow_roles: ['Funding Admin'] },
];
