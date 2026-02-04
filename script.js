/* --- CONFIG --- */
const VALID_USER = "E.Ipek";
const VALID_PASS = "1234";

document.addEventListener("DOMContentLoaded", () => {
    // Prüfen, auf welcher Seite wir sind
    const path = window.location.pathname;
    const isLoginPage = path.endsWith('index.html') || path.endsWith('/');

    // Auth Check für Unterseiten
    if (!isLoginPage) {
        if (sessionStorage.getItem('isLoggedIn') !== 'true') {
            window.location.href = 'index.html'; // Kick user out
        } else {
            initializeContent(); // Seite ist sicher, lade Inhalte
        }
    }

    // Animationen beim Scrollen aktivieren
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) entry.target.classList.add('visible');
        });
    });
    document.querySelectorAll('.card').forEach(el => observer.observe(el));
});

/* --- LOGIN SEQUENCE --- */
function performLogin() {
    const u = document.getElementById('username').value;
    const p = document.getElementById('password').value;
    const error = document.getElementById('error-txt');

    if (u === VALID_USER && p === VALID_PASS) {
        sessionStorage.setItem('isLoggedIn', 'true'); // Login merken
        error.textContent = "";
        
        // 1. Login weg, Loader zeigen
        document.getElementById('login-screen').style.display = 'none';
        const loader = document.getElementById('loader-screen');
        loader.style.display = 'flex';

        // 2. Langer Loader (5 Sekunden)
        setTimeout(() => {
            loader.style.display = 'none';
            startTransitionSequence();
        }, 5000); 

    } else {
        error.textContent = "Falsche Daten!";
        document.querySelector('.login-box').style.animation = 'none';
        setTimeout(() => document.querySelector('.login-box').style.animation = 'shake 0.3s', 10);
    }
}

function startTransitionSequence() {
    const overlay = document.getElementById('transition-overlay');
    overlay.style.display = 'flex'; // Overlay an (schwarz)
    overlay.style.opacity = '1';

    // Kurz warten im Dunkeln, dann GRÜNER BLITZ
    setTimeout(() => {
        overlay.classList.add('flash-green');
        
        // Wenn Blitz vorbei, weiterleiten
        setTimeout(() => {
            window.location.href = 'home.html';
        }, 600); 
    }, 1500);
}

/* --- LOGOUT --- */
function logout() {
    sessionStorage.removeItem('isLoggedIn');
    window.location.href = 'index.html';
}

/* --- STORAGE LOGIC --- */
function initializeContent() {
    loadFromLocalStorageInternal();
    
    // Listener für alle editierbaren Felder
    document.querySelectorAll('[contenteditable="true"]').forEach(el => {
        el.addEventListener('input', () => {
            saveToLocalStorage();
        });
    });
}

function saveToLocalStorage() {
    const data = JSON.parse(localStorage.getItem('fcb_data_ipek') || '{}');
    document.querySelectorAll('[contenteditable="true"]').forEach(el => {
        if(el.id) data[el.id] = el.innerHTML;
    });
    localStorage.setItem('fcb_data_ipek', JSON.stringify(data));
}

function loadFromLocalStorageInternal() {
    const data = JSON.parse(localStorage.getItem('fcb_data_ipek') || '{}');
    for (const [id, content] of Object.entries(data)) {
        const el = document.getElementById(id);
        if (el) el.innerHTML = content;
    }
}

/* --- CONSOLE COMMANDS --- */
window.load = {
    localstorage: function() {
        loadFromLocalStorageInternal();
        console.log("%c[System] Daten geladen.", "color: #00ff41");
    }
};

window.del = {
    localstorage: function() {
        if(confirm("Alles löschen?")) {
            localStorage.removeItem('fcb_data_ipek');
            location.reload();
        }
    }
};