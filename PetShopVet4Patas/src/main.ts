
import { AtendimentoController } from './controller/atendimentocontroller';
import { AtendimentoView } from './view/AtendimentoView';

const controller = new AtendimentoController();
const view = new AtendimentoView();

view.exibirTitulo();

const animalAntesCliente = controller.cadastrarAnimal(
    1, 'Luna', 'Gato', 'Siamês', 3, 4.5, 'Fêmea'
);

view.exibirMensagem(
    animalAntesCliente === null
        ? 'Animal não cadastrado: cliente ainda não existe (null).'
        : 'Animal cadastrado.'
);

const cliente = controller.cadastrarCliente(
    1,
    'Pedro Almeida',
    '987.654.321-00',
    '(51) 98888-7777',
    'pedro@email.com'
);

const animal = controller.cadastrarAnimal(
    1,
    'Bidu',
    'Cachorro',
    'Poodle',
    5,
    8.5,
    'Macho'
);

view.exibirCliente(cliente);

if (animal) {
    view.exibirAnimal(animal);
}

const veterinario = controller.cadastrarVeterinario(
    1,
    'Dra. Camila Martins',
    'CRMV-RS 12345',
    'Clínica Geral',
    '(51) 98888-8888'
);

view.exibirVeterinario(veterinario);

const servicoZero = controller.cadastrarServico(
    1,
    'Consulta veterinária',
    0,
    40
);

view.exibirMensagem(
    servicoZero === null
        ? 'Cadastro recusado: serviço com valor zero.'
        : 'Serviço cadastrado.'
);

const servico = controller.cadastrarServico(
    1,
    'Consulta veterinária',
    150,
    40
);

if (servico) {
    view.exibirServico(servico);
}

const atendimento = controller.realizarAtendimento(
    1,
    '2026-11-30',
    'Animal apresentou falta de apetite.'
);

if (atendimento) {

    view.exibirAtendimento(atendimento);

    view.exibirDesconto(
        atendimento.calcularValorComDesconto(20)
    );

    view.exibirMensagem(
        'Valor original da cobrança: R$ 150,00'
    );

    view.exibirMensagem(
        controller.registrarPagamento('PIX', 100, '2026-11-30')
            ? 'Pagamento de R$ 100,00 confirmado.'
            : 'Pagamento de R$ 100,00 recusado: valor insuficiente.'
    );

    view.exibirMensagem(
        controller.registrarPagamento('PIX', 150, '2026-11-30')
            ? 'Pagamento de R$ 150,00 confirmado.'
            : 'Erro no pagamento.'
    );

    view.exibirMensagem(
        controller.finalizarAtendimento()
            ? 'Primeira finalização realizada com sucesso.'
            : 'Primeira finalização recusada.'
    );

    view.exibirMensagem(
        controller.finalizarAtendimento()
            ? 'Segunda finalização realizada.'
            : 'Segunda finalização recusada: atendimento já finalizado.'
    );

    view.exibirAtendimento(atendimento);

} else {
    view.exibirMensagem('Erro: atendimento não criado.');
}
