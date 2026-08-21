import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Bot, Sparkles, Send, User, Copy, Check, MessageSquare, ShieldCheck, ArrowRight, Brain, Lightbulb } from 'lucide-react';

export default function AIMentorModal({ isOpen, onClose, userScores, diagnosis, metadata }) {
  const [messages, setMessages] = useState([]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [copiedIndex, setCopiedIndex] = useState(null);
  const messagesEndRef = useRef(null);

  // Initialize initial welcoming message with user context
  useEffect(() => {
    if (!isOpen) return;

    const initialGreeting = {
      id: 'msg_welcome',
      sender: 'ai',
      text: `Olá! Sou o **Mentor IA NR1pro**, seu assistente especializado em Psicologia do Trabalho, Mediação de Conflitos e Diretrizes da **NR-1 / GRO**.

Analisei seu diagnóstico atual: **${diagnosis?.title || 'Avaliação Psicossocial'}** com **${userScores?.synchronyIndex || 50}% de Sincronia Global**.

Como posso orientar você hoje? Você pode me perguntar sobre como dialogar com sua liderança, como proteger seus horários de descanso ou como estruturar metas sustentáveis.`,
      timestamp: new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })
    };

    setMessages([initialGreeting]);
  }, [isOpen, diagnosis, userScores]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const quickPrompts = [
    {
      label: '🗣️ Como falar com meu líder sobre sobrecarga?',
      prompt: 'Como posso abordar meu líder para pedir redistribuição de tarefas sem parecer que estou reclamando?'
    },
    {
      label: '🌙 O que a NR-1 diz sobre mensagens à noite?',
      prompt: 'Recebo mensagens e e-mails de trabalho fora do horário. O que a legislação (CLT e NR-1) orienta sobre isso?'
    },
    {
      label: '🎯 Como criar um PDI de carreira sustentável?',
      prompt: 'Gostaria de criar um Plano de Desenvolvimento Individual (PDI) alinhado aos meus pontos fortes para não me esgotar.'
    },
    {
      label: '⚡ Sinto ansiedade ao abrir o e-mail pela manhã',
      prompt: 'Tenho sentido aperto no peito e ansiedade ao começar a jornada de trabalho. Que medidas práticas posso tomar?'
    }
  ];

  const handleSend = (textToSend) => {
    const text = textToSend || inputValue;
    if (!text.trim()) return;

    const userMsg = {
      id: `msg_${Date.now()}`,
      sender: 'user',
      text,
      timestamp: new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMsg]);
    setInputValue('');
    setIsTyping(true);

    // Generate Contextual AI Response
    setTimeout(() => {
      const aiReply = generateAIResponse(text, userScores, metadata);
      setMessages(prev => [
        ...prev,
        {
          id: `msg_ai_${Date.now()}`,
          sender: 'ai',
          text: aiReply,
          timestamp: new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })
        }
      ]);
      setIsTyping(false);
    }, 900);
  };

  const handleCopy = (text, idx) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(idx);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 md:p-6 bg-black/85 backdrop-blur-xl">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 15 }}
          transition={{ duration: 0.25 }}
          className="relative w-full max-w-3xl rounded-3xl bg-[#091129] border border-purple-500/30 shadow-[0_0_60px_rgba(168,85,247,0.25)] flex flex-col h-[85vh] max-h-[720px] overflow-hidden"
        >
          {/* Top glow line */}
          <div className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-purple-400 to-transparent" />

          {/* Header */}
          <div className="flex items-center justify-between p-4 sm:p-5 border-b border-white/10 bg-slate-900/60 shrink-0">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-2xl bg-gradient-to-tr from-purple-500/20 to-cyan-500/20 border border-purple-500/40 text-purple-300">
                <Bot className="w-5 h-5 sm:w-6 sm:h-6 animate-pulse" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="text-base sm:text-lg font-bold font-display text-white">
                    Mentor IA NR1pro
                  </h3>
                  <span className="text-[9px] uppercase font-mono font-bold px-2 py-0.5 rounded-full bg-purple-500/15 text-purple-300 border border-purple-500/30">
                    Consultor 24/7
                  </span>
                </div>
                <p className="text-[10.5px] sm:text-[11px] text-slate-400">
                  Respostas baseadas em Comunicação Não-Violenta (CNV) e Legislação NR-1 (GRO)
                </p>
              </div>
            </div>

            <button
              onClick={onClose}
              className="p-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-slate-400 hover:text-white transition-all cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Messages Area */}
          <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-4">
            {messages.map((msg, idx) => {
              const isAi = msg.sender === 'ai';

              return (
                <motion.div
                  key={msg.id || idx}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex gap-3 ${isAi ? 'justify-start' : 'justify-end'}`}
                >
                  {isAi && (
                    <div className="w-8 h-8 rounded-xl bg-purple-500/20 border border-purple-500/40 flex items-center justify-center text-purple-300 shrink-0 mt-1">
                      <Sparkles className="w-4 h-4" />
                    </div>
                  )}

                  <div className={`max-w-[85%] rounded-2xl p-3.5 sm:p-4 text-xs sm:text-sm leading-relaxed ${
                    isAi
                      ? 'bg-slate-900/90 border border-white/10 text-slate-200 shadow-sm'
                      : 'bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-medium shadow-md'
                  }`}>
                    <div className="whitespace-pre-wrap">
                      {msg.text.split('\n').map((line, i) => (
                        <p key={i} className={line.startsWith('•') ? 'ml-2 my-0.5' : 'my-1'}>
                          {line}
                        </p>
                      ))}
                    </div>

                    <div className="mt-2 pt-1 border-t border-white/5 flex items-center justify-between text-[10px] text-slate-400">
                      <span>{msg.timestamp}</span>
                      {isAi && (
                        <button
                          onClick={() => handleCopy(msg.text, idx)}
                          className="flex items-center gap-1 hover:text-white transition-colors cursor-pointer"
                        >
                          {copiedIndex === idx ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                          <span>{copiedIndex === idx ? 'Copiado!' : 'Copiar'}</span>
                        </button>
                      )}
                    </div>
                  </div>

                  {!isAi && (
                    <div className="w-8 h-8 rounded-xl bg-cyan-500/20 border border-cyan-500/40 flex items-center justify-center text-cyan-300 shrink-0 mt-1">
                      <User className="w-4 h-4" />
                    </div>
                  )}
                </motion.div>
              );
            })}

            {isTyping && (
              <div className="flex items-center gap-2 text-xs text-purple-300 font-mono bg-purple-500/10 border border-purple-500/20 p-2.5 rounded-xl max-w-[200px]">
                <Sparkles className="w-3.5 h-3.5 animate-spin" />
                <span>Mentor IA analisando...</span>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Quick Prompts Bar */}
          <div className="p-2 sm:p-3 border-t border-white/10 bg-slate-950/60 overflow-x-auto flex items-center gap-2">
            <span className="text-[10px] uppercase font-bold text-slate-500 flex items-center gap-1 shrink-0 px-1">
              <Lightbulb className="w-3 h-3 text-amber-400" /> Sugestões:
            </span>
            {quickPrompts.map((item, idx) => (
              <button
                key={idx}
                onClick={() => handleSend(item.prompt)}
                className="px-2.5 py-1.5 rounded-xl bg-white/5 hover:bg-purple-500/20 border border-white/10 hover:border-purple-500/40 text-[11px] text-slate-300 hover:text-white transition-all cursor-pointer whitespace-nowrap shrink-0"
              >
                {item.label}
              </button>
            ))}
          </div>

          {/* Input Box */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSend();
            }}
            className="p-3 sm:p-4 bg-slate-900/90 border-t border-white/10 flex items-center gap-2 shrink-0"
          >
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="Digite sua dúvida de carreira, liderança ou bem-estar..."
              className="flex-1 px-4 py-2.5 rounded-xl bg-slate-950/80 border border-white/15 text-white text-xs sm:text-sm focus:border-purple-400 focus:outline-none placeholder:text-slate-500"
            />
            <button
              type="submit"
              disabled={!inputValue.trim()}
              className="p-2.5 rounded-xl bg-gradient-to-r from-purple-500 to-indigo-600 hover:from-purple-400 hover:to-indigo-500 text-white transition-all disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer shrink-0"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}

// Algorithmic Knowledge Engine for AI Mentor
function generateAIResponse(prompt, userScores, metadata) {
  const p = prompt.toLowerCase();
  const synchrony = userScores?.synchronyIndex || 50;

  if (p.includes('líder') || p.includes('gestor') || p.includes('chefe') || p.includes('sobrecarga')) {
    return `Para conversar com seu gestor com máxima eficácia e sem atrito, utilize o método de **Comunicação Construtiva Factual**:

1. **Evite adjetivos emocionais** (ex: não diga apenas *"estou sobrecarregado"*).
2. **Apresente dados factuais**:
   • *"Atualmente, estou com 5 entregas com prazos para esta semana (Demandas A, B, C, D e E)."*
3. **Faça uma proposta de priorização compartilhada**:
   • *"Para garantirmos a excelência técnica sem risco de retrabalho, qual dessas você prefere que seja a prioridade máxima número 1?"*
4. **Acordo de Reavaliação**:
   • *"Podemos pactuar a entrega da Demanda A hoje e postergarmos a B para quinta-feira?"*

💡 *Fundamento NR-1:* A gestão de riscos ocupacionais recomenda que prazos sejam alinhados à capacidade operacional da equipe.`;
  }

  if (p.includes('noite') || p.includes('horário') || p.includes('whatsapp') || p.includes('desconexão') || p.includes('fora do expediente')) {
    return `Sobre mensagens e contatos fora da jornada de trabalho:

• **Legislação Trabalhista (CLT Art. 66/67):** Você tem direito a no mínimo 11 horas de repouso contínuo entre jornadas diárias.
• **Diretriz NR-1 (GRO):** A solicitação crônica de atenção fora do expediente sem escala formal de sobreaviso constitui fator de risco ergonômico e psicossocial.

**Como agir de forma elegante:**
1. Desative as notificações de aplicativos corporativos ao bater o ponto.
2. Defina uma mensagem de status automática: *"Respondo a partir das 08h30 no início do expediente."*
3. Se houver insistência, agende 10 minutos com o RH ou gestor para alinhar o protocolo oficial de urgências da empresa.`;
  }

  if (p.includes('ansiedade') || p.includes('aperto') || p.includes('peito') || p.includes('taquicardia') || p.includes('manhã')) {
    return `Sintomas como aperto no peito e taquicardia ao iniciar o expediente são sinais claros de **hiperativação do sistema nervoso simpático** (estresse pré-antecipatório).

**3 Ações Imediatas de Proteção:**
1. **Pausa de 3 Minutos com Respiração 4-7-8:** Use a *Cápsula de Descompressão* aqui no app para normalizar os batimentos cardíacos.
2. **Ritual dos Primeiros 15 Minutos:** Não abra os e-mails ou mensagens logo no primeiro minuto. Tome um copo de água, organize a lista de tarefas no papel e escolha apenas 1 tarefa para começar.
3. **Avaliação Médica:** Caso esses sintomas persistam por mais de 2 semanas, agende uma consulta com um médico ou psicólogo para avaliação de estresse ocupacional.`;
  }

  if (p.includes('pdi') || p.includes('carreira') || p.includes('metas') || p.includes('propósito')) {
    return `Um **Plano de Desenvolvimento Individual (PDI) Sustentável** equilibra crescimento com saúde mental:

• **Pilar 1 (Ponto Forte Principal):** Escolha 1 competência em que você já se destaca para aprimorar ainda mais.
• **Pilar 2 (Gargalo de Energia):** Identifique qual tarefa atual consome mais sua energia e trace um plano para automatizá-la ou delegá-la.
• **Pilar 3 (Meta de 6 Meses):** Defina 1 projeto estratégico que aumente sua visibilidade na empresa com apoio da liderança.
• **Pilar 4 (Proteção Pessoal):** Estabeleça um limite inegociável de bem-estar (ex: praticar atividade física 3x na semana).`;
  }

  return `Com base na sua Sincronia de **${synchrony}%** e nas diretrizes da NR-1, recomendo focar na estruturação da sua rotina diária em blocos protegidos de trabalho, com pausas estratégicas de 5 minutos a cada hora.

Como posso aprofundar essa orientação para você? Pode perguntar sobre conversas com a liderança, direitos trabalhistas ou estratégias de produtividade saudável.`;
}
