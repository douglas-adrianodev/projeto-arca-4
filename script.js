// Aguarda o HTML carregar antes de rodar o script
document.addEventListener("DOMContentLoaded", function() {

    // ====================================================================
    // --- ÁREA DO PROGRAMADOR (CADASTRO DE USUÁRIOS E LINKS POR UNIDADE) ---
    // ====================================================================
    const PORTAL_CONFIG = {
        "unidade1": {
            displayName: " Lins de Vasconcelos",
            autorizados: {
                "Onicio": "123",
                "Douglas": "123"
            },
            links: {
                acolhimento: "LINK_U1_FORM_ACOLHIMENTO",
                atividadeGrupo: "LINK_U1_FORM_ATIVIDADE",
                desligamento: "https://forms.gle/qBwJM66EzeAE5WQP6",
                relatorio: "LINK_U1_DASHBOARD",
                saude: "https://forms.gle/pLPhtZnqfMYaqVTG7",
                documentacao: "https://forms.gle/iKysLhFwBGbLbv2N8",
                reinsercao: "LINK_U1_FORM_REINSERCAO",
                beneficios: "LINK_U1_FORM_BENEFICIOS",
                emergencia: "LINK_U1_FORM_EMERGENCIA"
            }
        },
        "unidade2": {
            displayName: "Guandu do Sena",
            autorizados: {
                "Onicio": "123",
                "Douglas": "123"
            },
            links: {
                acolhimento: "LINK_U2_FORM_ACOLHIMENTO",
                atividadeGrupo: "LINK_U2_FORM_ATIVIDADE",
                desligamento: "LINK_U2_FORM_DESLIGAMENTO",
                relatorio: "LINK_U2_DASHBOARD",
                saude: "LINK_U2_FORM_SAUDE",
                documentacao: "LINK_U2_FORM_DOCUMENTACAO",
                reinsercao: "LINK_U2_FORM_REINSERCAO",
                beneficios: "LINK_U2_FORM_BENEFICIOS",
                emergencia: "LINK_U2_FORM_EMERGENCIA"
            }
        },
        "unidade3": {
            displayName: "Unidade 3",
           autorizados: {
                "Onicio": "senha123",
                "Douglas": "senha456"
            },
            links: {
                acolhimento: "LINK_U2_FORM_ACOLHIMENTO",
                atividadeGrupo: "LINK_U2_FORM_ATIVIDADE",
                desligamento: "LINK_U2_FORM_DESLIGAMENTO",
                relatorio: "LINK_U2_DASHBOARD",
                saude: "LINK_U2_FORM_SAUDE",
                documentacao: "LINK_U2_FORM_DOCUMENTACAO",
                reinsercao: "LINK_U2_FORM_REINSERCAO",
                beneficios: "LINK_U2_FORM_BENEFICIOS",
                emergencia: "LINK_U2_FORM_EMERGENCIA"
            }
        },
        "unidade4": {
            displayName: "Unidade 4",
            autorizados: {
                "Onicio": "senha123",
                "Douglas": "senha456"
            },
            links: {
                acolhimento: "LINK_U2_FORM_ACOLHIMENTO",
                atividadeGrupo: "LINK_U2_FORM_ATIVIDADE",
                desligamento: "LINK_U2_FORM_DESLIGAMENTO",
                relatorio: "LINK_U2_DASHBOARD",
                saude: "LINK_U2_FORM_SAUDE",
                documentacao: "LINK_U2_FORM_DOCUMENTACAO",
                reinsercao: "LINK_U2_FORM_REINSERCAO",
                beneficios: "LINK_U2_FORM_BENEFICIOS",
                emergencia: "LINK_U2_FORM_EMERGENCIA"
            }
        },
        "unidade5": {
            displayName: "Unidade 5",
           autorizados: {
                "Onicio": "senha123",
                "Douglas": "senha456"
            },
            links: {
                acolhimento: "LINK_U2_FORM_ACOLHIMENTO",
                atividadeGrupo: "LINK_U2_FORM_ATIVIDADE",
                desligamento: "LINK_U2_FORM_DESLIGAMENTO",
                relatorio: "LINK_U2_DASHBOARD",
                saude: "LINK_U2_FORM_SAUDE",
                documentacao: "LINK_U2_FORM_DOCUMENTACAO",
                reinsercao: "LINK_U2_FORM_REINSERCAO",
                beneficios: "LINK_U2_FORM_BENEFICIOS",
                emergencia: "LINK_U2_FORM_EMERGENCIA"
            }
        },
        "unidade6": {
            displayName: "Unidade 6",
            autorizados: {
                "Onicio": "senha123",
                "Douglas": "senha456"
            },
           links: {
                acolhimento: "LINK_U2_FORM_ACOLHIMENTO",
                atividadeGrupo: "LINK_U2_FORM_ATIVIDADE",
                desligamento: "LINK_U2_FORM_DESLIGAMENTO",
                relatorio: "LINK_U2_DASHBOARD",
                saude: "LINK_U2_FORM_SAUDE",
                documentacao: "LINK_U2_FORM_DOCUMENTACAO",
                reinsercao: "LINK_U2_FORM_REINSERCAO",
                beneficios: "LINK_U2_FORM_BENEFICIOS",
                emergencia: "LINK_U2_FORM_EMERGENCIA"
            }
        },
        "unidade7": {
            autorizados: {
                "Onicio": "senha123",
                "Douglas": "senha456"
            },
            links: {
                acolhimento: "LINK_U2_FORM_ACOLHIMENTO",
                atividadeGrupo: "LINK_U2_FORM_ATIVIDADE",
                desligamento: "LINK_U2_FORM_DESLIGAMENTO",
                relatorio: "LINK_U2_DASHBOARD",
                saude: "LINK_U2_FORM_SAUDE",
                documentacao: "LINK_U2_FORM_DOCUMENTACAO",
                reinsercao: "LINK_U2_FORM_REINSERCAO",
                beneficios: "LINK_U2_FORM_BENEFICIOS",
                emergencia: "LINK_U2_FORM_EMERGENCIA"
            }
        },
        "unidade8": {
            displayName: "Unidade 8",
           autorizados: {
                "Onicio": "senha123",
                "Douglas": "senha456"
            },
           links: {
                acolhimento: "LINK_U2_FORM_ACOLHIMENTO",
                atividadeGrupo: "LINK_U2_FORM_ATIVIDADE",
                desligamento: "LINK_U2_FORM_DESLIGAMENTO",
                relatorio: "LINK_U2_DASHBOARD",
                saude: "LINK_U2_FORM_SAUDE",
                documentacao: "LINK_U2_FORM_DOCUMENTACAO",
                reinsercao: "LINK_U2_FORM_REINSERCAO",
                beneficios: "LINK_U2_FORM_BENEFICIOS",
                emergencia: "LINK_U2_FORM_EMERGENCIA"
            }
        },
         "unidade9": {
            displayName: "Unidade 9",
            autorizados: {
                "Onicio": "senha123",
                "Douglas": "senha456"
            },
            links: {
                acolhimento: "LINK_U2_FORM_ACOLHIMENTO",
                atividadeGrupo: "LINK_U2_FORM_ATIVIDADE",
                desligamento: "LINK_U2_FORM_DESLIGAMENTO",
                relatorio: "LINK_U2_DASHBOARD",
                saude: "LINK_U2_FORM_SAUDE",
                documentacao: "LINK_U2_FORM_DOCUMENTACAO",
                reinsercao: "LINK_U2_FORM_REINSERCAO",
                beneficios: "LINK_U2_FORM_BENEFICIOS",
                emergencia: "LINK_U2_FORM_EMERGENCIA"
            }
        },
         "unidade10": {
            displayName: "Unidade 10",
            autorizados: {
                "Onicio": "senha123",
                "Douglas": "senha456"
            },
            links: {
                acolhimento: "LINK_U2_FORM_ACOLHIMENTO",
                atividadeGrupo: "LINK_U2_FORM_ATIVIDADE",
                desligamento: "LINK_U2_FORM_DESLIGAMENTO",
                relatorio: "LINK_U2_DASHBOARD",
                saude: "LINK_U2_FORM_SAUDE",
                documentacao: "LINK_U2_FORM_DOCUMENTACAO",
                reinsercao: "LINK_U2_FORM_REINSERCAO",
                beneficios: "LINK_U2_FORM_BENEFICIOS",
                emergencia: "LINK_U2_FORM_EMERGENCIA"
            }
        }
        // ... Adicione as configurações para as outras unidades
    };
    // ====================================================================


    // --- Estado da Aplicação ---
    let currentUnitId = null; // Guarda qual unidade foi selecionada (ex: "unidade1")


    // --- Seleção de Elementos ---
    // Painéis Principais
    const unitPanel = document.getElementById("unitPanel");
    const loginPanel = document.getElementById("loginPanel");
    const portalPanel = document.getElementById("portalPanel");
    
    // Subpainéis do Portal
    const mainMenu = document.getElementById("mainMenu");
    const acompanhamentoMenu = document.getElementById("acompanhamentoMenu");

    // Elementos de Navegação
    const unitButtons = document.querySelectorAll(".unit-button");
    const loginForm = document.getElementById("loginForm");
    const loginTitle = document.getElementById("loginTitle");
    const btnVoltarUnidade = document.getElementById("btnVoltarUnidade");
    const btnTriggerAcompanhamento = document.getElementById("btnAcompanhamentoExternoTrigger");
    const btnVoltarSubmenu = document.getElementById("btnVoltar");


    // --- LÓGICA DE NAVEGAÇÃO PRINCIPAL (Telas 1, 2, 3) ---

    // Função para trocar entre as 3 telas principais
    function navegarPara(panelId) {
        unitPanel.classList.remove("active");
        loginPanel.classList.remove("active");
        portalPanel.classList.remove("active");
        
        document.getElementById(panelId).classList.add("active");
    }

    // 1. Lógica de Seleção de Unidade (Tela 1 -> Tela 2)
    unitButtons.forEach(button => {
        button.addEventListener("click", () => {
            currentUnitId = button.dataset.unit; // Pega o 'data-unit' (ex: "unidade1")
            
            // Verifica se a unidade está configurada
            if (PORTAL_CONFIG[currentUnitId]) {
                // Atualiza o título da tela de login
                loginTitle.textContent = `Acesso - ${PORTAL_CONFIG[currentUnitId].displayName}`;
                
                // Limpa campos de login anteriores
                document.getElementById("username").value = "";
                document.getElementById("password").value = "";
                document.getElementById("loginError").textContent = "";
                
                // Navega para a tela de login
                navegarPara("loginPanel");
            } else {
                alert("Unidade não configurada no script.js");
            }
        });
    });

    // 2. Lógica de Voltar (Tela 2 -> Tela 1)
    btnVoltarUnidade.addEventListener("click", () => {
        navegarPara("unitPanel");
    });

    // 3. Lógica de Login (Tela 2 -> Tela 3)
    loginForm.addEventListener("submit", function(e) {
        e.preventDefault();
        
        const username = document.getElementById("username").value;
        const password = document.getElementById("password").value;
        const loginError = document.getElementById("loginError");
        
        // Pega os usuários autorizados para a unidade selecionada
        const autorizados = PORTAL_CONFIG[currentUnitId]?.autorizados;

        if (autorizados && autorizados[username] === password) {
            // Sucesso!
            navegarPara("portalPanel");
            // Garante que o menu principal seja exibido primeiro
            navegarSubmenu(mainMenu); 
        } else {
            // Falha!
            loginError.textContent = "Usuário ou senha inválidos.";
            document.getElementById("password").value = "";
        }
    });


    // --- LÓGICA DE NAVEGAÇÃO INTERNA DO PORTAL (Submenus) ---

    function navegarSubmenu(painelAtivo) {
        mainMenu.classList.remove("active");
        acompanhamentoMenu.classList.remove("active");
        painelAtivo.classList.add("active");
    }

    btnTriggerAcompanhamento.addEventListener("click", () => {
        navegarSubmenu(acompanhamentoMenu);
    });

    btnVoltarSubmenu.addEventListener("click", () => {
        navegarSubmenu(mainMenu);
    });


    // --- LÓGICA DOS LINKS EXTERNOS (Botões do Portal) ---

    function abrirLink(linkType) {
        // Pega os links da unidade que está logada
        const linksDaUnidade = PORTAL_CONFIG[currentUnitId]?.links;
        
        if (!linksDaUnidade) {
            alert("Erro: Configuração de links não encontrada para esta unidade.");
            return;
        }

        const url = linksDaUnidade[linkType]; // Pega o link específico (ex: "acolhimento")

        if (url && !url.startsWith("LINK_FORM_") && !url.startsWith("COLE_O_LINK_")) {
            window.open(url, "_blank");
        } else {
            alert("Atenção: O link para este botão ainda não foi configurado na seção PORTAL_CONFIG do script.js");
        }
    }

    // Associa os botões a "tipos" de link. O script decide o URL com base na unidade.
    document.getElementById("btnAcolhimento").addEventListener("click", () => abrirLink("acolhimento"));
    document.getElementById("btnAtividadeGrupo").addEventListener("click", () => abrirLink("atividadeGrupo"));
    document.getElementById("btnDesligamento").addEventListener("click", () => abrirLink("desligamento"));
    document.getElementById("btnRelatorio").addEventListener("click", () => abrirLink("relatorio"));
    
    document.getElementById("btnSaude").addEventListener("click", () => abrirLink("saude"));
    document.getElementById("btnDocumentacao").addEventListener("click", () => abrirLink("documentacao"));
    document.getElementById("btnReinsercao").addEventListener("click", () => abrirLink("reinsercao"));
    document.getElementById("btnBeneficios").addEventListener("click", () => abrirLink("beneficios"));
    document.getElementById("btnEmergencia").addEventListener("click", () => abrirLink("emergencia"));

}); // Fim do 'DOMContentLoaded'


// ======================================================
// --- LÓGICA DE REGISTRO DO SERVICE WORKER (PWA) ---
// (Fica fora do DOMContentLoaded)
// ======================================================
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('sw.js')
            .then((registration) => {
                console.log('Service Worker ARCA registrado com sucesso:', registration);
            })
            .catch((error) => {
                console.log('Falha ao registrar Service Worker ARCA:', error);
            });
    });
}
