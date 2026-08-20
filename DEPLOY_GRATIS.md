# 🚀 Guia Passo a Passo: Como colocar o NR1pro Online Gratuitamente

Você pode colocar o **NR1pro by Luciano** online com um link público oficial (ex: `https://nr1pro-luciano.vercel.app`) de forma **100% gratuita**, com certificado SSL de segurança (`https://`) e alta velocidade.

---

## 🌟 Arquitetura Recomendada (100% Grátis)
- **Frontend (React + Vite)**: Hospedado na **[Vercel](https://vercel.com)** ou **[Netlify](https://netlify.com)** (gratuito e ilimitado).
- **Backend (Python + FastAPI)**: Hospedado no **[Render.com](https://render.com)** ou **[Koyeb](https://koyeb.com)** (gratuito).

---

## 📋 Passo 1: Subir o Projeto para o GitHub (2 minutos)

1. Crie uma conta gratuita em [github.com](https://github.com) se ainda não tiver.
2. Crie um novo repositório chamado `nr1pro`.
3. No terminal da sua máquina, dentro da pasta `c:\LIFE NEW 2026`:
   ```bash
   git init
   git add .
   git commit -m "Publicação NR1pro by Luciano"
   git branch -M main
   git remote add origin https://github.com/SEU-USUARIO/nr1pro.git
   git push -u origin main
   ```

---

## 🖥️ Passo 2: Hospedar o Backend Python no Render.com (Grátis)

1. Acesse [render.com](https://render.com) e faça login com seu GitHub.
2. Clique em **"New +"** -> **"Web Service"**.
3. Selecione o repositório `nr1pro` que você acabou de subir.
4. Preencha as configurações:
   - **Name**: `nr1pro-api`
   - **Root Directory**: `backend`
   - **Runtime**: `Python 3`
   - **Build Command**: `pip install -r requirements.txt`
   - **Start Command**: `uvicorn app.main:app --host 0.0.0.0 --port $PORT`
   - **Instance Type**: `Free`
5. Clique em **"Create Web Service"**.
6. Em cerca de 2 minutos, o Render gerará um link para a sua API, por exemplo:
   `https://nr1pro-api.onrender.com`

---

## ⚡ Passo 3: Hospedar o Frontend na Vercel (Grátis - 1 minuto)

1. Acesse [vercel.com](https://vercel.com) e faça login com seu GitHub.
2. Clique em **"Add New..."** -> **"Project"**.
3. Importe o repositório `nr1pro`.
4. Em **"Root Directory"**, clique em *Edit* e selecione a pasta `frontend`.
5. Em **"Environment Variables"** (Variáveis de Ambiente), adicione:
   - **Key (Nome)**: `VITE_API_URL`
   - **Value (Valor)**: `https://nr1pro-api.onrender.com/api/v1` *(coloque o link que o Render gerou no Passo 2)*
6. Clique em **"Deploy"**.

---

## 🎉 Pronto!
Em menos de 60 segundos, a Vercel gerará o seu link público seguro e oficial:
👉 **`https://nr1pro.vercel.app`** (ou qualquer nome personalizado que você escolher).

Qualquer pessoa, colaborador ou cliente em qualquer lugar do mundo poderá acessar pelo celular ou computador!
