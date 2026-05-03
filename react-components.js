// React Components for CV

// Project Card Component
const ProjectCard = ({ title, description, technologies, githubLink, demoLink }) => {
    return React.createElement('div', { className: 'project-card fade-in' },
        React.createElement('h3', null, title),
        React.createElement('p', null, description),
        React.createElement('div', { className: 'project-tech' },
            technologies.map((tech, index) => 
                React.createElement('span', { key: index, className: 'tech-tag' }, tech)
            )
        ),
        React.createElement('div', { className: 'project-links' },
            githubLink && React.createElement('a', { 
                href: githubLink, 
                target: '_blank', 
                rel: 'noopener noreferrer',
                className: 'project-link'
            }, React.createElement('i', { className: 'fab fa-github' }), ' Voir sur GitHub'),
            demoLink && React.createElement('a', { 
                href: demoLink, 
                target: '_blank', 
                rel: 'noopener noreferrer',
                className: 'project-link'
            }, React.createElement('i', { className: 'fas fa-external-link-alt' }), ' Voir la démo')
        )
    );
};

// Contact Form Component
class ContactForm extends React.Component {
    constructor(props) {
        super(props);
        this.state = {
            formData: {
                name: '',
                email: '',
                message: ''
            },
            errors: {},
            isSubmitting: false,
            submitted: false
        };
    }

    handleChange = (e) => {
        const { name, value } = e.target;
        this.setState(prevState => ({
            formData: {
                ...prevState.formData,
                [name]: value
            },
            errors: {
                ...prevState.errors,
                [name]: ''
            }
        }));
    };

    handleSubmit = (e) => {
        e.preventDefault();
        
        // Use jQuery validation function
        const validation = window.validateForm(this.state.formData);
        
        if (!validation.isValid) {
            this.setState({ errors: validation.errors });
            return;
        }

        this.setState({ isSubmitting: true });

        // Simulate form submission
        setTimeout(() => {
            this.setState({
                isSubmitting: false,
                submitted: true,
                formData: { name: '', email: '', message: '' },
                errors: {}
            });

            // Hide success message after 5 seconds
            setTimeout(() => {
                this.setState({ submitted: false });
            }, 5000);
        }, 2000);
    };

    render() {
        const { formData, errors, isSubmitting, submitted } = this.state;

        if (submitted) {
            return React.createElement('div', { className: 'success-message show' },
                '✓ Votre message a été envoyé avec succès ! Je vous répondrai dans les plus brefs délais.'
            );
        }

        return React.createElement('form', { className: 'contact-form', onSubmit: this.handleSubmit },
            React.createElement('div', { className: 'form-group' },
                React.createElement('label', { htmlFor: 'name' }, 'Nom *'),
                React.createElement('input', {
                    type: 'text',
                    id: 'name',
                    name: 'name',
                    value: formData.name,
                    onChange: this.handleChange,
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
                    onChange: this.handleChange,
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
                    onChange: this.handleChange,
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
}

// Projects Data
const projectsData = [
    {
        title: 'Site Web Statique',
        description: 'Développement d\'un site web statique dans le cadre d\'un projet académique. Projet réalisé en équipe avec une approche collaborative et une attention particulière à l\'expérience utilisateur.',
        technologies: ['HTML', 'CSS', 'JavaScript'],
        githubLink: 'https://github.com/najwaimmi/static-website',
        demoLink: null
    },
    {
        title: 'Jeu de Cachette en C++',
        description: 'Création d\'un jeu de cachette interactif développé en C++. Ce projet m\'a permis d\'approfondir mes connaissances en algorithmique et en programmation orientée objet.',
        technologies: ['C++', 'Algorithmique', 'POO'],
        githubLink: 'https://github.com/najwaimmi/hide-and-seek-game',
        demoLink: null
    },
    {
        title: 'Semaine d\'Intégration',
        description: 'Participation active à l\'organisation de la semaine d\'intégration et d\'inscription. Travail d\'équipe pour l\'accueil et l\'orientation des nouveaux étudiants.',
        technologies: ['Travail d\'équipe', 'Organisation', 'Communication'],
        githubLink: null,
        demoLink: null
    }
];

// Render React Components
document.addEventListener('DOMContentLoaded', function() {
    // Render Project Cards
    const projectsContainer = document.getElementById('projects-container');
    if (projectsContainer) {
        const projects = projectsData.map((project, index) => 
            React.createElement(ProjectCard, { key: index, ...project })
        );
        
        ReactDOM.render(React.createElement('div', null, projects), projectsContainer);
    }

    // Render Contact Form
    const contactFormContainer = document.getElementById('contact-form-container');
    if (contactFormContainer) {
        ReactDOM.render(React.createElement(ContactForm), contactFormContainer);
    }

    // Add fade-in animation to newly rendered elements
    setTimeout(() => {
        $('.project-card, .contact-form').addClass('fade-in');
        
        // Observe new elements for scroll animations
        const observer = new IntersectionObserver(function(entries) {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    $(entry.target).addClass('visible');
                }
            });
        }, { threshold: 0.1 });

        $('.project-card, .contact-form').each(function() {
            observer.observe(this);
        });
    }, 100);
});
