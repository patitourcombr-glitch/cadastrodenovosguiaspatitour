export interface ApplicantData {
  nomeCompleto: string;
  email: string;
  whatsapp: string;
  instagram: string;
  dataNascimento: string; // Trocado de idade para dataNascimento
  cursoEspecializacao: string;
  papeis: string[]; 
  cidade: string;
  disponibilidadeViagem: string; 
  disponibilidadeDias: string;
  possuiCadastur: string; // "SIM" | "NÃO"
  numeroCadastur: string;
  termosAceitos: boolean;
  comoConheceu: string;
  nomeIndicacao: string;
  dataHoraEnvio?: string; // Campo novo para o horário de Brasília
}

export const INITIAL_DATA: ApplicantData = {
  nomeCompleto: '',
  email: '',
  whatsapp: '',
  instagram: '',
  dataNascimento: '',
  cursoEspecializacao: '',
  papeis: [],
  cidade: '',
  disponibilidadeViagem: '',
  disponibilidadeDias: '',
  possuiCadastur: '',
  numeroCadastur: '',
  termosAceitos: false,
  comoConheceu: '',
  nomeIndicacao: ''
};

export enum FormStatus {
  IDLE = 'IDLE',
  SUBMITTING = 'SUBMITTING',
  SUCCESS = 'SUCCESS',
  ERROR = 'ERROR'
}