"use client";
import { useState } from 'react'; 
import { Button } from  '@/components/ui/button';
import { Phone, MessageCircle, Clock, MapPin, Mail, Brush, ChevronRight, ChevronLeft, Send, } from "lucide-react"; 
export default function HomePage() {
  // -- SLIDER AYARLARI BAŞLANGIÇ --
  const [currentSlide, setCurrentSlide] = useState(0);
  // Gösterilecek içerikler (İlk sırada video var, sonrakiler resim)
  const slides = [
    {
      id: 1,  
      src: '/makeup.gif'
    },
    {
      id: 2, 
      src: 'https://cdn1.treatwell.net/images/view/v2.i5059481.w1080.h720.xF2EAA46A/'
    },
    {
      id: 3,
      src: 'https://images.unsplash.com/photo-1522337660859-02fbefca4702?q=80&w=2069&auto=format&fit=crop'
    }
  ];
    // İleri gitme fonksiyonu
    const nextSlide = () => {
    setCurrentSlide((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
  };
  // Geri gitme fonksiyonu
  const prevSlide = () => {
    setCurrentSlide((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  };
    // -- SLIDER AYARLARI BİTİŞ --
  
  return (
    <main className="min-h-screen bg-[#FFF0F5]">
      {/* kodlar buraya gelecek */}
    <header className="sticky top-0 z-50 bg-[#F8F4FF]/5 backdrop-blur-md  border-b ">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
      {/* içerik buraya gelecek */}  
          
         {/* sol taraftaki logo */}  
    <div className="flex items-center gap-3">
      {/* logo fotosu*/}
      <img src="/logo.jpeg" alt="BeautySecret Logo" className="h-14 w-auto object-contain rounded-full"/>
    
     {/* Site ismi */}
     <h1 className="text-xl font-bold text-purple-900">
      BeautySecret
     </h1>
     </div>

     {/* ortadaki ana sayfa*/}
     <button 
     onClick={()=> window.scrollTo({ top: 0, behavior: 'smooth'})} 
     className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
     <span className="font-bold shadow-md text-lg bg-slate-00/80  px-6 py-2 rounded-full text-slate-800 cursor-pointer ">
      Ana Sayfa
     </span>
      </button>
     </div>
     

    </header>
    
    {/* HERO (KAPAK) BÖLÜMÜ */}
      <section className="bg-rose-50 py-24">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-12 items-center
         relative z-10">
          {/* Başlık */}
          <div className="text-left space-y-6">
          <h2 className="text-5xl font-bold text-slate-900 mb-6 leading-tight">
          Doğal Güzelliğinizi <span className="text-rose-600">Keşfedin</span>
          </h2>
          {/* Açıklama Yazısı */}
          <p className="text-xl text-slate-600 mb-10">
           BeautySecret ile doğal güzelliğe sahip olun. 
          </p>
          {/* Randevu */}
          {/* Randevu Formu (Düzeltilmiş) */}
          <div className="bg-cyan-500 p-6 rounded-3xl shadow-2xl border border-cyan-500/30 mt-8 relative overflow-hidden group w-full">
            
            {/* Arka Plan Süsü */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
            
            {/* 1. ÜST KISIM: İkon ve Başlık (Yan Yana) */}
            <div className="flex items-center gap-4 mb-6 relative z-10">
              <div className="bg-rose-300 p-3 rounded-full text-white shadow-lg shadow-rose-300/30 shrink-0 group-hover:scale-110 transition duration-300">Hemen Randevu Oluştur</div>
              
            
            
            
            {/* 2. ALT KISIM: Form ve Buton */}
            <div className="space-y-4 relative z-10">
              
              {/* Ad Soyad */}
              <div>
                <label className="block text-sm font-medium text-cyan-100 mb-1 ml-1">Ad Soyad</label>
                <input type="text" placeholder="İsminiz" className="w-full bg-black/20 border border-cyan-400/30 rounded-xl p-3 text-white placeholder-cyan-200/50 focus:outline-none focus:border-rose-400 focus:bg-black/30 transition" />
              </div>

              {/* Telefon */}
              <div>
                <label className="block text-sm font-medium text-cyan-100 mb-1 ml-1">Telefon Numarası</label>
                <input type="tel" placeholder="05XX XXX XX XX" className="w-full bg-black/20 border border-cyan-400/30 rounded-xl p-3 text-white placeholder-cyan-200/50 focus:outline-none focus:border-rose-400 focus:bg-black/30 transition" />
              </div>

              {/* Mesaj */}
              <div>
                <label className="block text-sm font-medium text-cyan-100 mb-1 ml-1">Mesajınız</label>
                <textarea rows="3" placeholder="Hangi işlem hakkında bilgi almak istersiniz?" className="w-full bg-black/20 border border-cyan-400/30 rounded-xl p-3 text-white placeholder-cyan-200/50 focus:outline-none focus:border-rose-400 focus:bg-black/30 transition resize-none"></textarea>
              </div>

              {/* Buton */}
              <button className="w-full bg-rose-500 hover:bg-rose-600 text-white font-bold py-3 rounded-xl transition shadow-lg flex items-center justify-center gap-2">
                <span>Gönder</span>
                <Send size={18} className="-rotate-45" />
              </button>

            </div>
          </div>
          </div>
          {/* SAĞ TARAF: Video/Resim Slider */}
          <div className="relative">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white  bg-black">
              {/* SLIDE İÇERİKLERİ */ }
              <img
              key={slides[currentSlide].id}
              src={slides[currentSlide].src}
              alt="Slider Image"
              className={`w-full h-full transition duration-500 ${
                currentSlide === 0 ? 'object-contain bg-rose-50' : 'object-cover'
              }`}/>
            
              {/* --- OK TUŞLARI --- */}
              
              {/* SOL OK (Geri Git) */}
              <button 
                onClick={prevSlide}
                className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/90 p-3 rounded-full hover:bg-white text-rose-600 shadow-lg transition z-20"
              >
                <ChevronLeft size={24} />
              </button>

              {/* SAĞ OK (İleri Git) */}
              <button 
                onClick={nextSlide}
                className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/90 p-3 rounded-full hover:bg-white text-rose-600 shadow-lg transition z-20"
              >
                <ChevronRight size={24} />
              </button>           
            </div>
            {/* Arkadaki Pembe Dekoratif Gölge */}
            <div className="absolute -z-10 top-4 -right-4 w-full h-full bg-rose-200 rounded-3xl"></div>
          </div>
        </div>
      </div>
      </section>  
      {/* HİZMETLER BÖLÜMÜ */}
      <section className="py-20 px-6 max-w-7xl mx-auto">
       {/* YENİ EKLENECEK KISIM (Gölgeli Kart Başlık) */}
        <div className="flex justify-center mb-16">
          <div className="bg-rose-300 text-white px-10 py-5 rounded-xl text-xl md:text-2xl font-bold shadow-2xl border border-rose-950  tracking-wide ">
         Cildinize Özel Bakım Hizmetlerimiz </div> 
        </div>
        {/* KARTLAR (GRID SİSTEMİ) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Kart 1: Cilt Bakımı */}
          <div className="bg-white p-6 rounded-2xl shadow-sm hover:shadow-xl transition border border-rose-100 text-center">
          <div className="bg-rose-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
            <Brush className="text-rose-600 h-8 w-8" />
          </div>
          <h4 className="text-xl font-bold text-slate-800 mb-2">Cilt Bakımı</h4>
          <p className="text-slate-500">Hydrafacial ve organik maskelerle cildiniz nefes alsın.</p>  
          </div>
          {/* Kart 2: Lazer Epilasyon */}
          <div className="bg-white  p-6 rounded-2xl shadow-sm hover:shadow-xl transition border border-rose-100 text-center">
            <div className="bg-rose-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <Clock className="text-rose-600 h-8 w-8" /> 
              </div>
              <h4 className="text-xl font-bold text-slate-800 mb-2">Lazer Epilasyonu</h4>
              <p className="text-slate-500">Son teknoloji cihazlarla istenmeyen tüylere kalıcı çözüm</p>
              </div>
              {/* Kart 3: Kalıcı Makyaj */}
              <div className="bg-white p-6 rounded-2xl shadow-sm hover:shadow-xl transition border border-rose-100 text-center">
                <div className="bg-rose-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <MessageCircle className="text-rose-600 h-8 w-8" />
                  </div>
                  <h4 className="text-xl font-bold text-slate-800 mb-2">Kalıcı Makyaj</h4>
                  <p className="text-slate-500">Microblading ve dudak renklendirme ile her zaman hazır olun</p>

                </div>
        </div>
      </section>

      {/* FOOTER (ALT BİLGİ) - Sıkı ve Kompakt Tasarım */}
      <footer className="bg-slate-900 text-white pt-10 pb-6 border-t border-slate-800 text-sm">
        
        {/* Ana Kapsayıcı: 4 Sütunlu Yapı */}
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          
          {/* --- 1. SÜTUN: Marka, Tanıtım ve İletişim (HEPSİ BURADA) --- */}
          <div className="flex flex-col gap-4">
            
            {/* Logo ve İsim */}
            <div className="flex items-center gap-2">
              <img src="/logo.jpeg" alt="Logo" className="h-10 w-10 rounded-full border border-slate-600"/>
              <span className="text-xl font-bold text-rose-400">BeautySecret</span>
            </div>

            {/* Açıklama */}
            <p className="text-slate-400 leading-relaxed text-xs">
              İstanbul'da 10+ yıllık tecrübe ile profesyonel güzellik hizmetleri. 
              Hijyenik ortam ve uzman kadro.
            </p>

            {/* İletişim Bilgileri (Samsa Tesisat gibi alt alta) */}
            <div className="flex flex-col gap-2 mt-2">
              <a href="mailto:info@beautysecret.com" className="flex items-center gap-2 text-slate-400 hover:text-white transition">
                <Mail className="h-4 w-4 text-rose-500" />
                info@beautysecret.com
              </a>
              <a href="tel:+905092934451" className="flex items-center gap-2 text-slate-400 hover:text-white transition">
                <Phone className="h-4 w-4 text-rose-500" />
                +90 509 293 44 51
              </a>
              <div className="flex items-start gap-2 text-slate-400">
                <MapPin className="h-4 w-4 text-rose-500 shrink-0" />
                <span>Bağdat Cd. No:12, İstanbul</span>
              </div>
            </div>
          </div>

          {/* --- 2. SÜTUN: HİZMETLER --- */}
          <div>
            <h3 className="font-bold text-white mb-4">Hizmetler</h3>
            <ul className="flex flex-col gap-2 text-slate-400">
              <li><a href="#" className="hover:text-white transition">Cilt Bakımı</a></li>
              <li><a href="#" className="hover:text-white transition">Lazer Epilasyon</a></li>
              <li><a href="#" className="hover:text-white transition">Kalıcı Makyaj</a></li>
              <li><a href="#" className="hover:text-white transition">İpek Kirpik</a></li>
              <li><a href="#" className="hover:text-white transition">Bölgesel İncelme</a></li>
            </ul>
          </div>

          {/* --- 3. SÜTUN: KURUMSAL --- */}
          <div>
            <h3 className="font-bold text-white mb-4">Kurumsal</h3>
            <ul className="flex flex-col gap-2 text-slate-400">
              <li><a href="#" className="hover:text-white transition">Hakkımızda</a></li>
              <li><a href="#" className="hover:text-white transition">Ekibimiz</a></li>
              <li><a href="#" className="hover:text-white transition">Fiyat Listesi</a></li>
            </ul>
          </div>

          {/* --- 4. SÜTUN: YASAL --- */}
          <div>
            <h3 className="font-bold text-white mb-4">Yasal</h3>
            <ul className="flex flex-col gap-2 text-slate-400">
              <li><a href="#" className="hover:text-white transition">Gizlilik Politikası</a></li>
              <li><a href="#" className="hover:text-white transition">KVKK Aydınlatma</a></li>
              <li><a href="#" className="hover:text-white transition">Çerez Politikası</a></li>
              <li><a href="#" className="hover:text-white transition">Sık Sorulan Sorular</a></li>
            </ul>
          </div>

        </div>

        {/* Alt Çizgi ve Telif */}
        <div className="border-t border-slate-800 mt-10 pt-6 text-center text-xs text-slate-500">
          © 2016 BeautySecret. Tüm hakları saklıdır.
        </div>
      </footer>
      <a 
     href="https://wa.me/+905092934451"
     target="_blank"
     className="fixed bottom-10 right-8 z-9999 bg-green-500 text-white p-4 rounded-full shadow-2xl hover:bg-green-600 transition hover:scale-110  border-4 border-white">
    <Phone size={32} />
    </a>
      
    </main>
  );
}
