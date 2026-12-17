import prisma from "../config/dbConnectPostgres.js";
import type {AnimalRepository, AnimalDTO, FiltroAnimalDTO} from "./AnimalRepository.js";
import type { Prisma } from "../generated/prisma/client.js";

export class PostgresAnimalRepository implements AnimalRepository {async listar(): Promise<AnimalDTO[]> {
    const animais = await prisma.animal.findMany();
    return animais as unknown as AnimalDTO[];
}

async buscarPorId(id: string): Promise<AnimalDTO[] | null> {
    const animal = await prisma.animal.findUnique({
    where: { id },
    });

    // Mantém o mesmo comportamento do Mongo (retorna o objeto ou null),
    // ajustando a tipagem para satisfazer a assinatura atual da interface.
    return animal as unknown as AnimalDTO[] | null;
}

async buscarPorFiltro(filtros: FiltroAnimalDTO): Promise<AnimalDTO[]> {
    const where: Prisma.AnimalWhereInput = {};

    if (filtros.raca) {
    where.raca = filtros.raca;
    }

    if (filtros.especie) {
    where.especie = filtros.especie;
    }

    if (filtros.porte) {
    where.porte = {
        contains: filtros.porte,
        mode: "insensitive",
    };
    }

    const animais = await prisma.animal.findMany({ where });
    return animais as unknown as AnimalDTO[];
}

async cadastrar(dados: AnimalDTO): Promise<AnimalDTO> {
    const novoAnimal = await prisma.animal.create({
    data: {
        nome: dados.nome,
        especie: dados.especie,
        raca: dados.raca,
        idade: Number(dados.idade),
        porte: dados.porte,
        ...(dados.capa !== undefined ? { capa: dados.capa } : {}),
    },
    });

    return novoAnimal as unknown as AnimalDTO;
}

async atualizar(id: string, dados: AnimalDTO): Promise<AnimalDTO | null> {
    try {
    const animalAtualizado = await prisma.animal.update({
        where: { id },
        data: {
        nome: dados.nome,
        especie: dados.especie,
        raca: dados.raca,
        idade: Number(dados.idade),
        porte: dados.porte,
        ...(dados.capa !== undefined ? { capa: dados.capa } : {}),
        },
    });

    return animalAtualizado as unknown as AnimalDTO;
    } catch (error) {
    if (this.isRegistroNaoEncontrado(error)) {
        return null;
    }
    throw error;
    }
}

async atualizarParcial(
    id: string,
    dados: Partial<AnimalDTO>
): Promise<AnimalDTO | null> {
    try {
    const animalAtualizado = await prisma.animal.update({
        where: { id },
        data: {
        ...(dados.nome !== undefined ? { nome: dados.nome } : {}),
        ...(dados.especie !== undefined ? { especie: dados.especie } : {}),
        ...(dados.raca !== undefined ? { raca: dados.raca } : {}),
        ...(dados.idade !== undefined ? { idade: Number(dados.idade) } : {}),
        ...(dados.porte !== undefined ? { porte: dados.porte } : {}),
        ...(dados.capa !== undefined ? { capa: dados.capa } : {}),
        },
    });

    return animalAtualizado as unknown as AnimalDTO;
    } catch (error) {
    if (this.isRegistroNaoEncontrado(error)) {
        return null;
    }
    throw error;
    }
}

async deletar(id: string): Promise<boolean> {
    try {
    await prisma.animal.delete({
        where: { id },
    });
    return true;
    } catch (error) {
    if (this.isRegistroNaoEncontrado(error)) {
        return false;
    }
    throw error;
    }
}

private isRegistroNaoEncontrado(error: unknown): boolean {
    return (
    typeof error === "object" &&
    error !== null &&
    "code" in error &&
    (error as { code: string }).code === "P2025"
    );
}
}