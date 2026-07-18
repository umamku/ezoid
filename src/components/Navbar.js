export default function Navbar() {
    return `
    <!-- Topbar (Corporate Style) -->
    <div class="topbar">
        <div class="container topbar-inner">
            <div class="topbar-left">
                <span><i class="fas fa-envelope"></i> info@ezoid.id</span>
                <span><i class="fas fa-clock"></i> Layanan: 08.00 - 21.00 WIB</span>
            </div>
            <div class="topbar-right">
                <a href="#"><i class="fab fa-instagram"></i></a>
                <a href="#"><i class="fab fa-linkedin"></i></a>
                <a href="#"><i class="fab fa-youtube"></i></a>
            </div>
        </div>
    </div>

    <!-- Navigation -->
    <nav class="navbar">
        <div class="container nav-container">
            <a href="#" class="logo">EZOID<span class="dot">.</span></a>
            <div class="nav-links">
                <a href="#keunggulan">Mengapa Kami</a>
                <a href="#program">Program Belajar</a>
                <a href="#paket">Biaya Kursus</a>
                <a href="#faq">FAQ</a>
            </div>
            <a href="https://wa.me/6287770055999" onclick="return trackWA()" class="btn btn-primary nav-btn">Daftar Sekarang</a>
        </div>
    </nav>
    `;
}
