export default function Hero() {
    return `
    <!-- Hero Section -->
    <section class="hero">
        <div class="container hero-grid">
            <div class="hero-content">
                <div class="tagline">Lembaga Bahasa Inggris Profesional</div>
                <h1 class="hero-title">Kuasai Bahasa Inggris untuk Masa Depan yang Lebih Baik.</h1>
                <p class="hero-subtitle">
                    Tingkatkan kepercayaan diri Anda dalam berbicara Bahasa Inggris bersama pengajar bersertifikat. Solusi belajar privat yang dirancang khusus untuk kesuksesan akademik dan karir Anda.
                </p>
                <div class="hero-actions">
                    <a href="https://wa.me/6287770055999" onclick="return trackWA()" class="btn btn-primary btn-large">Konsultasi Gratis</a>
                    <a href="#program" class="btn btn-outline btn-large">Lihat Program</a>
                </div>
            </div>
            <div class="hero-image-wrapper">
                <!-- Using an educational placeholder image -->
                <img src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=800&q=80" alt="Students learning English" class="hero-img">
                <div class="hero-floating-card">
                    <div class="card-icon"><i class="fas fa-star"></i></div>
                    <div class="card-text">
                        <strong>4.9/5</strong>
                        <span>Rating Siswa</span>
                    </div>
                </div>
            </div>
        </div>
    </section>
    `;
}
