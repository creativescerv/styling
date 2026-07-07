import React, { useState } from "react";
import { 
  User, Mail, Lock, FileText, Smartphone, Phone, MapPin, 
  CheckSquare, ArrowRight, LogIn, ShoppingBag, Eye, EyeOff, Check
} from "lucide-react";

const fontStyle = { fontFamily: "'Fahkwang', sans-serif" };

type FlowStage = "GATEWAY" | "REGISTRATION" | "DASHBOARD";
type TaxIdentity = "PF" | "PJ";

export function AuthPage() {
  // Navigation Flow State
  const [stage, setStage] = useState<FlowStage>("GATEWAY");
  const [taxType, setTaxType] = useState<TaxIdentity>("PF");
  const [showPassword, setShowPassword] = useState(false);
  const [successAlert, setSuccessAlert] = useState(false);

  // Mock User Session Data Database Representation
  const [profile, setProfile] = useState({
    fullName: "Global Sourcing",
    email: "globalsourcing@npccreatives.com",
    taxId: "401.117.811-09",
    companyName: "NPC Creatives LTDA",
    stateRegistration: "109.443.211.110",
    gender: "Masculino",
    birthDate: "1994-08-12",
    mobile: "(24) 99888-8888",
    landline: "(24) 3344-5566",
    zipCode: "25720-000",
    street: "Alameda das Hortênsias, 142",
    neighborhood: "Itaipava",
    city: "Petrópolis",
    state: "RJ",
    country: "Brasil"
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setProfile(prev => ({ ...prev, [name]: value }));
  };

  const executeRegistration = (e: React.FormEvent) => {
    e.preventDefault();
    setSuccessAlert(true);
    setTimeout(() => {
      setSuccessAlert(false);
      setStage("DASHBOARD");
    }, 1800);
  };

  return (
    <main className="min-h-screen bg-[#FFFFFF] pt-60 pb-24 text-[#482D1D] px-4 sm:px-6 lg:px-8" style={fontStyle}>
      <div className="max-w-6xl mx-auto">
        
        {/* ── ALERTS NOTIFICATION BANNER ── */}
        {successAlert && (
          <div className="mb-6 bg-green-50 border border-green-200 text-green-800 text-xs px-4 py-3.5 rounded-xl flex items-center gap-2 animate-in fade-in slide-in-from-top-2">
            <div className="h-2 w-2 rounded-full bg-green-500 animate-pulse" />
            <span>Cliente criado com sucesso! Redirecionando para o painel...</span>
          </div>
        )}

        {/* ── STAGE 1: ENTRY GATEWAY (LOGIN & REGISTER EMAIL INITIAL ENTRY) ── */}
        {stage === "GATEWAY" && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
            
            {/* Box Left: Returning Customer Access */}
            <div className="bg-white/60 backdrop-blur-md border border-[#482D1D]/10 rounded-2xl p-6 sm:p-8 shadow-sm">
              <div className="flex items-center gap-2.5 mb-6 pb-4 border-b border-[#482D1D]/5">
                <LogIn className="h-5 w-5 text-[#482D1D]" />
                <h2 className="text-sm font-semibold tracking-wider uppercase">Já sou cadastrado</h2>
              </div>
              
              <form onSubmit={(e) => { e.preventDefault(); setStage("DASHBOARD"); }} className="space-y-4">
                <div>
                  <label className="block text-[10px] uppercase tracking-wider text-gray-400 mb-1.5 font-medium">E-mail</label>
                  <input type="email" required className="w-full bg-[#FFEBDD]/40 border border-[#482D1D]/10 rounded-xl px-4 py-2.5 text-xs outline-none focus:border-[#482D1D]/30" />
                </div>
                <div>
                  <label className="block text-[10px] uppercase tracking-wider text-gray-400 mb-1.5 font-medium">Senha</label>
                  <div className="relative">
                    <input type={showPassword ? "text" : "password"} required className="w-full bg-[#FFEBDD]/40 border border-[#482D1D]/10 rounded-xl px-4 py-2.5 text-xs outline-none pr-10 focus:border-[#482D1D]/30" />
                    <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-[#482D1D]">
                      {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </button>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-2">
                  <button type="button" className="text-[10px] tracking-wide text-gray-400 hover:text-[#482D1D] underline">Esqueceu a senha?</button>
                  <button type="submit" className="bg-[#482D1D] text-white text-[10px] tracking-widest uppercase px-6 py-2.5 rounded-xl hover:opacity-95 transition-opacity flex items-center gap-2 font-medium">
                    Prosseguir <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </form>
            </div>

            {/* Box Right: New Customer Creation Initiation */}
            <div className="bg-white/60 backdrop-blur-md border border-[#482D1D]/10 rounded-2xl p-6 sm:p-8 shadow-sm">
              <div className="flex items-center gap-2.5 mb-6 pb-4 border-b border-[#482D1D]/5">
                <User className="h-5 w-5 text-[#482D1D]" />
                <h2 className="text-sm font-semibold tracking-wider uppercase">Ainda não possuo cadastro</h2>
              </div>
              <p className="text-xs text-gray-500 leading-relaxed mb-6 font-light">Informe o seu endereço de e-mail abaixo para dar início ao processo de configuração da sua conta Sedena.</p>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-[10px] uppercase tracking-wider text-gray-400 mb-1.5 font-medium">Digite o e-mail que deseja cadastrar</label>
                  <input type="email" value={profile.email} onChange={handleInputChange} name="email" className="w-full bg-[#FFEBDD]/40 border border-[#482D1D]/10 rounded-xl px-4 py-2.5 text-xs outline-none focus:border-[#482D1D]/30" />
                </div>
                <button onClick={() => setStage("REGISTRATION")} className="w-full bg-[#482D1D] text-white text-[10px] tracking-widest uppercase py-3 rounded-xl hover:opacity-95 transition-opacity font-medium">
                  Cadastrar Conta
                </button>
              </div>
            </div>

          </div>
        )}

        {/* ── STAGE 2: FULL DATA REGISTRATION FORM (CONDITIONAL PF / PJ) ── */}
        {stage === "REGISTRATION" && (
          <form onSubmit={executeRegistration} className="space-y-6">
            
            {/* Top Configuration Block: Access Base Credentials */}
            <div className="bg-white/60 backdrop-blur-md border border-[#482D1D]/10 rounded-2xl p-6 shadow-sm">
              <h2 className="text-xs font-semibold tracking-widest uppercase flex items-center gap-2 mb-4 text-gray-400"><Lock className="h-4 w-4" /> Dados para acesso</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] uppercase tracking-wider text-gray-400 mb-1.5 font-medium">E-mail corporativo cadastrado</label>
                  <input type="email" name="email" value={profile.email} onChange={handleInputChange} required className="w-full bg-white/80 border border-[#482D1D]/15 rounded-xl px-4 py-2.5 text-xs outline-none focus:border-[#482D1D]/30" />
                </div>
                <div>
                  <label className="block text-[10px] uppercase tracking-wider text-gray-400 mb-1.5 font-medium">Definir senha de acesso</label>
                  <input type="password" placeholder="••••••••" required className="w-full bg-white/80 border border-[#482D1D]/15 rounded-xl px-4 py-2.5 text-xs outline-none focus:border-[#482D1D]/30" />
                </div>
              </div>
            </div>

            {/* Middle Select Block: Tax Identity Switching Trigger */}
            <div className="bg-white/60 backdrop-blur-md border border-[#482D1D]/10 rounded-2xl p-6 shadow-sm">
              <h2 className="text-xs font-semibold tracking-widest uppercase flex items-center gap-2 mb-4 text-gray-400"><FileText className="h-4 w-4" /> Tipo de cadastro</h2>
              <div className="flex gap-6">
                <label className="flex items-center gap-2 text-xs text-gray-700 cursor-pointer select-none">
                  <input type="radio" checked={taxType === "PF"} onChange={() => setTaxType("PF")} className="accent-[#482D1D] h-4 w-4" />
                  Pessoa Física (CPF)
                </label>
                <label className="flex items-center gap-2 text-xs text-gray-700 cursor-pointer select-none">
                  <input type="radio" checked={taxType === "PJ"} onChange={() => setTaxType("PJ")} className="accent-[#482D1D] h-4 w-4" />
                  Pessoa Jurídica (CNPJ)
                </label>
              </div>
            </div>

            {/* Split Form Sections Frame */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
              
              {/* Box Left Panel: Personal / Corporate Records */}
              <div className="bg-white/60 backdrop-blur-md border border-[#482D1D]/10 rounded-2xl p-6 shadow-sm space-y-4">
                <h2 className="text-xs font-semibold tracking-widest uppercase flex items-center gap-2 pb-2 border-b border-[#482D1D]/5 text-gray-400"><User className="h-4 w-4" /> Dados Pessoais</h2>
                
                <div>
                  <label className="block text-[10px] uppercase tracking-wider text-gray-400 mb-1.5 font-medium">Nome completo / Razão Social</label>
                  <input type="text" name="fullName" value={profile.fullName} onChange={handleInputChange} required className="w-full bg-white/80 border border-[#482D1D]/15 rounded-xl px-4 py-2.5 text-xs outline-none focus:border-[#482D1D]/30" />
                </div>

                {taxType === "PF" ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] uppercase tracking-wider text-gray-400 mb-1.5 font-medium">CPF</label>
                      <input type="text" name="taxId" value={profile.taxId} onChange={handleInputChange} placeholder="000.000.000-00" required className="w-full bg-white/80 border border-[#482D1D]/15 rounded-xl px-4 py-2.5 text-xs outline-none focus:border-[#482D1D]/30" />
                    </div>
                    <div>
                      <label className="block text-[10px] uppercase tracking-wider text-gray-400 mb-1.5 font-medium">Sexo</label>
                      <select name="gender" value={profile.gender} onChange={handleInputChange} className="w-full bg-white/80 border border-[#482D1D]/15 rounded-xl px-4 py-2.5 text-xs outline-none focus:border-[#482D1D]/30">
                        <option>Selecione</option>
                        <option>Masculino</option>
                        <option>Feminino</option>
                        <option>Não Informar</option>
                      </select>
                    </div>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] uppercase tracking-wider text-gray-400 mb-1.5 font-medium">CNPJ</label>
                      <input type="text" placeholder="00.000.000/0001-00" required className="w-full bg-white/80 border border-[#482D1D]/15 rounded-xl px-4 py-2.5 text-xs outline-none focus:border-[#482D1D]/30" />
                    </div>
                    <div>
                      <label className="block text-[10px] uppercase tracking-wider text-gray-400 mb-1.5 font-medium">Inscrição Estadual</label>
                      <input type="text" name="stateRegistration" value={profile.stateRegistration} onChange={handleInputChange} required className="w-full bg-white/80 border border-[#482D1D]/15 rounded-xl px-4 py-2.5 text-xs outline-none focus:border-[#482D1D]/30" />
                    </div>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] uppercase tracking-wider text-gray-400 mb-1.5 font-medium">Celular</label>
                    <input type="tel" name="mobile" value={profile.mobile} onChange={handleInputChange} placeholder="(00) 00000-0000" required className="w-full bg-white/80 border border-[#482D1D]/15 rounded-xl px-4 py-2.5 text-xs outline-none focus:border-[#482D1D]/30" />
                  </div>
                  <div>
                    <label className="block text-[10px] uppercase tracking-wider text-gray-400 mb-1.5 font-medium">Telefone Fixo</label>
                    <input type="tel" name="landline" value={profile.landline} onChange={handleInputChange} placeholder="(00) 0000-0000" className="w-full bg-white/80 border border-[#482D1D]/15 rounded-xl px-4 py-2.5 text-xs outline-none focus:border-[#482D1D]/30" />
                  </div>
                </div>

                {taxType === "PF" && (
                  <div>
                    <label className="block text-[10px] uppercase tracking-wider text-gray-400 mb-1.5 font-medium">Data de nascimento</label>
                    <input type="date" name="birthDate" value={profile.birthDate} onChange={handleInputChange} required className="w-full bg-white/80 border border-[#482D1D]/15 rounded-xl px-4 py-2.5 text-xs outline-none focus:border-[#482D1D]/30" />
                  </div>
                )}
              </div>

              {/* Box Right Panel: Shipping & Invoicing Location Address */}
              <div className="bg-white/60 backdrop-blur-md border border-[#482D1D]/10 rounded-2xl p-6 shadow-sm space-y-4">
                <h2 className="text-xs font-semibold tracking-widest uppercase flex items-center gap-2 pb-2 border-b border-[#482D1D]/5 text-gray-400"><MapPin className="h-4 w-4" /> Endereço principal</h2>
                
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="sm:col-span-2">
                    <label className="block text-[10px] uppercase tracking-wider text-gray-400 mb-1.5 font-medium">CEP</label>
                    <input type="text" name="zipCode" value={profile.zipCode} onChange={handleInputChange} placeholder="00000-000" required className="w-full bg-white/80 border border-[#482D1D]/15 rounded-xl px-4 py-2.5 text-xs outline-none focus:border-[#482D1D]/30" />
                  </div>
                  <div className="flex items-end pb-1.5">
                    <button type="button" className="text-[10px] text-gray-400 hover:underline">Não sei meu CEP</button>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
                  <div className="sm:col-span-3">
                    <label className="block text-[10px] uppercase tracking-wider text-gray-400 mb-1.5 font-medium">Endereço de entrega</label>
                    <input type="text" name="street" value={profile.street} onChange={handleInputChange} required className="w-full bg-white/80 border border-[#482D1D]/15 rounded-xl px-4 py-2.5 text-xs outline-none focus:border-[#482D1D]/30" />
                  </div>
                  <div>
                    <label className="block text-[10px] uppercase tracking-wider text-gray-400 mb-1.5 font-medium">Número</label>
                    <input type="text" placeholder="142" required className="w-full bg-white/80 border border-[#482D1D]/15 rounded-xl px-4 py-2.5 text-xs outline-none focus:border-[#482D1D]/30" />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] uppercase tracking-wider text-gray-400 mb-1.5 font-medium">Complemento</label>
                    <input type="text" placeholder="Apto, Bloco, etc" className="w-full bg-white/80 border border-[#482D1D]/15 rounded-xl px-4 py-2.5 text-xs outline-none focus:border-[#482D1D]/30" />
                  </div>
                  <div>
                    <label className="block text-[10px] uppercase tracking-wider text-gray-400 mb-1.5 font-medium">Ponto de referência</label>
                    <input type="text" placeholder="Próximo a..." className="w-full bg-white/80 border border-[#482D1D]/15 rounded-xl px-4 py-2.5 text-xs outline-none focus:border-[#482D1D]/30" />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-[10px] uppercase tracking-wider text-gray-400 mb-1.5 font-medium">Bairro</label>
                    <input type="text" name="neighborhood" value={profile.neighborhood} onChange={handleInputChange} required className="w-full bg-white/80 border border-[#482D1D]/15 rounded-xl px-4 py-2.5 text-xs outline-none focus:border-[#482D1D]/30" />
                  </div>
                  <div>
                    <label className="block text-[10px] uppercase tracking-wider text-gray-400 mb-1.5 font-medium">Cidade</label>
                    <input type="text" name="city" value={profile.city} onChange={handleInputChange} required className="w-full bg-white/80 border border-[#482D1D]/15 rounded-xl px-4 py-2.5 text-xs outline-none focus:border-[#482D1D]/30" />
                  </div>
                  <div>
                    <label className="block text-[10px] uppercase tracking-wider text-gray-400 mb-1.5 font-medium">Estado</label>
                    <select name="state" value={profile.state} onChange={handleInputChange} className="w-full bg-white/80 border border-[#482D1D]/15 rounded-xl px-4 py-2.5 text-xs outline-none focus:border-[#482D1D]/30">
                      <option value="RJ">RJ</option>
                      <option value="SP">SP</option>
                      <option value="MG">MG</option>
                    </select>
                  </div>
                </div>
              </div>

            </div>

            {/* Bottom Actions Confirmation bar */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-[#482D1D]/10 pt-4">
              <label className="flex items-center gap-2.5 text-xs text-gray-500 cursor-pointer">
                <input type="checkbox" required className="accent-[#482D1D] h-4 w-4" />
                <span>Li e concordo com os termos da <button type="button" className="underline font-medium text-[#482D1D]">Política de Privacidade</button></span>
              </label>

              <div className="flex gap-3">
                <button type="button" onClick={() => setStage("GATEWAY")} className="px-6 py-2.5 border border-gray-300 rounded-xl text-xs uppercase text-gray-500 hover:bg-gray-50 tracking-wider">Cancelar</button>
                <button type="submit" className="px-8 py-2.5 bg-[#482D1D] text-white text-xs uppercase rounded-xl hover:opacity-95 tracking-widest font-medium">Criar Conta</button>
              </div>
            </div>

          </form>
        )}

        {/* ── STAGE 3: INTERACTIVE USER ACCOUNT PROFILE CONTROL PANEL ── */}
        {stage === "DASHBOARD" && (
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 items-start">
            
            {/* Sidebar Controls Links column navigation */}
            <div className="lg:col-span-1 bg-white/60 border border-[#482D1D]/10 rounded-2xl p-4 space-y-1">
              <div className="px-3 py-4 border-b border-[#482D1D]/5 mb-3 flex items-center gap-3">
                <div className="h-9 w-9 bg-[#482D1D] rounded-full flex items-center justify-center text-white text-xs font-semibold uppercase">{profile.fullName.substring(0,2)}</div>
                <div>
                  <p className="text-xs font-semibold tracking-wide uppercase">{profile.fullName}</p>
                  <p className="text-[10px] text-gray-400 font-light truncate max-w-[140px]">{profile.email}</p>
                </div>
              </div>
              <button className="w-full text-left px-3 py-2.5 bg-[#FFEBDD] text-[#482D1D] rounded-xl text-xs tracking-wider uppercase font-medium flex items-center gap-2"><User className="h-4 w-4" /> Minha Conta</button>
              <button className="w-full text-left px-3 py-2.5 text-[#7B4F2E] hover:bg-[#FFEBDD]/30 rounded-xl text-xs tracking-wider uppercase flex items-center gap-2"><ShoppingBag className="h-4 w-4" /> Meus Pedidos</button>
              <button onClick={() => setStage("GATEWAY")} className="w-full text-left px-3 py-2.5 text-red-700 hover:bg-red-50 rounded-xl text-xs tracking-wider uppercase font-medium mt-6">Sair da Conta</button>
            </div>

            {/* Main Interactive Configuration Panels layout container */}
            <div className="lg:col-span-3 space-y-6">
              
              <div className="bg-white/60 border border-[#482D1D]/10 rounded-2xl p-6 sm:p-8 shadow-sm space-y-6">
                <div>
                  <h1 className="text-lg font-normal tracking-wide uppercase mb-1">Minha Conta</h1>
                  <p className="text-xs text-gray-400 font-light">Confirme ou edite os seus dados cadastrais.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2 border-t border-[#482D1D]/5">
                  {/* Category data metrics Left */}
                  <div className="space-y-3.5">
                    <h3 className="text-[11px] font-semibold tracking-widest text-gray-400 uppercase flex items-center gap-2 mb-1"><FileText className="h-3.5 w-3.5" /> Dados Cadastrais</h3>
                    <div>
                      <p className="text-[10px] uppercase text-gray-400 font-medium">Nome completo</p>
                      <p className="text-xs text-[#482D1D] font-medium">{profile.fullName}</p>
                    </div>
                    <div>
                      <p className="text-[10px] uppercase text-gray-400 font-medium">Endereço de email</p>
                      <p className="text-xs text-gray-600">{profile.email}</p>
                    </div>
                    <div>
                      <p className="text-[10px] uppercase text-gray-400 font-medium">Telefone celular</p>
                      <p className="text-xs text-gray-600">{profile.mobile}</p>
                    </div>
                  </div>

                  {/* Category registration configurations metrics Right */}
                  <div className="space-y-3.5">
                    <h3 className="text-[11px] font-semibold tracking-widest text-gray-400 uppercase flex items-center gap-2 mb-1"><CheckSquare className="h-3.5 w-3.5" /> Tipo de Cadastro</h3>
                    <div>
                      <p className="text-[10px] uppercase text-gray-400 font-medium">Tipo de Pessoa jurídica / física</p>
                      <p className="text-xs text-[#482D1D] font-medium">Pessoa Física</p>
                    </div>
                    <div>
                      <p className="text-[10px] uppercase text-gray-400 font-medium">Documento de identificação (CPF)</p>
                      <p className="text-xs text-gray-600">{profile.taxId}</p>
                    </div>
                  </div>
                </div>

                {/* Primary Destination Location block wrapper */}
                <div className="bg-[#FFEBDD]/30 border border-[#482D1D]/5 rounded-xl p-5 mt-4">
                  <h3 className="text-[11px] font-semibold tracking-widest text-gray-400 uppercase flex items-center gap-2 mb-3"><MapPin className="h-3.5 w-3.5" /> Endereço Principal</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                    <div>
                      <p className="text-[10px] uppercase text-gray-400 mb-0.5 font-medium">Logradouro / Rua</p>
                      <p className="text-gray-700 font-light">{profile.street}</p>
                    </div>
                    <div>
                      <p className="text-[10px] uppercase text-gray-400 mb-0.5 font-medium">Bairro / Região</p>
                      <p className="text-gray-700 font-light">{profile.neighborhood}</p>
                    </div>
                    <div>
                      <p className="text-[10px] uppercase text-gray-400 mb-0.5 font-medium">Cidade / UF</p>
                      <p className="text-gray-700 font-light">{profile.city} / {profile.state}</p>
                    </div>
                    <div>
                      <p className="text-[10px] uppercase text-gray-400 mb-0.5 font-medium">CEP postal</p>
                      <p className="text-gray-700 font-light">{profile.zipCode}</p>
                    </div>
                  </div>
                </div>

                <div className="flex justify-end gap-3 pt-2">
                  <button type="button" onClick={() => setStage("REGISTRATION")} className="px-5 py-2 border border-[#482D1D]/20 text-[#482D1D] text-[10px] uppercase font-medium rounded-xl hover:bg-[#FFEBDD]/20 tracking-wider transition-colors">Editar dados cadastrais</button>
                </div>
              </div>

            </div>

          </div>
        )}

      </div>
    </main>
  );
}