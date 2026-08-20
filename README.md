# 🛡️ NR1pro by Luciano — Sistema Especialista de Autoavaliação de Riscos Psicossociais & GRO (NR-1)

> **NR1pro by Luciano** é uma aplicação web conceitual, arrojada e de alto padrão estético (*Glassmorphism & Data Art*) desenvolvida para mapeamento e autoavaliação aprofundada de saúde mental, clima organizacional e riscos psicossociais, em estrita conformidade com o **Gerenciamento de Riscos Ocupacionais (GRO)** exigido pela **Norma Regulamentadora NR-1 (Portaria MTP 4.219)**.

---

## 🌟 Arquitetura & Principais Funcionalidades

1. **Jornada Científica em 16 Dimensões (Matriz Balanceada 4x4)**:
   - **Pilar A — Demandas & Carga Mental (4 questões)**: Ritmo inatingível, desconexão noturna, sobrecarga emocional/interrupções e clareza de papéis.
   - **Pilar B — Autonomia, Controle & Recursos (4 questões)**: Domínio sobre métodos/tempo, margem de decisão/voz ativa, adequação de recursos/ferramentas e flexibilidade de pausas/jornada.
   - **Pilar C — Relacionamentos, Apoio & Segurança Psicológica (4 questões)**: Suporte da chefia imediata, segurança psicológica, cultura de reconhecimento/ausência de hostilidade e transparência/justiça organizacional.
   - **Pilar D — Expectativa, Propósito, Felicidade & Vida (4 questões)**: Trajetória vs. expectativas de 2 anos, conexão com propósito de vida, entusiasmo com o futuro e sustentabilidade entre vida pessoal e saúde física.

2. **Matriz Oficial de Risco GRO / PGR (NR-1 Item 1.5.4.4.2)**:
   - Graduação técnica regulamentar de risco (Trivial, Tolerável, Moderado, Substancial, Intolerável) com indicação do prazo regulamentar de ação (Imediato em 48h, 30 dias ou monitoramento contínuo).

3. **Roteiro de Diálogo Estruturado com a Liderança (Script 1-on-1 & CNV)**:
   - Scripts prontos para reuniões 1-on-1, mensagens de convite e guia "O que Falar vs. Evitar" baseado em Comunicação Não-Violenta e fundamentação na NR-1.

4. **Simulador de Alavancas de Mudança ("E se eu ajustar...?")**:
   - Simulador interativo onde o colaborador ajusta cortes de sobrecarga, aumentos de autonomia e apoio para visualizar em tempo real a projeção da sua nova sincronia e o amortecimento do estresse.

5. **Rastreador de Sinais Somáticos do Corpo (Psicofisiologia Ocupacional)**:
   - Checklist de fadiga biológica (distúrbios do sono, tensão muscular, névoa mental, taquicardia) cruzado com a avaliação cognitiva.

6. **Guia Rápido de Direitos e Proteções da NR-1 & Portaria MTP 4.219**:
   - Central interativa de dúvidas legais sobre direito à desconexão, canais de denúncia da CIPA+A e prevenção de assédio.

7. **Visualização Avançada "Data Art"**:
   - **Gráfico Radar Translúcido (4 Pilares NR-1)**: Comparação dinâmica entre **Você**, a **Média Geral** e o **Padrão Ideal GRO**.
   - **Termômetro de Sincronia & Felicidade**: Gauge circular pulsante com gradientes dinâmicos de alerta e severidade.
   - **"Onde você está no Universo" (Mapa Estelar / Scatter Plot)**: Mapa galáctico interativo com centenas de profissionais anônimos.
   - **Cards de Benchmarking Anônimo**: Percentis dinâmicos em tempo real com deltas estatísticos e cohortes setoriais.
   - **Plano de Ação Acionável (3 Diretrizes GRO / PDI)**: Recomendações práticas e personalizadas com base na matriz de cruzamento.

---

## 🏛️ Matriz dos 4 Pilares & 16 Questões da NR-1

| Pilar | Dimensão / Questão | Referência Técnica |
| :--- | :--- | :--- |
| **A: Demandas e Carga Mental** | **Q1:** Ritmo de Trabalho & Prazos | NR-1 GRO 1.5.3 (Cargas Cognitivas) |
| | **Q2:** Desconexão & Recuperação Noturna | Fator de Recuperação Psicofisiológica |
| | **Q3:** Sobrecarga Emocional & Interrupções | NR-1 1.5.3.2 (Fragmentação de Foco) |
| | **Q4:** Clareza de Papel & Diretrizes | Prevenção de Ambiguidade de Metas |
| **B: Autonomia e Recursos** | **Q5:** Autonomia de Processo & Ritmo | NR-1 GRO 1.5.4 (Modelo Karasek) |
| | **Q6:** Margem de Decisão & Voz Ativa | Agência e Participação Decisória |
| | **Q7:** Recursos, Ferramentas & Treinamento | NR-1 Item 1.5.4.4 (Condições Meio) |
| | **Q8:** Flexibilidade de Tempo & Pausas | NR-1 / NR-17 (Pausas Ergonômicas) |
| **C: Relacionamentos e Apoio** | **Q9:** Suporte da Liderança Imediata | NR-1 GRO 1.5.5 (Suporte Social) |
| | **Q10:** Segurança Psicológica & Cooperação | Prevenção de Ambientes Tóxicos |
| | **Q11:** Reconhecimento & Não Hostilidade | NR-1 / Portaria MTP 4.219 (Assédio) |
| | **Q12:** Transparência & Justiça de Tratamento | Justiça Organizacional Distributiva |
| **D: Expectativa e Felicidade** | **Q13:** Trajetória vs. Expectativas | Dissonância Cognitiva de Carreira |
| | **Q14:** Conexão com Propósito de Vida | Fator Protetor de Resiliência |
| | **Q15:** Perspectiva de Futuro & Felicidade | Bem-estar Subjetivo Ocupacional |
| | **Q16:** Sustentabilidade de Vida & Saúde | NR-1 GRO / Saúde Integral |

---

## 🚀 Como Executar

### 1. Iniciar o Backend (FastAPI + SQLAlchemy)
```bash
cd backend
python run.py
```
*API rodando em `http://127.0.0.1:8000` (Docs Swagger em `/docs`).*

### 2. Iniciar o Frontend (React + Vite + Tailwind)
```bash
cd frontend
npm run dev
```
*Acesse `http://localhost:5173` ou pelo IP da sua rede `http://192.168.1.111:5173`.*
