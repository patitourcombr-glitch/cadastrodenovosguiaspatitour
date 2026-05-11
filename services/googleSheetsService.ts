import { ApplicantData } from '../types';

// URL de produção do Google Apps Script atualizada
const GOOGLE_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbxc6MW1Rr9AIKXws0MVRul-3N_PBZBNr7uC2I2f2_gXqxl1joiIHS1xw66h1LijhO3t/exec';

export const submitApplication = async (data: ApplicantData): Promise<boolean> => {
  // Verificação de segurança básica para garantir que a URL existe
  if (!GOOGLE_SCRIPT_URL || GOOGLE_SCRIPT_URL.includes('COLE_SUA_URL')) {
    console.error("ERRO: A URL do Google Script não está configurada corretamente.");
    alert("Erro interno: A conexão com o banco de dados não foi estabelecida.");
    return false;
  }

  try {
    // Gera a data e hora atual forçando o Fuso Horário de Brasília (America/Sao_Paulo)
    // Isso garante que mesmo que o PC do usuário esteja errado ou em outro país, o registro seja BR.
    const dataHoraBrasilia = new Date().toLocaleString('pt-BR', {
      timeZone: 'America/Sao_Paulo',
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit'
    });

    // Cria um novo objeto payload contendo os dados do formulário + o horário de Brasília
    const payload = {
      ...data,
      dataHoraEnvio: dataHoraBrasilia
    };

    // O modo 'no-cors' é essencial para enviar dados para o Google Sheets sem erros de segurança do navegador (CORS).
    await fetch(GOOGLE_SCRIPT_URL, {
      method: 'POST',
      mode: 'no-cors', 
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    });

    // Se o fetch não lançar erro (cair no catch), assumimos que o envio foi feito com sucesso.
    return true;

  } catch (error) {
    console.error('Erro ao enviar formulário', error);
    return false;
  }
};