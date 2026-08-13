// ==========================================
// 1. MODELOS DE DATOS (Data Entities)
// ==========================================
class Pelicula {
    constructor(id, titulo, genero, desc, img) {
        this.id = id;
        this.titulo = titulo;
        this.genero = genero;
        this.desc = desc;
        this.img = img;
    }
}

class Promocion {
    constructor(titulo, tag, img, desc) {
        this.titulo = titulo;
        this.tag = tag;
        this.img = img;
        this.desc = desc;
    }
}

// ==========================================
// 2. SERVICIO DE DATOS (State & Data Manager)
// ==========================================
class PeliculasService {
    constructor() {
        this.favoritos = new Set();
        this.peliculas = [
            new Pelicula(1, 'Neon City', 'ACCION', 'Acción futurista en las profundidades de la urbe.', '400/600?random=20'),
            new Pelicula(2, 'Astral Drift', 'SCI-FI', 'Viaje interdimensional más allá de las estrellas.', '400/600?random=21'),
            new Pelicula(3, 'Shadow Hunter', 'DRAMA', 'Un cazador nocturno en busca de respuestas.', '400/600?random=22'),
            new Pelicula(4, 'Retro Drive', 'ACCION', 'Velocidad y neón en las carreteras del futuro.', '400/600?random=23'),
            new Pelicula(5, 'Quantum Code', 'SCI-FI', 'El misterio detrás de la red sintética.', '400/600?random=24'),
            new Pelicula(6, 'Solar Pulse', 'DRAMA', 'La última misión para salvar el núcleo solar.', '400/600?random=25')
        ];
        this.promos = [
            new Promocion("Cyberverse 2099", "ESTRENO EXCLUSIVO", "https://picsum.photos/800/500?random=10", "Sumergete en la Metrópolis cibernética del siglo XXII."),
            new Promocion("Maratón 2x1 Estrenos", "PROMO ESPECIAL", "https://picsum.photos/800/500?random=11", "Disfruta el doble de contenido esta semana sin costo adicional."),
            new Promocion("Symphony of Stars", "CALIDAD 4K HDR", "https://picsum.photos/800/500?random=12", "Una experiencia audiovisual deslumbrante por el cosmos.")
        ];
    }

    filtrarPorGenero(genero) {
        if (genero === 'TODOS') return this.peliculas;
        return this.peliculas.filter(p => p.genero === genero);
    }

    buscar(texto) {
        if (!texto.trim()) return [];
        return this.peliculas.filter(p => p.titulo.toLowerCase().includes(texto.toLowerCase()));
    }

    toggleFavorito(id) {
        if (this.favoritos.has(id)) {
            this.favoritos.delete(id);
        } else {
            this.favoritos.add(id);
        }
    }

    obtenerFavoritos() {
        return this.peliculas.filter(p => this.favoritos.has(p.id));
    }
}

// ==========================================
// 3. CONTROLADOR DE INTERFAZ (UI Manager)
// ==========================================
class AppUI {
    constructor(service) {
        this.service = service;
        this.carruselPos = 0;
        this.promoIndex = 0;
        this.maxCarruselPos = 3;
    }

    renderizarCarrusel(lista) {
        const grid = document.getElementById('carruselGrid');
        if (!grid) return;

        grid.innerHTML = lista.map(peli => {
            const esFav = this.service.favoritos.has(peli.id);
            return `
                <div class="card-item" style="background-image: url('https://picsum.photos/${peli.img}');">
                    <div class="card-header-actions">
                        <span class="card-tag">${peli.genero}</span>
                        <button class="btn-fav ${esFav ? 'active' : ''}" onclick="app.toggleFavorito(event, ${peli.id})">❤</button>
                    </div>
                    <div onclick="app.cargarDetalle('${peli.titulo}', '${peli.desc}', '${peli.img}')">
                        <span class="card-title-text">${peli.titulo}</span>
                    </div>
                </div>
            `;
        }).join('');

        this.carruselPos = 0;
        grid.style.transform = 'translateX(0%)';
    }

    renderizarFavoritos() {
        const gridFav = document.getElementById('gridFavoritos');
        if (!gridFav) return;

        const favs = this.service.obtenerFavoritos();
        if (favs.length === 0) {
            gridFav.innerHTML = '<p style="color: #a259ff; font-size: 0.8rem;">No has guardado ninguna película aún.</p>';
            return;
        }

        gridFav.innerHTML = favs.map(peli => `
            <div class="card-item" style="background-image: url('https://picsum.photos/${peli.img}'); height: 120px;" onclick="app.cargarDetalle('${peli.titulo}', '${peli.desc}', '${peli.img}')">
                <span class="card-tag">${peli.genero}</span>
                <span class="card-title-text">${peli.titulo}</span>
            </div>
        `).join('');
    }

    moverCarrusel(direccion) {
        this.carruselPos += direccion;
        if (this.carruselPos < 0) this.carruselPos = 0;
        if (this.carruselPos > this.maxCarruselPos) this.carruselPos = this.maxCarruselPos;

        document.getElementById('carruselGrid').style.transform = `translateX(-${this.carruselPos * 33.33}%)`;
        document.getElementById('barFill').style.width = `${((this.carruselPos + 3) / 6) * 100}%`;
    }

    rotarPromociones() {
        this.promoIndex = (this.promoIndex + 1) % this.service.promos.length;
        const promo = this.service.promos[this.promoIndex];

        const box = document.getElementById('box-promociones');
        if (box) {
            box.style.backgroundImage = `url('${promo.img}')`;
            document.getElementById('promo-titulo').textContent = promo.titulo;
            document.getElementById('promo-tag').textContent = promo.tag;

            document.querySelectorAll('.dot-progreso').forEach((dot, idx) => {
                dot.classList.toggle('active', idx === this.promoIndex);
            });
        }
    }

    mostrarSeccion(idSeccion, btnActual) {
        document.querySelectorAll('.seccion-vista').forEach(sec => sec.classList.remove('active'));
        document.querySelectorAll('.btn-side').forEach(btn => btn.classList.remove('active'));

        const secObj = document.getElementById(idSeccion);
        if (secObj) secObj.classList.add('active');
        if (btnActual) btnActual.classList.add('active');

        this.cerrarPerfil();
    }

    cerrarPerfil() {
        const dropdown = document.getElementById('profileDropdown');
        if (dropdown) dropdown.classList.remove('show');
    }
}

// ==========================================
// 4. CONTROLADOR PRINCIPAL Y EVENTOS
// ==========================================
class AppController {
    constructor() {
        this.service = new PeliculasService();
        this.ui = new AppUI(this.service);
    }

    init() {
        this.ui.renderizarCarrusel(this.service.peliculas);
        setInterval(() => this.ui.rotarPromociones(), 4000);

        document.addEventListener('click', () => this.ui.cerrarPerfil());
    }

    filtrarGenero(genero, btn) {
        document.querySelectorAll('.btn-filtro').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const lista = this.service.filtrarPorGenero(genero);
        this.ui.renderizarCarrusel(lista);
    }

    toggleFavorito(event, id) {
        event.stopPropagation();
        this.service.toggleFavorito(id);
        const btnFiltroActivo = document.querySelector('.btn-filtro.active');
        const genero = btnFiltroActivo ? btnFiltroActivo.textContent.toUpperCase() : 'TODOS';
        
        this.ui.renderizarCarrusel(this.service.filtrarPorGenero(genero === 'TODOS' ? 'TODOS' : genero));
        this.ui.renderizarFavoritos();
    }

    buscarEnTiempoReal() {
        const texto = document.getElementById('input-busqueda').value;
        const contenedor = document.getElementById('resultados-busqueda');
        const resultados = this.service.buscar(texto);

        contenedor.innerHTML = resultados.map(peli => `
            <div class="card-item" style="background-image: url('https://picsum.photos/${peli.img}'); height: 120px;" onclick="app.cargarDetalle('${peli.titulo}', '${peli.desc}', '${peli.img}')">
                <span class="card-tag">${peli.genero}</span>
                <span class="card-title-text">${peli.titulo}</span>
            </div>
        `).join('');
    }

    abrirPeliculaActual() {
        const promo = this.service.promos[this.ui.promoIndex];
        this.cargarDetalle(promo.titulo, promo.desc, `800/500?random=${10 + this.ui.promoIndex}`);
    }

    cargarDetalle(titulo, desc, img) {
        document.getElementById('detailTitle').textContent = titulo;
        document.getElementById('detailDesc').textContent = desc;
        document.getElementById('detailCard').style.backgroundImage = `url('https://picsum.photos/${img}')`;
        this.ui.mostrarSeccion('vista-detalle-pelicula');
    }

    moverCarrusel(dir) { this.ui.moverCarrusel(dir); }
    mostrarSeccion(id, btn) { this.ui.mostrarSeccion(id, btn); }
    togglePerfil(e) {
        e.stopPropagation();
        document.getElementById('profileDropdown').classList.toggle('show');
    }
}

// Global App Instance
const app = new AppController();

window.onload = () => app.init();