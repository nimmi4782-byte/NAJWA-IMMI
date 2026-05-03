console.log('React chargé!');

// Composant React pour les barres de progression
function SkillBar(props) {
    var skill = props.skill;
    var percentage = props.percentage;
    
    var progressState = React.useState(0);
    var progress = progressState[0];
    var setProgress = progressState[1];
    
    // Animation de la barre de progression
    React.useEffect(function() {
        setTimeout(function() {
            setProgress(percentage);
        }, 500);
    }, []);
    
    return React.createElement('div', { className: 'skill-item' },
        React.createElement('span', null, skill),
        React.createElement('div', { className: 'skill-bar' },
            React.createElement('div', { 
                className: 'skill-progress',
                style: { width: progress + '%' }
            })
        )
    );
}

// Composant pour la section Skills complète
function SkillsSection() {
    var hardSkills = [
        { skill: 'HTML/CSS', percentage: 90 },
        { skill: 'Python', percentage: 85 },
        { skill: 'Langage C', percentage: 80 },
        { skill: 'UML', percentage: 75 }
    ];
    
    var softSkills = [
        'Suite Office (Word, Excel)',
        'Travail d\'équipe',
        'Apprentissage rapide',
        'Communication technique'
    ];
    
    return React.createElement('div', { className: 'skills-grid' },
        React.createElement('div', { className: 'skills-category' },
            React.createElement('h3', null, 'Hard Skills'),
            hardSkills.map(function(item, index) {
                return React.createElement(SkillBar, {
                    key: index,
                    skill: item.skill,
                    percentage: item.percentage
                });
            })
        ),
        
        React.createElement('div', { className: 'skills-category' },
            React.createElement('h3', null, 'Soft Skills'),
            React.createElement('div', { className: 'soft-skills' },
                softSkills.map(function(skill, index) {
                    return React.createElement('span', { 
                        key: index, 
                        className: 'skill-tag' 
                    }, skill);
                })
            )
        )
    );
}

// Composant React ultra-simple pour les projets
function ProjectsSection() {
    return React.createElement('div', { style: { padding: '20px', background: '#fff', borderRadius: '10px' } },
        React.createElement('h3', { style: { color: '#e84393', marginBottom: '15px' } }, 'Mes Projets'),
        React.createElement('div', { style: { marginBottom: '20px' } },
            React.createElement('h4', { style: { color: '#333', marginBottom: '10px' } }, '1. Site Web Statique'),
            React.createElement('p', { style: { color: '#666', lineHeight: '1.5' } }, 'Développement d\'un site web statique avec HTML, CSS et JavaScript.'),
            React.createElement('a', { 
                href: 'https://ghmama0850.github.io/mini-projet/', 
                target: '_blank',
                style: { color: '#e84393', textDecoration: 'none', fontWeight: '500' }
            }, '🔗 Voir le projet')
        ),
        React.createElement('div', { style: { marginBottom: '20px' } },
            React.createElement('h4', { style: { color: '#333', marginBottom: '10px' } }, '2. Jeu de Cachette C++'),
            React.createElement('p', { style: { color: '#666', lineHeight: '1.5' } }, 'Jeu interactif développé en C++ avec algorithmique et POO.'),
            React.createElement('a', { 
                href: 'https://github.com/nimmi4782-byte/pruncessrun.git', 
                target: '_blank',
                style: { color: '#e84393', textDecoration: 'none', fontWeight: '500' }
            }, '🔗 Voir le projet')
        ),
        React.createElement('div', { style: { marginBottom: '20px' } },
            React.createElement('h4', { style: { color: '#333', marginBottom: '10px' } }, '3. Semaine d\'Intégration'),
            React.createElement('p', { style: { color: '#666', lineHeight: '1.5' } }, 'Organisation de la semaine d\'intégration pour les nouveaux étudiants.'),
            React.createElement('p', { style: { color: '#e84393', fontWeight: '500' } }, '✅ Travail d\'équipe • Organisation • Communication')
        )
    );
}

// Composant React pour le formulaire de contact
function ContactForm() {
    var formDataState = React.useState({
        name: '',
        email: '',
        message: ''
    });
    var formData = formDataState[0];
    var setFormData = formDataState[1];
    
    var errorsState = React.useState({});
    var errors = errorsState[0];
    var setErrors = errorsState[1];
    
    var submittingState = React.useState(false);
    var isSubmitting = submittingState[0];
    var setIsSubmitting = submittingState[1];
    
    var submittedState = React.useState(false);
    var submitted = submittedState[0];
    var setSubmitted = submittedState[1];

    function handleChange(e) {
        var name = e.target.name;
        var value = e.target.value;
        setFormData(function(prev) {
            var newFormData = {};
            Object.assign(newFormData, prev);
            newFormData[name] = value;
            return newFormData;
        });
        setErrors(function(prev) {
            var newErrors = {};
            Object.assign(newErrors, prev);
            newErrors[name] = '';
            return newErrors;
        });
    }

    function handleSubmit(e) {
        e.preventDefault();
        
        // Validation
        var validationErrors = {};
        if (formData.name.trim().length < 2) {
            validationErrors.name = 'Le nom doit contenir au moins 2 caractères';
        }
        if (!formData.email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) {
            validationErrors.email = 'Veuillez entrer une adresse email valide';
        }
        if (formData.message.trim().length < 10) {
            validationErrors.message = 'Le message doit contenir au moins 10 caractères';
        }
        
        if (Object.keys(validationErrors).length > 0) {
            setErrors(validationErrors);
            return;
        }

        setIsSubmitting(true);

        // Simulation d'envoi
        setTimeout(function() {
            setIsSubmitting(false);
            setSubmitted(true);
            setFormData({ name: '', email: '', message: '' });
            setErrors({});

            setTimeout(function() {
                setSubmitted(false);
            }, 5000);
        }, 2000);
    }

    if (submitted) {
        return React.createElement('div', { className: 'success-message show' },
            'Votre message a été envoyé avec succès ! Je vous répondrai dans les plus brefs délais.'
        );
    }

    return React.createElement('form', { className: 'contact-form', onSubmit: handleSubmit },
        React.createElement('div', { className: 'form-group' },
            React.createElement('label', { htmlFor: 'name' }, 'Nom *'),
            React.createElement('input', {
                type: 'text',
                id: 'name',
                name: 'name',
                value: formData.name,
                onChange: handleChange,
                className: errors.name ? 'error' : '',
                placeholder: 'Votre nom complet'
            }),
            errors.name && React.createElement('div', { className: 'error-message show' }, errors.name)
        ),
        
        React.createElement('div', { className: 'form-group' },
            React.createElement('label', { htmlFor: 'email' }, 'Email *'),
            React.createElement('input', {
                type: 'email',
                id: 'email',
                name: 'email',
                value: formData.email,
                onChange: handleChange,
                className: errors.email ? 'error' : '',
                placeholder: 'votre.email@example.com'
            }),
            errors.email && React.createElement('div', { className: 'error-message show' }, errors.email)
        ),
        
        React.createElement('div', { className: 'form-group' },
            React.createElement('label', { htmlFor: 'message' }, 'Message *'),
            React.createElement('textarea', {
                id: 'message',
                name: 'message',
                value: formData.message,
                onChange: handleChange,
                className: errors.message ? 'error' : '',
                rows: '5',
                placeholder: 'Votre message...'
            }),
            errors.message && React.createElement('div', { className: 'error-message show' }, errors.message)
        ),
        
        React.createElement('button', {
            type: 'submit',
            className: 'submit-btn',
            disabled: isSubmitting
        }, isSubmitting ? 'Envoi en cours...' : 'Envoyer le message')
    );
}

// Attendre le chargement complet
window.onload = function() {
    console.log('Page chargée, début React...');
    
    setTimeout(function() {
        // Vérifier React
        if (typeof React === 'undefined') {
            console.error('React NON chargé!');
            return;
        }
        if (typeof ReactDOM === 'undefined') {
            console.error('ReactDOM NON chargé!');
            return;
        }
        
        console.log('React disponible, rendu des composants...');
        
        // Rendre la section Skills avec React
        var skillsContainer = document.getElementById('react-skills-container');
        if (skillsContainer) {
            console.log('Container skills trouvé');
            try {
                ReactDOM.createRoot(skillsContainer).render(React.createElement(SkillsSection));
                console.log('Skills React rendus avec succès!');
            } catch (error) {
                console.error('Erreur skills React:', error);
            }
        }
        
        // Rendre la section Projets avec React
        var projectsContainer = document.getElementById('projects-container');
        if (projectsContainer) {
            console.log('Container projets trouvé');
            try {
                var projectsElement = React.createElement(ProjectsSection);
                ReactDOM.createRoot(projectsContainer).render(projectsElement);
                console.log('Projets React rendus avec succès!');
            } catch (error) {
                console.error('Erreur projets React:', error);
            }
        }
        
        // Rendre le formulaire de contact avec React
        var contactContainer = document.getElementById('contact-form-container');
        if (contactContainer) {
            console.log('Container contact trouvé');
            try {
                ReactDOM.createRoot(contactContainer).render(React.createElement(ContactForm));
                console.log('Formulaire de contact React rendu avec succès!');
            } catch (error) {
                console.error('Erreur formulaire de contact React:', error);
            }
        }
        
        console.log('React terminé!');
        
    }, 1000);
};
