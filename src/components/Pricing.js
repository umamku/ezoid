export default function Pricing() {
    return `
    <!-- Biaya Kursus -->
    <section id="paket" class="section-padding bg-light">
        <div class="container">
            <div class="section-header text-center">
                <h2>Pilihan Paket Belajar</h2>
                <p>Investasi pendidikan yang terjangkau dengan hasil yang terukur.</p>
            </div>
            
            <div class="pricing-grid">
                <!-- Paket Dasar -->
                <div class="pricing-card">
                    <div class="pricing-header">
                        <h3>Starter Paket</h3>
                        <div class="price"><span>Rp</span> 400.000</div>
                        <p>Durasi: 4 Jam / Bulan</p>
                    </div>
                    <div class="pricing-body">
                        <ul>
                            <li><i class="fas fa-check"></i> Kurikulum Disesuaikan</li>
                            <li><i class="fas fa-check"></i> Jadwal Fleksibel</li>
                            <li><i class="fas fa-check"></i> Tutor Personal</li>
                        </ul>
                        <a href="https://wa.me/6287770055999" onclick="return trackWA()" class="btn btn-outline w-100">Daftar Starter</a>
                    </div>
                </div>

                <!-- Paket Populer -->
                <div class="pricing-card popular">
                    <div class="popular-badge">Paling Diminati</div>
                    <div class="pricing-header">
                        <h3>Intensive Paket</h3>
                        <div class="price"><span>Rp</span> 800.000</div>
                        <p>Durasi: 8 Jam / Bulan</p>
                    </div>
                    <div class="pricing-body">
                        <ul>
                            <li><i class="fas fa-check"></i> Semua fitur Starter</li>
                            <li><i class="fas fa-check"></i> Modul Pembelajaran Eksklusif</li>
                            <li><i class="fas fa-check"></i> Evaluasi Berkala (Progress Report)</li>
                            <li><i class="fas fa-check"></i> Prioritas Jadwal</li>
                        </ul>
                        <a href="https://wa.me/6287770055999" onclick="return trackWA()" class="btn btn-primary w-100">Daftar Intensive</a>
                    </div>
                </div>

                <!-- Paket Lengkap -->
                <div class="pricing-card">
                    <div class="pricing-header">
                        <h3>Mastery Paket</h3>
                        <div class="price"><span>Rp</span> 1.200.000</div>
                        <p>Durasi: 12 Jam / Bulan</p>
                    </div>
                    <div class="pricing-body">
                        <ul>
                            <li><i class="fas fa-check"></i> Semua fitur Intensive</li>
                            <li><i class="fas fa-check"></i> Akses Simulasi Ujian</li>
                            <li><i class="fas fa-check"></i> Review CV & Essay</li>
                            <li><i class="fas fa-check"></i> Sesi Speaking Club (Opsional)</li>
                        </ul>
                        <a href="https://wa.me/6287770055999" onclick="return trackWA()" class="btn btn-outline w-100">Daftar Mastery</a>
                    </div>
                </div>
            </div>
        </div>
    </section>
    `;
}
