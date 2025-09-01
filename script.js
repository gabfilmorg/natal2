// Configuração dos PDFs por categoria - Magnific Decor
const pdfCategories = {
    velas: [],
    iluminacao: [],
    soldados: [],
    lamparinas: [],
    'mesa-posta': [],
    caixas: [],
    arvores: [],
    capas: [],
    bolas: [],
    fitas: [],
    acabamentos: [],
    ursos: [],
    'papai-noel': [],
    decoracao: []
};

// Estado da aplicação
let currentCategory = 'home';
let currentPdfIndex = 0;
let currentPdfs = [];

// Elementos DOM
const sections = document.querySelectorAll('.section');
const navButtons = document.querySelectorAll('.nav-btn');
const categoryCards = document.querySelectorAll('.category-card');
const pdfFrame = document.getElementById('pdfFrame');
const currentPdfSpan = document.getElementById('currentPdf');
const totalPdfsSpan = document.getElementById('totalPdfs');
const prevPdfBtn = document.getElementById('prevPdf');
const nextPdfBtn = document.getElementById('nextPdf');
const loadingOverlay = document.getElementById('loadingOverlay');

// Inicialização
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
    setupEventListeners();
    showLoading(false);
});

// Inicializar aplicação
function initializeApp() {
    // Escanear pasta de PDFs e categorizá-los automaticamente
    scanPdfFolder();
    
    // Verificar se há PDFs disponíveis
    checkAvailablePdfs();
    
    // Forçar adição do PDF da mesa posta
    addPdfToCategory('mesa-posta', 'pdfs/✅CATALOGO MESA POSTA.pdf');
    
    // Mostrar seção home por padrão
    showSection('home');
    
    // Atualizar navegação
    updateNavigation();
    
    console.log('🎯 PDF Mesa Posta adicionado:', pdfCategories['mesa-posta']);
}

// Verificar PDFs disponíveis e categorizá-los automaticamente
async function checkAvailablePdfs() {
    console.log('🔍 Verificando PDFs disponíveis...');
    
    // Lista de possíveis nomes de PDFs para cada categoria
    const categoryKeywords = {
        velas: ['vela', 'candle', 'velas'],
        iluminacao: ['luz', 'light', 'iluminacao', 'luminaria', 'lampada'],
        soldados: ['soldado', 'soldier', 'soldados'],
        lamparinas: ['lamparina', 'candelabro', 'candleholder'],
        'mesa-posta': ['mesa', 'table', 'louca', 'utensilio', 'prato', 'copo'],
        caixas: ['caixa', 'box', 'organizador', 'container'],
        arvores: ['arvore', 'tree', 'pinheiro', 'christmas'],
        capas: ['capa', 'cover', 'revestimento', 'protecao'],
        bolas: ['bola', 'ball', 'ornamento', 'ornament'],
        fitas: ['fita', 'ribbon', 'laco', 'bow'],
        acabamentos: ['acabamento', 'finishing', 'detalhe', 'detail'],
        ursos: ['urso', 'bear', 'pelucia', 'teddy'],
        'papai-noel': ['papai', 'noel', 'santa', 'claus', 'natal'],
        decoracao: ['decoracao', 'decoration', 'enfeite', 'ornament']
    };
    
    // Simular busca por PDFs (em um ambiente real, isso seria feito via API do servidor)
    const availablePdfs = {};
    
    for (const category of Object.keys(pdfCategories)) {
        availablePdfs[category] = [];
        
        // Verificar se há PDFs na pasta pdfs/ que correspondem a esta categoria
        const keywords = categoryKeywords[category] || [category];
        
        // Em um ambiente real, você faria uma requisição para o servidor
        // para listar os arquivos na pasta pdfs/
        console.log(`📁 Verificando categoria: ${category}`);
        
        // Detectar PDFs reais na pasta
        const realPdfs = [
            'pdfs/✅CATALOGO MESA POSTA.pdf',
            'pdfs/exemplo-velas-colecao-2024.pdf'
        ];
        
        realPdfs.forEach(pdfPath => {
            const category = categorizePdfByFilename(pdfPath);
            if (!availablePdfs[category]) {
                availablePdfs[category] = [];
            }
            if (!availablePdfs[category].includes(pdfPath)) {
                availablePdfs[category].push(pdfPath);
            }
        });
    }
    
    // Atualizar configuração com PDFs disponíveis
    Object.assign(pdfCategories, availablePdfs);
    
    console.log('✅ PDFs categorizados:', pdfCategories);
}

// Função para categorizar PDF automaticamente baseado no nome
function categorizePdfByFilename(filename) {
    const filenameLower = filename.toLowerCase();
    
    // Casos especiais primeiro
    if (filenameLower.includes('catalogo') && filenameLower.includes('mesa')) {
        return 'mesa-posta';
    }
    
    const categoryMap = {
        'vela': 'velas',
        'candle': 'velas',
        'luz': 'iluminacao',
        'light': 'iluminacao',
        'iluminacao': 'iluminacao',
        'luminaria': 'iluminacao',
        'soldado': 'soldados',
        'soldier': 'soldados',
        'lamparina': 'lamparinas',
        'candelabro': 'lamparinas',
        'mesa': 'mesa-posta',
        'table': 'mesa-posta',
        'louca': 'mesa-posta',
        'utensilio': 'mesa-posta',
        'catalogo': 'mesa-posta',
        'post': 'mesa-posta',
        'caixa': 'caixas',
        'box': 'caixas',
        'organizador': 'caixas',
        'arvore': 'arvores',
        'tree': 'arvores',
        'pinheiro': 'arvores',
        'christmas': 'arvores',
        'capa': 'capas',
        'cover': 'capas',
        'revestimento': 'capas',
        'bola': 'bolas',
        'ball': 'bolas',
        'ornamento': 'bolas',
        'fita': 'fitas',
        'ribbon': 'fitas',
        'laco': 'fitas',
        'acabamento': 'acabamentos',
        'finishing': 'acabamentos',
        'detalhe': 'acabamentos',
        'urso': 'ursos',
        'bear': 'ursos',
        'pelucia': 'ursos',
        'papai': 'papai-noel',
        'noel': 'papai-noel',
        'santa': 'papai-noel',
        'claus': 'papai-noel',
        'decoracao': 'decoracao',
        'decoration': 'decoracao',
        'enfeite': 'decoracao'
    };
    
    for (const [keyword, category] of Object.entries(categoryMap)) {
        if (filenameLower.includes(keyword)) {
            return category;
        }
    }
    
    return 'decoracao'; // Categoria padrão
}

// Configurar event listeners
function setupEventListeners() {
    // Navegação principal
    navButtons.forEach(button => {
        button.addEventListener('click', () => {
            const category = button.dataset.category;
            navigateToCategory(category);
        });
    });
    
    // Cards de categoria na home
    categoryCards.forEach(card => {
        card.addEventListener('click', () => {
            const category = card.dataset.category;
            navigateToCategory(category);
        });
    });
    
    // Controles de PDF
    prevPdfBtn.addEventListener('click', () => {
        navigatePdf(-1);
    });
    
    nextPdfBtn.addEventListener('click', () => {
        navigatePdf(1);
    });
    
    // Navegação por teclado
    document.addEventListener('keydown', (e) => {
        if (currentCategory !== 'home') {
            if (e.key === 'ArrowLeft') {
                navigatePdf(-1);
            } else if (e.key === 'ArrowRight') {
                navigatePdf(1);
            }
        }
    });
    
    // Redimensionamento da janela
    window.addEventListener('resize', debounce(handleResize, 250));
}

// Navegar para categoria
function navigateToCategory(category) {
    if (category === currentCategory) return;
    
    showLoading(true);
    
    setTimeout(() => {
        currentCategory = category;
        currentPdfIndex = 0;
        
        if (category === 'home') {
            showSection('home');
        } else {
            showSection(category);
            loadCategoryPdfs(category);
        }
        
        updateNavigation();
        showLoading(false);
    }, 300);
}

// Mostrar seção
function showSection(sectionId) {
    sections.forEach(section => {
        section.classList.remove('active');
    });
    
    const targetSection = document.getElementById(sectionId);
    if (targetSection) {
        targetSection.classList.add('active');
    }
}

// Carregar PDFs da categoria
function loadCategoryPdfs(category) {
    currentPdfs = pdfCategories[category] || [];
    
    if (currentPdfs.length > 0) {
        loadPdf(currentPdfs[0]);
        updatePdfControls();
    } else {
        showNoPdfsMessage();
    }
}

// Carregar PDF específico
function loadPdf(pdfPath) {
    if (!pdfPath) return;
    
    showLoading(true);
    
    // Detectar se estamos em servidor local
    const isLocalServer = window.location.protocol === 'http:' && window.location.hostname === 'localhost';
    
    // Usar URL absoluta se estiver em servidor local
    const fullPdfPath = isLocalServer ? 
        `${window.location.origin}/${pdfPath}` : 
        pdfPath;
    
    console.log('📄 Carregando PDF:', fullPdfPath);
    
    // Carregar PDF
    pdfFrame.src = fullPdfPath;
    
    // Verificar se o PDF carregou
    pdfFrame.onload = function() {
        console.log('✅ PDF carregado com sucesso!');
        showLoading(false);
    };
    
    pdfFrame.onerror = function() {
        console.log('❌ Erro ao carregar PDF');
        showLoading(false);
        // Fallback: tentar carregar diretamente
        pdfFrame.src = pdfPath;
    };
    
    // Timeout de segurança
    setTimeout(() => {
        showLoading(false);
    }, 3000);
}

// Navegar entre PDFs
function navigatePdf(direction) {
    if (currentPdfs.length === 0) return;
    
    currentPdfIndex += direction;
    
    // Loop circular
    if (currentPdfIndex < 0) {
        currentPdfIndex = currentPdfs.length - 1;
    } else if (currentPdfIndex >= currentPdfs.length) {
        currentPdfIndex = 0;
    }
    
    loadPdf(currentPdfs[currentPdfIndex]);
    updatePdfControls();
}

// Atualizar controles de PDF
function updatePdfControls() {
    if (currentPdfs.length === 0) {
        currentPdfSpan.textContent = '0';
        totalPdfsSpan.textContent = '0';
        prevPdfBtn.disabled = true;
        nextPdfBtn.disabled = true;
        return;
    }
    
    currentPdfSpan.textContent = currentPdfIndex + 1;
    totalPdfsSpan.textContent = currentPdfs.length;
    
    prevPdfBtn.disabled = false;
    nextPdfBtn.disabled = false;
}

// Atualizar navegação
function updateNavigation() {
    navButtons.forEach(button => {
        button.classList.remove('active');
        if (button.dataset.category === currentCategory) {
            button.classList.add('active');
        }
    });
}

// Mostrar mensagem quando não há PDFs
function showNoPdfsMessage() {
    const pdfViewer = document.querySelector('.pdf-viewer');
    pdfViewer.innerHTML = `
        <div style="display: flex; flex-direction: column; align-items: center; justify-content: center; height: 100%; color: #666; text-align: center;">
            <i class="fas fa-file-pdf" style="font-size: 4rem; margin-bottom: 1rem; color: #ccc;"></i>
            <h3>Nenhum PDF disponível</h3>
            <p>Adicione arquivos PDF na pasta do projeto para visualizá-los aqui.</p>
        </div>
    `;
}

// Mostrar/ocultar loading
function showLoading(show) {
    if (show) {
        loadingOverlay.classList.add('show');
    } else {
        loadingOverlay.classList.remove('show');
    }
}

// Lidar com redimensionamento
function handleResize() {
    // Ajustar altura do visualizador de PDF
    const pdfViewer = document.querySelector('.pdf-viewer');
    if (pdfViewer) {
        const windowHeight = window.innerHeight;
        const headerHeight = document.querySelector('.header').offsetHeight;
        const controlsHeight = document.querySelector('.pdf-controls').offsetHeight;
        const footerHeight = document.querySelector('.footer').offsetHeight;
        
        const availableHeight = windowHeight - headerHeight - controlsHeight - footerHeight - 100;
        pdfViewer.style.height = Math.max(300, availableHeight) + 'px';
    }
}

// Função debounce para performance
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Função para adicionar PDFs dinamicamente
function addPdfToCategory(category, pdfPath) {
    if (!pdfCategories[category]) {
        pdfCategories[category] = [];
    }
    
    if (!pdfCategories[category].includes(pdfPath)) {
        pdfCategories[category].push(pdfPath);
        
        // Se estamos na categoria atual, recarregar
        if (currentCategory === category) {
            loadCategoryPdfs(category);
        }
        
        console.log(`📄 PDF adicionado: ${pdfPath} → ${category}`);
    }
}

// Função para adicionar PDF automaticamente baseado no nome do arquivo
function addPdfAutomatically(pdfPath) {
    const filename = pdfPath.split('/').pop().split('.')[0]; // Remove path e extensão
    const category = categorizePdfByFilename(filename);
    addPdfToCategory(category, pdfPath);
    return category;
}

// Função para escanear pasta de PDFs (simulação)
async function scanPdfFolder() {
    console.log('🔍 Escaneando pasta de PDFs...');
    
    // Em um ambiente real, você faria uma requisição para o servidor
    // para listar todos os arquivos PDF na pasta pdfs/
    
    // PDFs reais detectados na pasta
    const realPdfs = [
        'pdfs/✅CATALOGO MESA POSTA.pdf',
        'pdfs/exemplo-velas-colecao-2024.pdf'
    ];
    
    console.log('🔍 PDFs detectados:', realPdfs);
    
    // PDFs de exemplo para demonstração (quando não há PDFs reais)
    const examplePdfs = [
        'pdfs/velas-colecao-2024.pdf',
        'pdfs/arvores-natal-premium.pdf',
        'pdfs/iluminacao-led-natal.pdf',
        'pdfs/soldados-chumbo-vintage.pdf',
        'pdfs/lamparinas-cristal.pdf',
        'pdfs/mesa-posta-porcelana.pdf',
        'pdfs/caixas-organizacao.pdf',
        'pdfs/capas-protecao-arvore.pdf',
        'pdfs/bolas-ornamento-luxo.pdf',
        'pdfs/fitas-decorativas.pdf',
        'pdfs/acabamentos-dourado.pdf',
        'pdfs/ursos-pelucia-natal.pdf',
        'pdfs/papai-noel-figuras.pdf',
        'pdfs/decoracao-geral.pdf'
    ];
    
    // Usar PDFs reais se disponíveis, senão usar exemplos
    const pdfsToProcess = realPdfs.length > 0 ? realPdfs : examplePdfs;
    
    // Categorizar e adicionar cada PDF
    pdfsToProcess.forEach(pdfPath => {
        const category = addPdfAutomatically(pdfPath);
        console.log(`📄 ${pdfPath} → Categoria: ${category}`);
    });
    
    console.log('✅ Escaneamento concluído!');
    console.log('📊 Categorias com PDFs:', Object.entries(pdfCategories).filter(([cat, pdfs]) => pdfs.length > 0));
}

// Função para remover PDF de categoria
function removePdfFromCategory(category, pdfPath) {
    if (pdfCategories[category]) {
        const index = pdfCategories[category].indexOf(pdfPath);
        if (index > -1) {
            pdfCategories[category].splice(index, 1);
            
            // Ajustar índice atual se necessário
            if (currentCategory === category) {
                if (currentPdfIndex >= pdfCategories[category].length) {
                    currentPdfIndex = Math.max(0, pdfCategories[category].length - 1);
                }
                loadCategoryPdfs(category);
            }
        }
    }
}

// Função para obter estatísticas
function getStats() {
    const stats = {
        totalCategories: Object.keys(pdfCategories).length,
        totalPdfs: 0,
        categoryStats: {}
    };
    
    for (const [category, pdfs] of Object.entries(pdfCategories)) {
        stats.categoryStats[category] = pdfs.length;
        stats.totalPdfs += pdfs.length;
    }
    
    return stats;
}

// Função para exportar configuração
function exportConfig() {
    return JSON.stringify(pdfCategories, null, 2);
}

// Função para importar configuração
function importConfig(configJson) {
    try {
        const config = JSON.parse(configJson);
        Object.assign(pdfCategories, config);
        
        // Recarregar categoria atual se necessário
        if (currentCategory !== 'home') {
            loadCategoryPdfs(currentCategory);
        }
        
        return true;
    } catch (error) {
        console.error('Erro ao importar configuração:', error);
        return false;
    }
}

// Event listeners para funcionalidades avançadas
document.addEventListener('DOMContentLoaded', function() {
    // Adicionar suporte a drag and drop para PDFs
    const pdfViewer = document.querySelector('.pdf-viewer');
    
    if (pdfViewer) {
        pdfViewer.addEventListener('dragover', (e) => {
            e.preventDefault();
            pdfViewer.style.borderColor = '#ffd700';
        });
        
        pdfViewer.addEventListener('dragleave', (e) => {
            e.preventDefault();
            pdfViewer.style.borderColor = '';
        });
        
        pdfViewer.addEventListener('drop', (e) => {
            e.preventDefault();
            pdfViewer.style.borderColor = '';
            
            const files = e.dataTransfer.files;
            for (const file of files) {
                if (file.type === 'application/pdf') {
                    const reader = new FileReader();
                    reader.onload = function(e) {
                        const pdfUrl = e.target.result;
                        pdfFrame.src = pdfUrl;
                    };
                    reader.readAsDataURL(file);
                }
            }
        });
    }
});

// Função para fullscreen
function toggleFullscreen() {
    const pdfViewer = document.querySelector('.pdf-viewer');
    
    if (!document.fullscreenElement) {
        pdfViewer.requestFullscreen().catch(err => {
            console.log('Erro ao entrar em tela cheia:', err);
        });
    } else {
        document.exitFullscreen();
    }
}

// Adicionar botão de fullscreen
document.addEventListener('DOMContentLoaded', function() {
    const pdfControls = document.querySelector('.pdf-controls');
    if (pdfControls) {
        const fullscreenBtn = document.createElement('button');
        fullscreenBtn.className = 'btn btn-secondary';
        fullscreenBtn.innerHTML = '<i class="fas fa-expand"></i> Tela Cheia';
        fullscreenBtn.addEventListener('click', toggleFullscreen);
        
        pdfControls.appendChild(fullscreenBtn);
    }
});

// Função para impressão
function printPdf() {
    window.print();
}

// Adicionar botão de impressão
document.addEventListener('DOMContentLoaded', function() {
    const pdfControls = document.querySelector('.pdf-controls');
    if (pdfControls) {
        const printBtn = document.createElement('button');
        printBtn.className = 'btn btn-secondary';
        printBtn.innerHTML = '<i class="fas fa-print"></i> Imprimir';
        printBtn.addEventListener('click', printPdf);
        
        pdfControls.appendChild(printBtn);
    }
});

// Inicializar altura do visualizador
document.addEventListener('DOMContentLoaded', function() {
    setTimeout(handleResize, 100);
});

// Exportar funções para uso global
window.MagnificDecor = {
    navigateToCategory,
    addPdfToCategory,
    addPdfAutomatically,
    removePdfFromCategory,
    categorizePdfByFilename,
    scanPdfFolder,
    getStats,
    exportConfig,
    importConfig,
    toggleFullscreen,
    printPdf
};
