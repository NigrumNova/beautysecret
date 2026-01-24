# BeautySecret - GitHub Deployment Workflow

## 📋 İçindekiler
1. [Proje Yapısı](#proje-yapısı)
2. [Geliştirme Ortamı Kurulumu](#geliştirme-ortamı-kurulumu)
3. [Yerel Geliştirme](#yerel-geliştirme)
4. [GitHub'a Push Etme](#githuba-push-etme)
5. [Deployment Seçenekleri](#deployment-seçenekleri)
6. [CI/CD Workflow](#cicd-workflow)
7. [Troubleshooting](#troubleshooting)

---

## Proje Yapısı

```
BeautySecret/
├── app/
│   ├── layout.js
│   ├── page.js
│   └── globals.css
├── components/
│   └── ui/
│       ├── button.jsx
│       ├── card.jsx
│       └── separator.jsx
├── lib/
│   └── utils.js
├── public/
│   ├── logo.jpeg
│   └── makeup.gif
├── package.json
├── next.config.mjs
├── postcss.config.mjs
├── jsconfig.json
└── eslint.config.mjs
```

---

## Geliştirme Ortamı Kurulumu

### Adım 1: Gerekli Yazılımlar
- **Node.js** (v18+): [nodejs.org](https://nodejs.org)
- **Git**: [git-scm.com](https://git-scm.com)
- **VS Code** (opsiyonel): [code.visualstudio.com](https://code.visualstudio.com)

### Adım 2: Projeyi Klonlama
```bash
git clone https://github.com/KULLANICI_ADI/BeautySecret.git
cd BeautySecret
```

### Adım 3: Bağımlılıkları Yükleme
```bash
npm install
```

### Adım 4: Ortam Değişkenleri (İhtiyaç Duyulursa)
`.env.local` dosyası oluşturun:
```
NEXT_PUBLIC_API_URL=http://localhost:3000
```

---

## Yerel Geliştirme

### Development Server Başlatma
```bash
npm run dev
```
- Browser'da açın: `http://localhost:3000`
- Değişiklikler otomatik olarak yenilenir (hot reload)

### Production Build Oluşturma
```bash
npm run build
npm run start
```

### Linting Kontrol
```bash
npm run lint
```

### Hızlı Geliştirme Döngüsü
1. Değişiklik yapın (`page.js`, `globals.css`, vb.)
2. Browser'da otomatik güncellemeyi görün
3. Test edin

---

## GitHub'a Push Etme

### Yerel Git Kurulumu (İlk Defa)
```bash
git config --global user.name "Adınız"
git config --global user.email "email@example.com"
```

### Değişiklikleri Commit Etme
```bash
# Tüm değişiklikleri stage'e al
git add .

# Commit oluştur
git commit -m "Açıklayıcı mesaj"

# Örnek commit mesajları:
# "feat: Yeni slider bileşeni eklendi"
# "fix: Form validation düzeltildi"
# "style: Tailwind sınıfları optimize edildi"
```

### GitHub'a Push Etme
```bash
git push origin main
```

### Branch ile Çalışma (İleri Seviye)
```bash
# Yeni branch oluştur
git checkout -b feature/yeni-ozellik

# Değişiklikler yap ve commit et
git add .
git commit -m "feat: Yeni özellik"

# GitHub'a push et
git push origin feature/yeni-ozellik

# Pull Request oluştur (GitHub web arayüzünde)
```

---

## Deployment Seçenekleri

### Option 1: Vercel (Önerilen - En Kolay)
**Avantajlar**: Next.js için en optimize, otomatik deployments, free tier

#### Kurulum:
1. [vercel.com](https://vercel.com) adresine gidin
2. GitHub hesabınız ile oturum açın
3. "New Project" → Repository seçin → "Deploy"
4. Otomatik olarak `main` branch'i izler

#### Yerleşik Ortam Değişkenleri:
```
NEXT_PUBLIC_API_URL=https://beautysecret.vercel.app
```

---

### Option 2: GitHub Pages
**Avantajlar**: Ücretsiz, GitHub entegrasyonu

#### Kurulum:
1. `next.config.mjs` dosyasını düzenleyin:
```javascript
/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  basePath: '/BeautySecret',
  assetPrefix: '/BeautySecret',
};

export default nextConfig;
```

2. `package.json` komutlarını güncelleyin:
```json
{
  "scripts": {
    "build": "next build && next export",
    "deploy": "npm run build && npx gh-pages -d out"
  }
}
```

3. Bağımlılık ekleyin:
```bash
npm install --save-dev gh-pages
```

4. Deploy edin:
```bash
npm run deploy
```

5. GitHub Settings → Pages → "gh-pages" branch'i seçin

---

### Option 3: Docker + Cloud Provider (AWS, GCP, Heroku)

#### Dockerfile Oluşturun:
```dockerfile
FROM node:18-alpine

WORKDIR /app

COPY package.json package-lock.json ./
RUN npm ci

COPY . .

RUN npm run build

EXPOSE 3000

CMD ["npm", "start"]
```

#### Build ve Push:
```bash
docker build -t beautysecret:latest .
docker run -p 3000:3000 beautysecret:latest
```

---

## CI/CD Workflow

### GitHub Actions ile Otomatik Testing ve Deployment

`.github/workflows/deploy.yml` dosyası oluşturun:

```yaml
name: CI/CD Pipeline

on:
  push:
    branches: [ main ]
  pull_request:
    branches: [ main ]

jobs:
  build:
    runs-on: ubuntu-latest
    
    steps:
    - uses: actions/checkout@v3
    
    - name: Node.js kurulumu
      uses: actions/setup-node@v3
      with:
        node-version: '18'
        cache: 'npm'
    
    - name: Bağımlılıkları yükle
      run: npm ci
    
    - name: Linting kontrol
      run: npm run lint
    
    - name: Build
      run: npm run build
    
    - name: Vercel'e deploy (opsiyonel)
      if: github.event_name == 'push' && github.ref == 'refs/heads/main'
      env:
        VERCEL_TOKEN: ${{ secrets.VERCEL_TOKEN }}
      run: npx vercel --prod --token $VERCEL_TOKEN
```

### Secrets Ekleme:
1. GitHub Repository → Settings → Secrets and variables
2. "New repository secret" → `VERCEL_TOKEN` ekle
3. Token'ı [vercel.com/account/tokens](https://vercel.com/account/tokens) adresinden alın

---

## Workflow Adımları Özeti

### 1️⃣ Yeni Özellik Geliştirirken
```bash
git checkout -b feature/ozellik-adi
npm run dev
# Kod yazın ve test edin
git add .
git commit -m "feat: Özellik açıklaması"
git push origin feature/ozellik-adi
```

### 2️⃣ Pull Request Oluştur
- GitHub.com adresine gidin
- "Compare & pull request" butonuna tıklayın
- Açıklama yazın ve submit edin

### 3️⃣ Review ve Merge
- CI/CD testleri otomatik çalışır
- Kimse review yapır (kendi projenizse siz)
- "Squash and merge" veya "Create a merge commit" seçin

### 4️⃣ Deployment Otomatik Başlar
- Ana branch'e merge olduğunda
- GitHub Actions workflow'u çalışır
- Vercel/GitHub Pages otomatik deploy eder

---

## Debugging ve Logs

### Yerel Hata Kontrol
```bash
npm run build  # Build hatalarını göster
npm run dev    # Development hatalarını göster
```

### GitHub Actions Logs
1. Repository → "Actions" tab
2. En son workflow'u seçin
3. "Logs" bölümünde hataları görün

### Vercel Logs
1. [vercel.com/dashboard](https://vercel.com/dashboard)
2. Projeyi seçin → "Deployments" tab
3. Deployment'ı seçin → "Logs" bölümü

---

## Troubleshooting

### ❌ "npm install" hatası
```bash
rm -rf node_modules package-lock.json
npm install
```

### ❌ Port 3000 kullanımda
```bash
npm run dev -- -p 3001
```

### ❌ Build hatası: "Module not found"
```bash
npm run build  # Hatayı tam görmek için
npm install    # Bağımlılıkları yeniden yükle
```

### ❌ Git authentication hatası
```bash
# SSH key oluştur
ssh-keygen -t ed25519 -C "email@example.com"

# GitHub'a ekle: Settings → SSH Keys
cat ~/.ssh/id_ed25519.pub
```

### ❌ "Permission denied" Vercel deploy'da
- Repository Settings → Secrets
- `VERCEL_TOKEN` doğru mu kontrol et
- Token'ı [vercel.com/account/tokens](https://vercel.com/account/tokens) adresinde refresh et

---

## Faydalı Komutlar Özeti

```bash
# Geliştirme
npm run dev          # Development server başlat
npm run build        # Production build oluştur
npm run start        # Production server başlat
npm run lint         # Kod kontrolü

# Git
git status           # Değişiklikleri göster
git log              # Commit geçmişi
git branch -a        # Tüm branches'i göster
git diff             # Değişiklikleri görüntüle
git revert HEAD      # Son commit'i geri al
```

---

## Kaynaklar

- [Next.js Dokumentasyon](https://nextjs.org/docs)
- [Vercel Deployment](https://vercel.com/docs)
- [GitHub Pages](https://pages.github.com)
- [Git Cheat Sheet](https://github.github.com/training-kit/downloads/github-git-cheat-sheet.pdf)

---

**Son Güncelleme**: Ocak 2026
