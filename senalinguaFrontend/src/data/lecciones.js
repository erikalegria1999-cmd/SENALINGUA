// Lecciones de la plataforma. Cada lección tiene preguntas de tipo "Reading" y "Writing"
export const lecciones = [
    {
        id: 'm1-l1',
        modulo: 'Módulo 1: Lectura técnica',
        titulo: 'Lección 1.1 — Mensajes de error',
        preguntas: [
            {
                pregunta: '"File not found" means that:',
                opciones: [
                    'The requested file does not exist at that path',
                    'The internet connection failed',
                    'The keyboard is disconnected',
                    'The file was copied successfully'
                ],
                correcta: 0
            },
            {
                pregunta: '"The build failed" means that:',
                opciones: [
                    'The project was deployed to production',
                    'All the tests passed',
                    'The compilation did not finish successfully',
                    'The build created new artifacts'
                ],
                correcta: 2
            },
            {
                pregunta: 'What does "Unauthorized" in an API response mean?',
                opciones: [
                    'The user has no permission or no valid session',
                    'The data was saved',
                    'The server is down',
                    'The route is new'
                ],
                correcta: 0
            }
        ]
    },
    {
        id: 'm1-l2',
        modulo: 'Módulo 1: Lectura técnica',
        titulo: 'Lección 1.2 — Vocabulario de Git',
        preguntas: [
            {
                pregunta: 'A "commit" in Git is:',
                opciones: [
                    'A saved snapshot of changes in the history',
                    'An email notification',
                    'A command that deletes the remote branches',
                    'A type of virus'
                ],
                correcta: 0
            },
            {
                pregunta: 'Which message is the clearest for a commit?',
                opciones: [
                    'asdf',
                    'update',
                    'docs: add project README with setup steps',
                    'wip'
                ],
                correcta: 2
            },
            {
                pregunta: '"Clone a repository" means to:',
                opciones: [
                    'Delete the repository from the server',
                    'Copy a remote repository to your computer',
                    'Rename the main branch',
                    'Install Git on your computer'
                ],
                correcta: 1
            }
        ]
    }
];

// Busca una lección por su id (por ejemplo "m1-l1")
export function buscarLeccion(id) {
    return lecciones.find((leccion) => leccion.id === id);
}
