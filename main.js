// Attendre que la page soit complètement chargée
document.addEventListener('DOMContentLoaded', function() {
    
    // Récupérer le bouton de bascule de thème
    const themeToggle = document.getElementById('themeToggle');
    
    // Vérifier si le bouton existe
    if (!themeToggle) {
        console.error('Bouton themeToggle non trouvé');
        return;
    }
    
    // Récupérer le thème sauvegardé dans localStorage
    const savedTheme = localStorage.getItem('theme');
    
    // Appliquer le thème sauvegardé s'il existe
    if (savedTheme === 'dark') {
        document.body.classList.add('dark-mode');
        themeToggle.textContent = '☀️ Mode clair';
    } else {
        document.body.classList.remove('dark-mode');
        themeToggle.textContent = '🌙 Mode sombre';
    }
    
    // Fonction pour basculer entre les thèmes
    function toggleTheme() {
        // Ajouter une classe temporaire pour l'animation
        document.body.style.transition = 'background-color 0.3s ease, color 0.3s ease';
        
        // Basculer la classe dark-mode sur le body
        if (document.body.classList.contains('dark-mode')) {
            // Passer en mode clair
            document.body.classList.remove('dark-mode');
            themeToggle.textContent = '🌙 Mode sombre';
            localStorage.setItem('theme', 'light');
        } else {
            // Passer en mode sombre
            document.body.classList.add('dark-mode');
            themeToggle.textContent = '☀️ Mode clair';
            localStorage.setItem('theme', 'dark');
        }
        
        // Animation bonus : flash subtil
        const flash = document.createElement('div');
        flash.style.position = 'fixed';
        flash.style.top = '0';
        flash.style.left = '0';
        flash.style.width = '100%';
        flash.style.height = '100%';
        flash.style.backgroundColor = 'rgba(255, 255, 255, 0.1';
        flash.style.pointerEvents = 'none';
        flash.style.zIndex = '9999';
        flash.style.transition = 'opacity 0.3s ease';
        flash.style.opacity = '1';
        document.body.appendChild(flash);
        
        setTimeout(() => {
            flash.style.opacity = '0';
            setTimeout(() => {
                document.body.removeChild(flash);
            }, 300);
        }, 50);
    }
    
    // Ajouter l'événement au clic sur le bouton
    themeToggle.addEventListener('click', toggleTheme);
    
    // === INTERACTION DES BOUTONS "AJOUTER AU PANIER" ===
    const buyButtons = document.querySelectorAll('.buy-btn');
    
    buyButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Trouver la carte produit parent
            const productCard = this.closest('.product-card');
            const productTitle = productCard.querySelector('.product-title').textContent;
            const productPrice = productCard.querySelector('.product-price').textContent;
            
            // Sauvegarder le texte original
            const originalText = this.textContent;
            
            // Changer le texte et le style temporairement
            this.textContent = '✓ Ajouté !';
            this.style.backgroundColor = '#2c7a4d';
            
            // Afficher dans la console (optionnel)
            console.log(`✅ ${productTitle} ajouté au panier - ${productPrice}`);
            
            // Revenir à l'état initial après 1 seconde
            setTimeout(() => {
                this.textContent = originalText;
                this.style.backgroundColor = '';
            }, 1000);
        });
    });
    
    console.log('✅ Galerie chargée avec succès - Mode sombre fonctionnel');
});