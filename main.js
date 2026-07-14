const alunos = [
    { nome: "Ana", nota: 7 },
    { nome: "Bruno", nota: 5 },
    { nome: "Carla", nota: 6 },
    { nome: "Diego", nota: 8 }
];

function alunosAprovados(lista) {
    return lista.filter(aluno => aluno.nota >= 6);
}

console.log(alunosAprovados(alunos));