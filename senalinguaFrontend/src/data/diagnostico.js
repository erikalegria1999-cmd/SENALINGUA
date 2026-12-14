// Prueba de diagnóstico: 10 preguntas de inglés técnico, de A1 a B1.
// Preguntas 1-4 = A1, 5-7 = A2, 8-10 = B1
// Nivel final: 0-3 aciertos = A1, 4-7 = A2, 8-10 = B1
export const diagnostico = {
    titulo: 'Prueba de diagnóstico',
    modulo: 'Nivel CEFR A1 – B1',
    preguntas: [
        {
            pregunta: 'Complete: "I ___ a software developer."',
            opciones: [
                'is',
                'am',
                'are',
                'be'
            ],
            correcta: 1
        },
        {
            pregunta: 'Which button do you click to keep your file on the computer?',
            opciones: [
                'Delete',
                'Print',
                'Save',
                'Close'
            ],
            correcta: 2
        },
        {
            pregunta: '"Username" and "password" are used to:',
            opciones: [
                'log in to an account',
                'print a document',
                'turn off the computer',
                'send a photo'
            ],
            correcta: 0
        },
        {
            pregunta: 'Complete: "She ___ code every day."',
            opciones: [
                'write',
                'writes',
                'writing',
                'written'
            ],
            correcta: 1
        },
        {
            pregunta: '"Please restart your computer" means:',
            opciones: [
                'Turn it off and on again',
                'Buy a new computer',
                'Delete all your files',
                'Connect to the internet'
            ],
            correcta: 0
        },
        {
            pregunta: 'Complete: "The server was down, so we ___ connect to the database."',
            opciones: [
                'can',
                'will',
                'must',
                "couldn't"
            ],
            correcta: 3
        },
        {
            pregunta: 'Read: "Your password must have at least 8 characters." What is the minimum length?',
            opciones: [
                '4 characters',
                '8 characters',
                '12 characters',
                'There is no minimum'
            ],
            correcta: 1
        },
        {
            pregunta: '"This method is deprecated" means that it:',
            opciones: [
                'was created yesterday',
                'is faster than all the others',
                'still works, but you should not use it anymore',
                'needs a password to run'
            ],
            correcta: 2
        },
        {
            pregunta: 'Which is the best description for a bug report?',
            opciones: [
                "It doesn't work.",
                'Fix this now!',
                'Your app is bad.',
                'When I click Submit with an empty form, the page shows a blank screen instead of an error message.'
            ],
            correcta: 3
        },
        {
            pregunta: 'Complete: "If the tests ___, we will deploy the application to production."',
            opciones: [
                'passed',
                'will pass',
                'pass',
                'passing'
            ],
            correcta: 2
        }
    ]
};
