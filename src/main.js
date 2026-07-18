import './style.css';
import Navbar from './components/Navbar.js';
import Hero from './components/Hero.js';
import TrustBanner from './components/TrustBanner.js';
import Features from './components/Features.js';
import Programs from './components/Programs.js';
import Pricing from './components/Pricing.js';
import FaqTesti from './components/FaqTesti.js';
import Footer from './components/Footer.js';

document.querySelector('#app').innerHTML = `
  ${Navbar()}
  ${Hero()}
  ${TrustBanner()}
  ${Features()}
  ${Programs()}
  ${Pricing()}
  ${FaqTesti()}
  ${Footer()}
`;

// Post-render scripts
const navbar = document.querySelector('.navbar');
if (navbar) {
    window.addEventListener('scroll', () => {
        if (window.scrollY > 40) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
}

window.trackWA = function() {
    fetch("/api/wa")
    .then(()=>{
        console.log("WA Today tercatat");
    })
    .catch(()=>{
        console.log("Gagal mencatat WA");
    });
    return true;
};
