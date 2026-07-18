export default function Footer() {
    return `
    <!-- Final CTA -->
    <section class="cta-section">
        <div class="container cta-container">
            <h2>Ambil Langkah Pertama Anda Hari Ini.</h2>
            <p>Bergabunglah dengan ribuan siswa yang telah berhasil mencapai target Bahasa Inggris mereka bersama EZOID.</p>
            <div class="cta-buttons">
                <a href="https://wa.me/6287770055999" onclick="return trackWA()" class="btn btn-primary btn-large"><i class="fab fa-whatsapp"></i> Hubungi via WhatsApp</a>
            </div>
        </div>
    </section>

    <!-- Footer Corporate -->
    <footer class="footer">
        <div class="container">
            <div class="footer-grid">
                <div class="footer-col brand-col">
                    <h3>EZOID<span class="dot">.</span></h3>
                    <p>Lembaga privat Bahasa Inggris terdepan yang berdedikasi penuh untuk meningkatkan kapasitas global siswa melalui pendidikan berkualitas.</p>
                    <div class="social-links">
                        <a href="#"><i class="fab fa-instagram"></i></a>
                        <a href="#"><i class="fab fa-facebook-f"></i></a>
                        <a href="#"><i class="fab fa-linkedin-in"></i></a>
                    </div>
                </div>
                <div class="footer-col">
                    <h4>Navigasi</h4>
                    <a href="#keunggulan">Tentang Kami</a>
                    <a href="#program">Program Belajar</a>
                    <a href="#paket">Biaya Kursus</a>
                    <a href="#faq">Pertanyaan Umum</a>
                </div>
                <div class="footer-col">
                    <h4>Program</h4>
                    <a href="#">General English</a>
                    <a href="#">Business English</a>
                    <a href="#">TOEFL Preparation</a>
                    <a href="#">IELTS Preparation</a>
                </div>
                <div class="footer-col">
                    <h4>Kontak</h4>
                    <p><i class="fas fa-map-marker-alt"></i> Jakarta, Indonesia</p>
                    <p><i class="fas fa-phone-alt"></i> +62 877 7005 5999</p>
                    <p><i class="fas fa-envelope"></i> admin@ezoid.id</p>
                </div>
            </div>
            <div class="footer-bottom">
                <p>&copy; 2026 EZOID. All rights reserved.</p>
            </div>
        </div>
    </footer>

    <!-- Fixed WA Button -->
    <a href="https://wa.me/6287770055999" onclick="return trackWA()" class="fixed-wa" aria-label="Chat via WhatsApp">
        <i class="fab fa-whatsapp"></i>
    </a>
    `;
}
