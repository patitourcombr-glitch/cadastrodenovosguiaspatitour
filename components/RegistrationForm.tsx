import React, { useState } from 'react';
import { ApplicantData, FormStatus } from '../types';
import { submitApplication } from '../services/googleSheetsService';
import { Send, Loader2, AlertCircle, FileText, CheckSquare, Search } from 'lucide-react';

interface RegistrationFormProps {
  onSuccess: () => void;
}

export const RegistrationForm: React.FC<RegistrationFormProps> = ({ onSuccess }) => {
  const [formData, setFormData] = useState<ApplicantData>({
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
  });

  const [status, setStatus] = useState<FormStatus>(FormStatus.IDLE);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleDateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    // Remove tudo que não é dígito
    const v = e.target.value.replace(/\D/g, '');
    
    // Aplica a máscara DD/MM/AAAA
    let formattedValue = v;
    if (v.length > 2) {
      formattedValue = v.slice(0, 2) + '/' + v.slice(2);
    }
    if (v.length > 4) {
      formattedValue = v.slice(0, 2) + '/' + v.slice(2, 4) + '/' + v.slice(4, 8);
    }
    
    setFormData(prev => ({ ...prev, dataNascimento: formattedValue }));
  };

  const handleCheckboxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { value, checked } = e.target;
    setFormData(prev => {
      if (checked) {
        return { ...prev, papeis: [...prev.papeis, value] };
      } else {
        return { ...prev, papeis: prev.papeis.filter(role => role !== value) };
      }
    });
  };

  const handleTermsChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData(prev => ({ ...prev, termosAceitos: e.target.checked }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validation
    if (!formData.nomeCompleto || !formData.email || !formData.whatsapp || !formData.dataNascimento) {
      setErrorMessage("Por favor, preencha todos os campos obrigatórios dos dados pessoais.");
      return;
    }

    if (formData.dataNascimento.length !== 10) {
      setErrorMessage("Por favor, preencha a data de nascimento completa (DD/MM/AAAA).");
      return;
    }

    if (formData.possuiCadastur === "SIM" && !formData.numeroCadastur) {
      setErrorMessage("Por favor, informe o número do seu Cadastur.");
      return;
    }

    if (!formData.comoConheceu) {
      setErrorMessage("Por favor, informe como ficou sabendo da agência.");
      return;
    }
    
    if (formData.comoConheceu === "Indicação" && !formData.nomeIndicacao) {
      setErrorMessage("Por favor, informe o nome de quem te indicou.");
      return;
    }

    if (!formData.termosAceitos) {
      setErrorMessage("É necessário ler e aceitar as normas e diretrizes da agência para continuar.");
      return;
    }

    setStatus(FormStatus.SUBMITTING);
    setErrorMessage(null);

    try {
      const success = await submitApplication(formData);
      if (success) {
        setStatus(FormStatus.SUCCESS);
        onSuccess();
      } else {
        setErrorMessage("Ocorreu um erro ao enviar. Tente novamente.");
        setStatus(FormStatus.ERROR);
      }
    } catch (error) {
      setErrorMessage("Erro de conexão. Verifique sua internet.");
      setStatus(FormStatus.ERROR);
    }
  };

  const inputClass = "w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#134a22] focus:border-[#134a22] outline-none transition-all";
  const labelClass = "block text-sm font-medium text-gray-700 mb-1";
  const cardClass = "bg-white p-6 md:p-8 rounded-xl shadow-md mb-6 border-t-4 border-[#134a22]";
  const termsItemClass = "flex items-start gap-3 text-sm text-gray-600 border-b border-gray-100 pb-3 last:border-0";

  return (
    <form onSubmit={handleSubmit} className="max-w-2xl mx-auto mt-6 pb-20 px-4">
      
      <div className="mb-6 text-gray-600 bg-white p-6 rounded-xl shadow-sm">
        <p>Estamos em busca de novos talentos. Se você tem interesse em fazer parte da nossa equipe, preencha o cadastro abaixo.</p>
        <p className="text-xs text-red-500 mt-2">* Indica pergunta obrigatória</p>
      </div>

      {/* Personal Info Group */}
      <div className={cardClass}>
        <h3 className="text-xl font-semibold text-[#134a22] mb-6 border-b pb-2">Dados Pessoais</h3>
        
        <div className="space-y-5">
          <div>
            <label htmlFor="nomeCompleto" className={labelClass}>Nome completo *</label>
            <input
              type="text"
              id="nomeCompleto"
              name="nomeCompleto"
              required
              value={formData.nomeCompleto}
              onChange={handleInputChange}
              className={inputClass}
              placeholder="Seu nome completo"
            />
          </div>

          <div>
            <label htmlFor="email" className={labelClass}>E-mail *</label>
            <input
              type="email"
              id="email"
              name="email"
              required
              value={formData.email}
              onChange={handleInputChange}
              className={inputClass}
              placeholder="seuemail@exemplo.com"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <label htmlFor="whatsapp" className={labelClass}>Whatsapp *</label>
              <input
                type="tel"
                id="whatsapp"
                name="whatsapp"
                required
                value={formData.whatsapp}
                onChange={handleInputChange}
                className={inputClass}
                placeholder="(00) 00000-0000"
              />
            </div>
            <div>
              <label htmlFor="instagram" className={labelClass}>Instagram *</label>
              <input
                type="text"
                id="instagram"
                name="instagram"
                required
                value={formData.instagram}
                onChange={handleInputChange}
                className={inputClass}
                placeholder="@seu.perfil"
              />
            </div>
          </div>

          <div>
            <label htmlFor="dataNascimento" className={labelClass}>Data de Nascimento *</label>
            <input
              type="text"
              id="dataNascimento"
              name="dataNascimento"
              required
              value={formData.dataNascimento}
              onChange={handleDateChange}
              className={`${inputClass} max-w-[200px]`}
              placeholder="DD/MM/AAAA"
              maxLength={10}
              inputMode="numeric"
            />
          </div>

          <div>
            <label htmlFor="cidade" className={labelClass}>Moro em (qual cidade): *</label>
            <input
              type="text"
              id="cidade"
              name="cidade"
              required
              value={formData.cidade}
              onChange={handleInputChange}
              className={inputClass}
              placeholder="Cidade - UF"
            />
          </div>
        </div>
      </div>

      {/* Professional Info Group */}
      <div className={cardClass}>
        <h3 className="text-xl font-semibold text-[#134a22] mb-6 border-b pb-2">Perfil Profissional</h3>

        <div className="space-y-6">
          {/* Cadastur Section */}
          <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
            <label className={`${labelClass} text-base mb-3`}>Possui Cadastur?</label>
            <div className="flex space-x-6 mb-4">
              <label className="flex items-center space-x-2 cursor-pointer">
                <input
                  type="radio"
                  name="possuiCadastur"
                  value="SIM"
                  checked={formData.possuiCadastur === "SIM"}
                  onChange={handleInputChange}
                  className="h-4 w-4 text-[#134a22] focus:ring-[#134a22]"
                />
                <span>Sim</span>
              </label>
              <label className="flex items-center space-x-2 cursor-pointer">
                <input
                  type="radio"
                  name="possuiCadastur"
                  value="NÃO"
                  checked={formData.possuiCadastur === "NÃO"}
                  onChange={handleInputChange}
                  className="h-4 w-4 text-[#134a22] focus:ring-[#134a22]"
                />
                <span>Não</span>
              </label>
            </div>
            
            {formData.possuiCadastur === "SIM" && (
              <div className="animate-fade-in mt-2">
                <label htmlFor="numeroCadastur" className={labelClass}>Número do Cadastur *</label>
                <input
                  type="text"
                  id="numeroCadastur"
                  name="numeroCadastur"
                  value={formData.numeroCadastur}
                  onChange={handleInputChange}
                  className={inputClass}
                  placeholder="Informe o número"
                />
              </div>
            )}
          </div>

          <div>
            <label className={labelClass}>Sou: *</label>
            <p className="text-xs text-gray-500 mb-3">Selecione todas as opções que se aplicam</p>
            <div className="space-y-3 pl-1">
              {['Guia de turismo e tenho credencial', 'Monitor de apoio', 'Recreador', 'Educador', 'Bombeiro'].map((role) => (
                <label key={role} className="flex items-center space-x-3 cursor-pointer group">
                  <div className="relative flex items-center">
                    <input
                      type="checkbox"
                      name="papeis"
                      value={role}
                      checked={formData.papeis.includes(role)}
                      onChange={handleCheckboxChange}
                      className="peer h-5 w-5 cursor-pointer appearance-none rounded border border-gray-300 shadow-sm transition-all hover:border-[#134a22] checked:border-[#134a22] checked:bg-[#134a22]"
                    />
                    <div className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-white opacity-0 peer-checked:opacity-100">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-3.5 w-3.5" viewBox="0 0 20 20" fill="currentColor" stroke="currentColor" strokeWidth="1">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"></path>
                      </svg>
                    </div>
                  </div>
                  <span className="text-gray-700 group-hover:text-[#134a22] transition-colors">{role}</span>
                </label>
              ))}
            </div>
          </div>

          <div>
            <label htmlFor="cursoEspecializacao" className={labelClass}>
              Tenho curso de especialização em (cite somente na área do turismo): *
            </label>
            <input
              type="text"
              id="cursoEspecializacao"
              name="cursoEspecializacao"
              required
              value={formData.cursoEspecializacao}
              onChange={handleInputChange}
              className={inputClass}
              placeholder="Ex: Primeiros socorros, Recreação infantil..."
            />
          </div>
        </div>
      </div>

      {/* Availability Group */}
      <div className={cardClass}>
        <h3 className="text-xl font-semibold text-[#134a22] mb-6 border-b pb-2">Disponibilidade</h3>

        <div className="space-y-6">
          <div>
            <label className={labelClass}>Tenho disponibilidade de ir até Americana SP para embarques: *</label>
            <div className="mt-2 space-y-2">
              <label className="flex items-center space-x-3 cursor-pointer">
                <input
                  type="radio"
                  name="disponibilidadeViagem"
                  value="SIM"
                  checked={formData.disponibilidadeViagem === "SIM"}
                  onChange={handleInputChange}
                  className="h-4 w-4 text-[#134a22] focus:ring-[#134a22] border-gray-300"
                />
                <span>SIM</span>
              </label>
              <label className="flex items-center space-x-3 cursor-pointer">
                <input
                  type="radio"
                  name="disponibilidadeViagem"
                  value="NÃO"
                  checked={formData.disponibilidadeViagem === "NÃO"}
                  onChange={handleInputChange}
                  className="h-4 w-4 text-[#134a22] focus:ring-[#134a22] border-gray-300"
                />
                <span>NÃO</span>
              </label>
            </div>
          </div>

          <div>
            <label htmlFor="disponibilidadeDias" className={labelClass}>
              Tenho disponibilidade para trabalhar (quais dias da semana): *
            </label>
            <input
              type="text"
              id="disponibilidadeDias"
              name="disponibilidadeDias"
              required
              value={formData.disponibilidadeDias}
              onChange={handleInputChange}
              className={inputClass}
              placeholder="Ex: Finais de semana, Terça a Domingo, etc."
            />
          </div>
        </div>
      </div>

      {/* Como Conheceu - New Section */}
      <div className={cardClass}>
        <h3 className="text-xl font-semibold text-[#134a22] mb-6 border-b pb-2 flex items-center gap-2">
          <Search size={24} />
          Pesquisa
        </h3>
        
        <div className="space-y-6">
          <div>
            <label className={labelClass}>Como ficou sabendo da agência Patitour? *</label>
            <div className="mt-3 space-y-3">
              <label className="flex items-center space-x-3 cursor-pointer">
                <input 
                  type="radio" 
                  name="comoConheceu" 
                  value="Internet" 
                  checked={formData.comoConheceu === "Internet"}
                  onChange={handleInputChange}
                  className="h-4 w-4 text-[#134a22] focus:ring-[#134a22] border-gray-300" 
                />
                <span className="text-gray-700">Internet</span>
              </label>
              <label className="flex items-center space-x-3 cursor-pointer">
                <input 
                  type="radio" 
                  name="comoConheceu" 
                  value="Indicação" 
                  checked={formData.comoConheceu === "Indicação"}
                  onChange={handleInputChange}
                  className="h-4 w-4 text-[#134a22] focus:ring-[#134a22] border-gray-300" 
                />
                <span className="text-gray-700">Indicação de amigos</span>
              </label>
            </div>

            {formData.comoConheceu === "Indicação" && (
              <div className="animate-fade-in mt-4 pl-7">
                <label htmlFor="nomeIndicacao" className={labelClass}>Nome de quem indicou: *</label>
                <input
                  type="text"
                  id="nomeIndicacao"
                  name="nomeIndicacao"
                  value={formData.nomeIndicacao}
                  onChange={handleInputChange}
                  className={inputClass}
                  placeholder="Digite o nome da pessoa"
                />
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Rules and Norms Group */}
      <div className={`${cardClass} border-t-4 border-yellow-500`}>
        <h3 className="text-xl font-semibold text-[#134a22] mb-4 flex items-center gap-2">
          <FileText size={24} />
          Normas e Diretrizes da Agência
        </h3>
        <p className="mb-4 text-sm text-gray-500">
          Para garantir a excelência dos nossos serviços, leia atentamente as diretrizes abaixo. Ao marcar a caixa de confirmação no final, você declara estar ciente e de acordo.
        </p>

        <div className="bg-gray-50 p-4 rounded-lg space-y-4 mb-6 max-h-[400px] overflow-y-auto border border-gray-200">
          <div className={termsItemClass}>
            <AlertCircle size={18} className="text-[#134a22] min-w-[18px] mt-0.5" />
            <div>
              <strong>Sigilo e Confidencialidade:</strong> Comprometo-me a manter sigilo absoluto sobre informações estratégicas da agência e a jamais utilizar dados de clientes para fins particulares.
            </div>
          </div>

          <div className={termsItemClass}>
            <AlertCircle size={18} className="text-[#134a22] min-w-[18px] mt-0.5" />
            <div>
              <strong>Uniforme e Apresentação:</strong> É obrigatório o uso da camiseta oficial da Patitour (fornecida) e calça preta ou jeans sem rasgos. Não é permitido o uso de bermudas, shorts ou saias no dia da viagem.
            </div>
          </div>

          <div className={termsItemClass}>
            <AlertCircle size={18} className="text-[#134a22] min-w-[18px] mt-0.5" />
            <div>
              <strong>Direito de Imagem e Redes Sociais:</strong> As imagens produzidas pertencem à Patitour. Não é permitido postar fotos de alunos em redes pessoais sem autorização prévia. Autorizo o uso da minha imagem nas redes sociais da agência para fins de registro das atividades.
            </div>
          </div>

          <div className={termsItemClass}>
            <AlertCircle size={18} className="text-[#134a22] min-w-[18px] mt-0.5" />
            <div>
              <strong>Postura e Conduta:</strong> Manterei sempre uma postura de respeito, educação e bons modos, zelando pela imagem da empresa e segurança dos alunos.
            </div>
          </div>

          <div className={termsItemClass}>
            <AlertCircle size={18} className="text-[#134a22] min-w-[18px] mt-0.5" />
            <div>
              <strong>Compromisso e Cancelamento:</strong> Comprometo-me a cumprir datas e horários. Em caso de necessidade de cancelamento, notificarei a agência com antecedência mínima de 7 (sete) dias úteis.
            </div>
          </div>
        </div>

        <div className="flex items-start p-4 bg-green-50 rounded-lg border border-green-100 hover:bg-green-100 transition-colors cursor-pointer">
          <div className="flex h-6 items-center">
            <input
              id="termos"
              name="termosAceitos"
              type="checkbox"
              required
              checked={formData.termosAceitos}
              onChange={handleTermsChange}
              className="h-5 w-5 rounded border-gray-300 text-[#134a22] focus:ring-[#134a22] cursor-pointer"
            />
          </div>
          <div className="ml-3 text-sm">
            <label htmlFor="termos" className="font-medium text-[#134a22] cursor-pointer select-none">
              Li, compreendi e concordo com todas as normas e diretrizes estabelecidas acima.
            </label>
            <p className="text-gray-500 text-xs mt-1">O aceite é obrigatório para o envio do cadastro.</p>
          </div>
        </div>
      </div>

      {errorMessage && (
        <div className="bg-red-50 border-l-4 border-red-500 p-4 mb-6 rounded-r-md animate-fade-in">
          <div className="flex items-center">
             <AlertCircle size={20} className="text-red-500 mr-2" />
             <p className="text-red-700 font-medium">{errorMessage}</p>
          </div>
        </div>
      )}

      <div className="flex justify-end">
        <button
          type="submit"
          disabled={status === FormStatus.SUBMITTING}
          className="bg-[#134a22] hover:bg-[#0f3d1c] text-white font-bold py-3 px-8 rounded-lg shadow-lg transform transition-all active:scale-95 disabled:opacity-70 disabled:cursor-not-allowed flex items-center gap-2"
        >
          {status === FormStatus.SUBMITTING ? (
            <>
              <Loader2 className="animate-spin" size={20} />
              Enviando...
            </>
          ) : (
            <>
              Confirmar e Enviar
              <CheckSquare size={20} />
            </>
          )}
        </button>
      </div>

    </form>
  );
};