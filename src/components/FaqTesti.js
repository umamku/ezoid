export default function FaqTesti() {
    return `
    <!-- Testimoni & FAQ side by side -->
    <section id="faq" class="section-padding">
        <div class="container dual-section">
            <div class="faq-wrapper">
                <div class="section-header">
                    <h2>FAQ</h2>
                    <p>Pertanyaan yang sering diajukan.</p>
                </div>
                <div class="accordion">
                    <div class="accordion-item">
                        <input type="checkbox" id="faq1" class="accordion-input">
                        <label for="faq1" class="accordion-header">EZOID itu apa? <i class="fas fa-chevron-down"></i></label>
                        <div class="accordion-content">
                            <p>EZOID adalah lembaga penyedia layanan privat Bahasa Inggris berdedikasi untuk pelajar, mahasiswa, dan umum dengan metode pembelajaran interaktif.</p>
                        </div>
                    </div>
                    <div class="accordion-item">
                        <input type="checkbox" id="faq2" class="accordion-input">
                        <label for="faq2" class="accordion-header">Apakah materi bisa disesuaikan? <i class="fas fa-chevron-down"></i></label>
                        <div class="accordion-content">
                            <p>Ya, materi kami mencakup grammar, speaking, reading, writing, hingga persiapan kerja dan sepenuhnya disesuaikan dengan tujuan awal Anda.</p>
                        </div>
                    </div>
                    <div class="accordion-item">
                        <input type="checkbox" id="faq3" class="accordion-input">
                        <label for="faq3" class="accordion-header">Berapa lama durasi setiap pertemuan? <i class="fas fa-chevron-down"></i></label>
                        <div class="accordion-content">
                            <p>Durasi sangat fleksibel. Umumnya sesi berlangsung 1,5 hingga 2 jam per pertemuan tergantung kesepakatan bersama tutor.</p>
                        </div>
                    </div>
                    <div class="accordion-item">
                        <input type="checkbox" id="faq4" class="accordion-input">
                        <label for="faq4" class="accordion-header">Apakah cocok untuk level Basic? <i class="fas fa-chevron-down"></i></label>
                        <div class="accordion-content">
                            <p>Sangat cocok. Kami melayani semua tingkatan, dari dasar (basic) hingga lanjutan (advanced) dengan pengajar yang sabar dan kompeten.</p>
                        </div>
                    </div>
                </div>
            </div>
            
            <div class="testimonial-wrapper">
                <div class="section-header">
                    <h2>Kisah Sukses</h2>
                    <p>Apa kata siswa kami?</p>
                </div>
                <div class="testi-card">
                    <div class="testi-quote">"Metode pengajaran EZOID sangat terstruktur dan mudah dipahami. Tutornya profesional dan jadwalnya sangat fleksibel untuk saya yang bekerja."</div>
                    <div class="testi-author">
                        <img src="https://ui-avatars.com/api/?name=Rina+A&background=0a2540&color=fff" alt="Rina">
                        <div>
                            <h4>Rina A.</h4>
                            <span>Karyawan Swasta</span>
                        </div>
                    </div>
                </div>
                <div class="testi-card mt-4">
                    <div class="testi-quote">"Skor TOEFL saya meningkat signifikan setelah mengikuti paket Intensive di EZOID. Sangat merekomendasikan tempat ini!"</div>
                    <div class="testi-author">
                        <img src="https://ui-avatars.com/api/?name=Budi+S&background=ffb703&color=fff" alt="Budi">
                        <div>
                            <h4>Budi S.</h4>
                            <span>Mahasiswa S2</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>
    `;
}
